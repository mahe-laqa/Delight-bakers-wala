"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Sparkles, Search, Plus } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { Product, Category } from "@/types";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/context/AdminContext";
import { EditModeToggle } from "@/components/admin/EditModeToggle";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { Toast, useToast } from "@/components/ui/Toast";
import { InlineProductEditor } from "@/components/admin/InlineProductEditor";

export default function CollectionsPage() {
  const { categories, isLoading: categoriesLoading } = useCategories();
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeSubCategoryId, setActiveSubCategoryId] = useState<string | null>(null);
  const { 
    products, 
    updateProduct, 
    deleteProduct, 
    addProduct,
    isLoading: productsLoading
  } = useProducts(activeCategoryId || undefined);
  
  const [searchQuery, setSearchQuery] = useState("");
  const { isEditMode } = useAdmin();
  const { toast, showToast, hideToast } = useToast();
  const [isNewProductModalOpen, setIsNewProductModalOpen] = useState(false);
  const [newProductTemplate, setNewProductTemplate] = useState<Product | null>(null);

  useEffect(() => {
    if (categories.length > 0 && !activeCategoryId) {
      setActiveCategoryId(categories[0].id);
    }
  }, [categories, activeCategoryId]);

  const activeCategory = useMemo(() => {
    return categories.find(c => c.id === activeCategoryId);
  }, [categories, activeCategoryId]);

  // Reset subcategory when category changes
  useEffect(() => {
    setActiveSubCategoryId(null);
  }, [activeCategoryId]);

  const handleUpdateProduct = async (updatedProduct: Product) => {
    try {
      await updateProduct(updatedProduct.id, updatedProduct);
      showToast("Masterpiece details archived", "success");
    } catch (err: any) {
      showToast(err.message, "error");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm("Are you sure you want to delete this masterpiece?")) {
      try {
        await deleteProduct(id);
        showToast("Masterpiece removed from collection", "info");
      } catch (err: any) {
        showToast(err.message, "error");
      }
    }
  };

  const handleAddProduct = () => {
    if (!activeCategoryId) return;
    const template: any = {
      name: "",
      slug: `new-piece-${Date.now()}`,
      category_id: activeCategoryId,
      short_description: "",
      price: 0,
      stock_status: "in_stock",
      featured: false,
      is_hidden: false,
      flavors: [],
      sizes: [],
      rating: 5,
      review_count: 0,
      images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2089&auto=format&fit=crop"],
    };
    setNewProductTemplate(template as Product);
    setIsNewProductModalOpen(true);
  };

  const handleCommitNewProduct = async (product: Product) => {
    try {
      await addProduct(product);
      setIsNewProductModalOpen(false);
      setNewProductTemplate(null);
      showToast("New masterpiece archived in collection", "success");
    } catch (err: any) {
      showToast(err.message, "error");
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const visibilityMatch = isEditMode ? true : !product.is_hidden;
      
      const subCategoryMatch = activeSubCategoryId 
        ? product.subcategory_id === activeSubCategoryId
        : true;

      return matchesSearch && visibilityMatch && subCategoryMatch;
    });
  }, [products, searchQuery, isEditMode, activeSubCategoryId]);

  return (
    <main className="min-h-screen bg-[#FDFBF9]">
      <Navbar />
      <EditModeToggle />

      <section className="pt-40 pb-12 px-6 lg:px-12">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-6 mb-16"
          >
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="h-[1px] w-12 bg-[#B89B72]/30" />
              <span className="text-[#B89B72] font-black tracking-[0.5em] uppercase text-[10px]">The Atelier Collection</span>
              <div className="h-[1px] w-12 bg-[#B89B72]/30" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-[#4A3728] tracking-tighter leading-tight">
              Curated <span className="italic font-serif font-light text-[#B89B72]">Masterpieces</span>
            </h1>
          </motion.div>

          {/* Search & Add Bar */}
          <div className="max-w-xl mx-auto mb-12 flex items-center space-x-4">
            <div className="flex-1 relative group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[#B89B72]/40 group-focus-within:text-[#B89B72]" size={18} />
              <input 
                type="text" 
                placeholder="Search catalog..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-[#4A3728]/5 rounded-full py-4 pl-14 pr-6 text-sm font-medium focus:ring-2 focus:ring-[#B89B72]/10 outline-none shadow-sm"
              />
            </div>
            
            <AnimatePresence>
              {isEditMode && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={handleAddProduct}
                  className="bg-[#B89B72] text-white p-4 rounded-full shadow-lg hover:bg-[#A68A5F] transition-all flex items-center space-x-2 px-6"
                >
                  <Plus size={20} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Add Product</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-col items-center space-y-6 mb-12">
            <div className="flex flex-wrap justify-center gap-2 md:gap-4">
              {categoriesLoading ? (
                <div className="h-10 w-48 bg-gray-100 animate-pulse rounded-full" />
              ) : categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={cn(
                    "px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all relative overflow-hidden shadow-sm",
                    activeCategoryId === category.id 
                      ? "bg-[#4A3728] text-white shadow-xl scale-105" 
                      : "bg-white text-[#4A3728]/60 border border-[#4A3728]/5 hover:border-[#B89B72]/20"
                  )}
                >
                  <span className="relative z-10">{category.name}</span>
                </button>
              ))}
            </div>

            {/* Sub-Category Filter (Secondary Row) */}
            <AnimatePresence>
              {activeCategory?.sub_categories && activeCategory.sub_categories.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-wrap justify-center gap-2 pt-2"
                >
                  <button
                    onClick={() => setActiveSubCategoryId(null)}
                    className={cn(
                      "px-4 py-2 rounded-full text-[8px] font-black uppercase tracking-widest transition-all",
                      !activeSubCategoryId 
                        ? "bg-[#B89B72] text-white shadow-md" 
                        : "bg-[#F9F6F2] text-[#B89B72] hover:bg-[#B89B72]/10"
                    )}
                  >
                    All Types
                  </button>
                  {activeCategory.sub_categories
                    .filter((sub: any) => sub.id !== "all-types")
                    .map((sub: any) => (
                      <button
                        key={sub.id}
                        onClick={() => setActiveSubCategoryId(sub.id)}
                        className={cn(
                          "px-4 py-2 rounded-full text-[8px] font-black uppercase tracking-widest transition-all",
                          activeSubCategoryId === sub.id 
                            ? "bg-[#B89B72] text-white shadow-md" 
                            : "bg-[#F9F6F2] text-[#B89B72] hover:bg-[#B89B72]/10"
                        )}
                      >
                        {sub.name}
                      </button>
                    ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Product Grid */}
          <div className="min-h-[600px] mb-24">
            {productsLoading ? (
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                 {[1,2,3,4].map(i => <div key={i} className="aspect-[4/5] bg-gray-50 animate-pulse rounded-[2rem]" />)}
               </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              >
                {filteredProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onUpdate={handleUpdateProduct}
                    onDelete={handleDeleteProduct}
                  />
                ))}
              </motion.div>
            )}
            
            {!productsLoading && filteredProducts.length === 0 && (
              <div className="py-32 text-center text-[#4A3728]/40 text-sm">
                No masterpieces found in this category.
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
      <AnimatePresence>
        {isNewProductModalOpen && newProductTemplate && (
          <div className="fixed inset-0 z-[200]">
            <InlineProductEditor 
              product={newProductTemplate}
              onUpdate={handleCommitNewProduct}
              onDelete={() => setIsNewProductModalOpen(false)}
              forceOpen={true}
            />
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={hideToast} 
          />
        )}
      </AnimatePresence>
    </main>
  );
}
