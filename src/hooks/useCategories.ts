"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { Category } from "@/types";
import { INITIAL_CATEGORIES } from "@/data/InitialCatalog";

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize and sync with localStorage
  useEffect(() => {
    const savedCategories = localStorage.getItem("atelier_categories");
    if (savedCategories) {
      try {
        setCategories(JSON.parse(savedCategories));
      } catch (e) {
        setCategories(INITIAL_CATEGORIES);
      }
    } else {
      setCategories(INITIAL_CATEGORIES);
    }
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever categories change
  useEffect(() => {
    if (categories.length > 0) {
      localStorage.setItem("atelier_categories", JSON.stringify(categories));
    }
  }, [categories]);

  const fetchCategories = useCallback(async () => {
    try {
      if (!supabase) return;
      setIsLoading(true);
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("name", { ascending: true });

      if (error) {
        console.warn("Supabase categories sync skipped:", error.message);
        return;
      }
      
      const dbCategories = data || [];
      setCategories(prev => {
        const combined = [...prev];
        dbCategories.forEach((dbCat: any) => {
          const idx = combined.findIndex(c => c.id === dbCat.id);
          if (idx === -1) {
            combined.push(dbCat);
          } else {
            combined[idx] = { ...combined[idx], ...dbCat };
          }
        });
        return combined;
      });
    } catch (err: any) {
      console.warn("Supabase categories fetch notice:", err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!supabase) return;
    fetchCategories();

    const channelId = `categories_changes_${Math.random().toString(36).substr(2, 9)}`;
    const channel = supabase
      .channel(channelId)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "categories" },
        () => {
          fetchCategories();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchCategories]);

  const addCategory = async (category: Omit<Category, "id"> & { id?: string }) => {
    const newCategory = {
      ...category,
      id: category.id || `cat_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      created_at: new Date().toISOString()
    } as Category;

    // Optimistic Update (Local state updated and persisted via useEffect)
    setCategories(prev => [...prev, newCategory]);

    try {
      const { data, error } = await supabase
        .from("categories")
        .insert([newCategory])
        .select();
      if (error) throw error;
      return data?.[0];
    } catch (err: any) {
      console.error("Error adding category to DB:", err.message);
      return newCategory;
    }
  };

  const updateCategory = async (id: string, updates: Partial<Category>) => {
    // Optimistic Update
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));

    try {
      const { data, error } = await supabase
        .from("categories")
        .update(updates)
        .eq("id", id)
        .select();
      if (error) throw error;
      return data?.[0];
    } catch (err: any) {
      console.error("Error updating category in DB:", err.message);
      return null;
    }
  };

  const deleteCategory = async (id: string) => {
    // Optimistic Update
    setCategories(prev => prev.filter(c => c.id !== id));

    try {
      const { error } = await supabase
        .from("categories")
        .delete()
        .eq("id", id);
      if (error) throw error;
    } catch (err: any) {
      console.error("Error deleting category from DB:", err.message);
    }
  };

  return {
    categories,
    isLoading,
    error,
    addCategory,
    updateCategory,
    deleteCategory,
    refreshCategories: fetchCategories,
  };
}
