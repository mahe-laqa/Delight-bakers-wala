"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { useToast, Toast } from "@/components/ui/Toast";
import { 
  LayoutGrid, 
  List, 
  Plus, 
  Search, 
  MoreVertical, 
  Eye, 
  EyeOff, 
  Package, 
  Grid3X3,
  Settings,
  Image as ImageIcon,
  ChevronRight,
  Sparkles,
  X,
  Save,
  Upload,
  Trash2,
  Edit2,
  AlertTriangle
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Category, Product } from "@/types";

export const CatalogModule = () => {
  const { products, addProduct, updateProduct, deleteProduct, isLoading: productsLoading } = useProducts();
  const { categories, addCategory, updateCategory, deleteCategory, isLoading: categoriesLoading } = useCategories();
  const { toast, showToast, hideToast } = useToast();

  const [view, setView] = useState<"grid" | "list">("grid");
  const [activeMode, setActiveMode] = useState<"products" | "categories">("products");
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Product | Category | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  
  // Form State
  const [formData, setFormData] = useState<any>({
    name: "",
    price: "",
    category_id: "",
    description: "",
    images: [""],
    is_hidden: false,
    stock_status: "in_stock"
  });

  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) || 
      p.category_id?.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const filteredCategories = useMemo(() => {
    return categories.filter(c => 
      c.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [categories, search]);

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormData({
      name: "",
      price: "",
      category_id: categories[0]?.id || "",
      description: "",
      images: [""],
      is_hidden: false,
      stock_status: "in_stock"
    });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (item: Product | Category) => {
    setEditingItem(item);
    if ('price' in item) {
      // Product
      setFormData({
        name: item.name,
        price: item.price.toString(),
        category_id: item.category_id || "",
        description: item.short_description || "",
        images: item.images || [""],
        is_hidden: item.is_hidden,
        stock_status: item.stock_status
      });
    } else {
      // Category
      setFormData({
        name: item.name,
        description: item.description || "",
        image_url: item.image_url || ""
      });
    }
    setShowAddModal(true);
  };

  const handleSubmit = async () => {
    try {
      if (activeMode === 'products') {
        const productData = {
          name: formData.name,
          slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
          price: parseFloat(formData.price),
          category_id: formData.category_id,
          short_description: formData.description,
          images: formData.images,
          is_hidden: formData.is_hidden,
          stock_status: formData.stock_status,
          flavors: [],
          sizes: [],
          rating: 5,
          review_count: 0
        };

        if (editingItem) {
          await updateProduct(editingItem.id, productData as any);
          showToast("Masterpiece updated successfully");
        } else {
          await addProduct(productData as any);
          showToast("New Masterpiece added to archive");
        }
      } else {
        const categoryData = {
          name: formData.name,
          slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
          description: formData.description,
          image_url: formData.image_url
        };

        if (editingItem) {
          await updateCategory(editingItem.id, categoryData);
          showToast("Series updated successfully");
        } else {
          await addCategory(categoryData);
          showToast("New Series created successfully");
        }
      }
      setShowAddModal(false);
    } catch (err: any) {
      showToast(err.message || "Failed to commit changes", "error");
    }
  };

  const handleDelete = async () => {
    if (!showDeleteConfirm) return;
    try {
      if (activeMode === 'products') {
        await deleteProduct(showDeleteConfirm);
        showToast("Masterpiece removed from archive");
      } else {
        await deleteCategory(showDeleteConfirm);
        showToast("Series deleted successfully");
      }
      setShowDeleteConfirm(null);
    } catch (err: any) {
      showToast(err.message || "Deletion failed", "error");
    }
  };

  return (
    <div className="space-y-8 pb-16 relative">
      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}

      {/* 1. ATELIER ARCHIVE CONTROLS */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-[#EAE2D8] shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-[#B89B72]" />
        <div>
          <h2 className="text-2xl font-bold text-[#2D221F] font-heading uppercase tracking-tight">Archive <span className="text-[#B89B72] italic font-bold text-xl lowercase tracking-normal">inventory</span></h2>
          <p className="text-[10px] text-[#2D221F]/80 uppercase tracking-[0.4em] font-black mt-1">Masterpiece & Series Management</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex p-1 bg-[#F9F6F2] rounded-2xl border border-[#EAE2D8]/30">
            <button 
              onClick={() => setActiveMode("products")} 
              className={cn(
                "px-6 py-2.5 rounded-xl transition-all font-black text-[9px] uppercase tracking-widest", 
                activeMode === "products" ? "bg-[#2D221F] text-white shadow-lg" : "text-[#2D221F]/70 hover:text-[#2D221F]"
              )}
            >
              Products
            </button>
            <button 
              onClick={() => setActiveMode("categories")} 
              className={cn(
                "px-6 py-2.5 rounded-xl transition-all font-black text-[9px] uppercase tracking-widest", 
                activeMode === "categories" ? "bg-[#2D221F] text-white shadow-lg" : "text-[#2D221F]/70 hover:text-[#2D221F]"
              )}
            >
              Categories
            </button>
          </div>

          <div className="h-8 w-px bg-[#EAE2D8]" />

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-[#FDFBF9] px-4 py-2.5 rounded-xl border border-[#EAE2D8] group">
              <Search size={14} className="text-[#2D221F]/60 group-focus-within:text-[#B89B72] transition-colors" />
              <input 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Archive..." 
                className="bg-transparent border-none outline-none text-[10px] font-bold text-[#2D221F] w-32 placeholder:text-[#2D221F]/40" 
              />
            </div>
            {activeMode === "products" && (
              <div className="flex p-1 bg-[#F9F6F2] rounded-xl border border-[#EAE2D8]/30">
                <button onClick={() => setView("grid")} className={cn("p-2 rounded-lg transition-all", view === "grid" ? "bg-white text-[#B89B72] shadow-sm" : "text-[#2D221F]/60")}><LayoutGrid size={14} /></button>
                <button onClick={() => setView("list")} className={cn("p-2 rounded-lg transition-all", view === "list" ? "bg-white text-[#B89B72] shadow-sm" : "text-[#2D221F]/60")}><List size={14} /></button>
              </div>
            )}
            <Button variant="premium" size="md" className="shadow-xl" onClick={handleOpenAddModal}>
              <Plus size={16} className="mr-2" />
              {activeMode === "products" ? "New Masterpiece" : "New Series"}
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeMode === "products" ? (
          <motion.div 
            key="products-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {productsLoading ? (
              <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-[#B89B72] border-t-transparent rounded-full animate-spin" /></div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20 text-[#2D221F]/40 font-black uppercase tracking-widest text-[10px]">No masterpieces found in archive</div>
            ) : view === "grid" ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {filteredProducts.map((product) => (
                  <motion.div 
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-[2rem] border border-[#EAE2D8] p-4 shadow-sm hover:shadow-xl transition-all group relative cursor-pointer"
                  >
                    <div className="aspect-square rounded-2xl overflow-hidden mb-4 border border-[#F9F6F2] relative bg-[#FDFBF9]">
                      <img 
                        src={product.images[0]} 
                        className={cn(
                          "w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000", 
                          product.is_hidden && "grayscale opacity-40"
                        )} 
                        alt={product.name}
                      />
                      <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleOpenEditModal(product); }}
                          className="p-2 bg-white rounded-xl text-[#2D221F]/80 hover:text-[#B89B72] shadow-lg border border-[#EAE2D8]"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setShowDeleteConfirm(product.id); }}
                          className="p-2 bg-white rounded-xl text-[#2D221F]/80 hover:text-red-500 shadow-lg border border-[#EAE2D8]"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1 px-1 text-[#2D221F]">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[8px] font-black text-[#B89B72] uppercase tracking-[0.2em]">
                          {categories.find(c => c.id === product.category_id)?.name || product.category_id}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold truncate group-hover:text-[#B89B72] transition-colors">{product.name}</h4>
                      <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#F9F6F2]">
                        <p className="text-[11px] font-black">{formatPrice(product.price)}</p>
                        <div className={cn(
                          "flex items-center space-x-1.5 font-black text-[9px] uppercase tracking-widest",
                          product.is_hidden ? "text-red-400" : "text-green-600"
                        )}>
                          <Package size={12} />
                          <span>{product.is_hidden ? "Archived" : "Live"}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-[3rem] border border-[#EAE2D8] shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#FDFBF9] text-[9px] font-black text-[#2D221F]/60 uppercase tracking-[0.3em] border-b border-[#F9F6F2]">
                      <th className="px-10 py-6">Masterpiece</th>
                      <th className="py-6">Details</th>
                      <th className="py-6">Status</th>
                      <th className="py-6">Pricing</th>
                      <th className="pr-10 py-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F9F6F2]">
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="group hover:bg-[#FDFBF9] transition-all">
                        <td className="px-10 py-4 text-[#2D221F]">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[#EAE2D8] shadow-sm bg-[#FDFBF9]">
                              <img src={product.images[0]} className="w-full h-full object-cover" />
                            </div>
                            <div className="max-w-[200px]">
                               <p className="text-[11px] font-black truncate">{product.name}</p>
                               <p className="text-[9px] text-[#B89B72] font-black uppercase tracking-widest mt-0.5">
                                 {categories.find(c => c.id === product.category_id)?.name || product.category_id}
                               </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 text-[10px] text-[#2D221F]/90 font-bold max-w-[250px] truncate">{product.short_description}</td>
                        <td className="py-4">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest",
                            product.is_hidden ? "bg-red-50 text-red-600" : "bg-green-50 text-green-800"
                          )}>
                            {product.is_hidden ? "Archived" : "Available"}
                          </span>
                        </td>
                        <td className="py-4 text-[#2D221F]"><p className="text-[11px] font-black">{formatPrice(product.price)}</p></td>
                        <td className="pr-10 py-4 text-right">
                          <div className="flex justify-end gap-2">
                             <button onClick={() => handleOpenEditModal(product)} className="p-2 text-[#2D221F]/40 hover:text-[#B89B72] transition-colors"><Edit2 size={14} /></button>
                             <button onClick={() => setShowDeleteConfirm(product.id)} className="p-2 text-[#2D221F]/40 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="categories-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {categoriesLoading ? (
              <div className="col-span-full flex justify-center py-20"><div className="w-8 h-8 border-4 border-[#B89B72] border-t-transparent rounded-full animate-spin" /></div>
            ) : filteredCategories.map((cat) => (
              <div key={cat.id} className="bg-white p-8 rounded-[2.5rem] border border-[#EAE2D8] shadow-sm group hover:shadow-xl transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                   <Grid3X3 size={80} />
                </div>
                <div className="relative z-10 space-y-6">
                   <div className="flex items-center justify-between">
                      <div className="w-14 h-14 rounded-2xl bg-[#F9F6F2] flex items-center justify-center text-[#B89B72] border border-[#EAE2D8] group-hover:bg-[#2D221F] group-hover:text-white transition-all duration-500">
                         {cat.image_url ? (
                           <img src={cat.image_url} className="w-full h-full object-cover rounded-2xl" />
                         ) : (
                           <LayoutGrid size={24} />
                         )}
                      </div>
                      <span className="px-3 py-1 rounded-full bg-green-50 text-green-800 text-[8px] font-black uppercase tracking-widest">Active Series</span>
                   </div>
                   <div className="text-[#2D221F]">
                      <h4 className="text-lg font-black uppercase tracking-tighter">{cat.name}</h4>
                      <p className="text-[10px] text-[#2D221F]/80 font-bold uppercase tracking-widest mt-1">
                        {products.filter(p => p.category_id === cat.id).length} Masterpieces Assigned
                      </p>
                   </div>
                   <div className="pt-6 border-t border-[#F9F6F2] flex items-center justify-between">
                      <button 
                        onClick={() => handleOpenEditModal(cat)}
                        className="text-[9px] font-black text-[#B89B72] uppercase tracking-[0.2em] flex items-center gap-2 hover:translate-x-1 transition-transform"
                      >
                         Configure Series <ChevronRight size={14} />
                      </button>
                      <div className="flex gap-2">
                         <button onClick={() => setShowDeleteConfirm(cat.id)} className="p-2 text-[#2D221F]/60 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                      </div>
                </div>
              </div>
              </div>
            ))}
            
            <button onClick={handleOpenAddModal} className="bg-[#FDFBF9] border-2 border-dashed border-[#EAE2D8] rounded-[2.5rem] p-10 flex flex-col items-center justify-center space-y-4 hover:border-[#B89B72]/40 hover:bg-white transition-all group min-h-[300px]">
               <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[#B89B72] shadow-sm border border-[#EAE2D8] group-hover:scale-110 transition-transform">
                  <Plus size={32} />
               </div>
               <div className="text-center">
                  <p className="text-[11px] font-black text-[#2D221F] uppercase tracking-[0.2em]">Create New Series</p>
                  <p className="text-[9px] text-[#2D221F]/80 font-bold mt-1">Add a new collection to your archive</p>
               </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. ADD/EDIT MODAL OVERLAY */}
      <AnimatePresence>
        {showAddModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddModal(false)} className="fixed inset-0 bg-[#2D221F]/60 backdrop-blur-md z-[100]" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-2xl h-fit bg-white rounded-[3rem] shadow-3d z-[110] overflow-hidden"
            >
               <div className="p-10 space-y-8 relative">
                  <button onClick={() => setShowAddModal(false)} className="absolute top-8 right-8 p-3 text-[#2D221F]/60 hover:text-red-600 hover:bg-red-50 transition-all rounded-xl border border-[#EAE2D8]/50">
                    <X size={22} />
                  </button>
                  
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold text-[#2D221F] font-heading uppercase tracking-tight leading-none">
                      {editingItem ? 'Refine' : 'New'} <span className="text-[#B89B72] italic font-bold text-xl lowercase tracking-normal">{activeMode === 'products' ? 'masterpiece' : 'series'}</span>
                    </h3>
                    <p className="text-[10px] text-[#2D221F]/90 font-black uppercase tracking-[0.4em] mt-2">Protocol 728-A: {editingItem ? 'Revision' : 'Initialization'}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-10">
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/90 ml-1">Entity Name</label>
                        <input 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-[#F9F6F2] border border-[#EAE2D8] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/40 font-bold text-sm text-[#2D221F]" 
                          placeholder="Signature Dome..." 
                        />
                      </div>
                      {activeMode === 'products' && (
                        <>
                          <div className="space-y-3">
                            <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/90 ml-1">Asset Value (PKR)</label>
                            <input 
                              value={formData.price}
                              onChange={(e) => setFormData({...formData, price: e.target.value})}
                              className="w-full bg-[#F9F6F2] border border-[#EAE2D8] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/40 font-bold text-sm text-[#2D221F]" 
                              placeholder="1250" 
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/90 ml-1">Collection</label>
                            <div className="relative">
                              <select 
                                value={formData.category_id}
                                onChange={(e) => setFormData({...formData, category_id: e.target.value})}
                                className="w-full bg-[#F9F6F2] border border-[#EAE2D8] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/40 font-bold text-sm text-[#2D221F] appearance-none cursor-pointer"
                              >
                                {categories.map(cat => (
                                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                              </select>
                              <ChevronRight size={16} className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-[#2D221F]/40 pointer-events-none" />
                            </div>
                          </div>
                        </>
                      )}
                      {activeMode === 'categories' && (
                        <div className="space-y-3">
                          <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/90 ml-1">Visual URL</label>
                          <input 
                            value={formData.image_url}
                            onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                            className="w-full bg-[#F9F6F2] border border-[#EAE2D8] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/40 font-bold text-sm text-[#2D221F]" 
                            placeholder="https://images.unsplash.com/..." 
                          />
                        </div>
                      )}
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/90 ml-1">
                          {activeMode === 'products' ? 'Photography URL' : 'Description'}
                        </label>
                        {activeMode === 'products' ? (
                          <input 
                            value={formData.images[0]}
                            onChange={(e) => setFormData({...formData, images: [e.target.value]})}
                            className="w-full bg-[#F9F6F2] border border-[#EAE2D8] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/40 font-bold text-sm text-[#2D221F]" 
                            placeholder="https://..." 
                          />
                        ) : (
                          <textarea 
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                            className="w-full bg-[#F9F6F2] border border-[#EAE2D8] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/40 font-bold text-sm text-[#2D221F] h-28 resize-none" 
                            placeholder="Collection details..." 
                          />
                        )}
                      </div>
                      {activeMode === 'products' && (
                        <div className="space-y-3">
                          <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/90 ml-1">Archive Narrative</label>
                          <textarea 
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                            className="w-full bg-[#F9F6F2] border border-[#EAE2D8] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/40 font-bold text-sm text-[#2D221F] h-28 resize-none" 
                            placeholder="A rich narrative of flavors..." 
                          />
                        </div>
                      )}
                      <div className="flex items-center gap-4 pt-2">
                        <label className="flex items-center gap-3 cursor-pointer group">
                           <div 
                            onClick={() => setFormData({...formData, is_hidden: !formData.is_hidden})}
                            className={cn(
                              "w-10 h-5 rounded-full transition-all relative",
                              formData.is_hidden ? "bg-red-400" : "bg-[#EAE2D8]"
                            )}
                           >
                              <div className={cn(
                                "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                                formData.is_hidden ? "left-6" : "left-1"
                              )} />
                           </div>
                           <span className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60">Archive from catalog</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-6 pt-6 items-center">
                     <Button variant="premium" className="flex-grow py-5 shadow-2xl" onClick={handleSubmit}>
                        <Save size={18} className="mr-3" />
                        {editingItem ? 'Update Archive' : 'Commit to Archive'}
                     </Button>
                     <button onClick={() => setShowAddModal(false)} className="px-8 font-black uppercase tracking-widest text-[10px] text-[#2D221F]/80 hover:text-red-600 transition-colors py-4">Discard Draft</button>
                  </div>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 4. DELETE CONFIRMATION MODAL */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowDeleteConfirm(null)} className="fixed inset-0 bg-[#2D221F]/60 backdrop-blur-md z-[120]" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 m-auto w-full max-w-sm h-fit bg-white rounded-[2.5rem] shadow-3d z-[130] overflow-hidden p-10 text-center space-y-6"
            >
               <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-red-500 mx-auto">
                  <AlertTriangle size={40} />
               </div>
               <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#2D221F] uppercase tracking-tight">Irreversible Action</h3>
                  <p className="text-[10px] text-[#2D221F]/60 font-bold uppercase tracking-widest leading-relaxed">
                    You are about to delete this {activeMode === 'products' ? 'masterpiece' : 'series'} permanently. This action cannot be undone.
                  </p>
               </div>
               <div className="flex flex-col gap-3 pt-4">
                  <button 
                    onClick={handleDelete}
                    className="w-full py-4 bg-red-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-600 transition-all shadow-lg"
                  >
                    Confirm Deletion
                  </button>
                  <button 
                    onClick={() => setShowDeleteConfirm(null)}
                    className="w-full py-4 text-[#2D221F]/60 font-black text-[10px] uppercase tracking-widest hover:text-[#2D221F] transition-all"
                  >
                    Cancel
                  </button>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
