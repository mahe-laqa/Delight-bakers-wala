"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { Product } from "@/types";
import { INITIAL_PRODUCTS } from "@/data/InitialCatalog";

export function useProducts(categoryId?: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize and sync with localStorage
  useEffect(() => {
    const savedProducts = localStorage.getItem("atelier_products");
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (e) {
        setProducts(INITIAL_PRODUCTS);
      }
    } else {
      setProducts(INITIAL_PRODUCTS);
    }
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever products change
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem("atelier_products", JSON.stringify(products));
    }
  }, [products]);

  const fetchProducts = useCallback(async () => {
    try {
      if (!supabase) return;
      setIsLoading(true);
      let query = supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (categoryId) {
        query = query.eq("category_id", categoryId);
      }

      const { data, error } = await query;
      if (error) {
        // Soft warning for unconfigured/unreachable Supabase so local catalog functions cleanly
        console.warn("Supabase products sync skipped:", error.message);
        return;
      }
      
      const dbProducts = data || [];
      setProducts(prev => {
        const combined = [...prev];
        dbProducts.forEach((dbProd: any) => {
          const idx = combined.findIndex(p => p.id === dbProd.id);
          if (idx === -1) {
            combined.push(dbProd);
          } else {
            combined[idx] = { ...combined[idx], ...dbProd };
          }
        });
        return combined;
      });
    } catch (err: any) {
      console.warn("Supabase fetch notice:", err.message);
    } finally {
      setIsLoading(false);
    }
  }, [categoryId]);

  useEffect(() => {
    if (!supabase) return;
    fetchProducts();

    const channelId = `products_changes_${Math.random().toString(36).substr(2, 9)}`;
    const channel = supabase
      .channel(channelId)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "products" },
        () => {
          fetchProducts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchProducts]);

  const addProduct = async (product: Omit<Product, "id" | "created_at" | "updated_at"> & { id?: string }) => {
    const newProduct = {
      ...product,
      id: product.id || `prod_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    } as Product;

    // Local state update (persisted via useEffect)
    setProducts(prev => [newProduct, ...prev]);

    try {
      const { data, error } = await supabase
        .from("products")
        .insert([newProduct])
        .select();
      if (error) throw error;
      return data?.[0];
    } catch (err: any) {
      console.error("Error adding product to DB:", err.message);
      return newProduct;
    }
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates, updated_at: new Date().toISOString() } : p));

    try {
      const { data, error } = await supabase
        .from("products")
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select();
      if (error) throw error;
      return data?.[0];
    } catch (err: any) {
      console.error("Error updating product in DB:", err.message);
      return null;
    }
  };

  const deleteProduct = async (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));

    try {
      const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", id);
      if (error) throw error;
    } catch (err: any) {
      console.error("Error deleting product from DB:", err.message);
    }
  };

  const toggleProductVisibility = async (id: string, isHidden: boolean) => {
    return updateProduct(id, { is_hidden: isHidden });
  };

  return {
    products: categoryId ? products.filter(p => p.category_id === categoryId) : products,
    isLoading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductVisibility,
    refreshProducts: fetchProducts,
  };
}
