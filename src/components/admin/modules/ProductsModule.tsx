"use client";

import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { useToast, Toast } from "@/components/ui/Toast";
import { uploadProductImage } from "@/lib/supabase";
import { 
  Plus, 
  Search, 
  LayoutGrid, 
  List,
  Edit2,
  Trash2,
  Package,
  X,
  Save,
  AlertTriangle,
  Upload,
  Image as ImageIcon
} from "lucide-react";
import { cn, formatPrice, compressImage } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Product } from "@/types";

export const ProductsModule = () => {
  const { products, addProduct, updateProduct, deleteProduct, isLoading } = useProducts();
  const { categories } = useCategories();
  const { toast, showToast, hideToast } = useToast();

  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Product | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category_id: "",
    subcategory_id: "",
    description: "",
    calories: "",
    composition: "",
    is_hidden: false
  });

  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setUploadedImage(null);
    setSelectedFile(null);
    setFormData({
      name: "",
      price: "",
      category_id: categories[0]?.id || "",
      subcategory_id: "",
      description: "",
      calories: "",
      composition: "",
      is_hidden: false
    });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (item: Product) => {
    setEditingItem(item);
    setUploadedImage(item.images[0]);
    setSelectedFile(null);
    setFormData({
      name: item.name,
      price: item.price.toString(),
      category_id: item.category_id || "",
      subcategory_id: item.subcategory_id || "",
      description: item.short_description || "",
      calories: item.calories || "",
      composition: item.composition || "",
      is_hidden: item.is_hidden || false
    });
    setShowAddModal(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      try {
        const compressed = await compressImage(file);
        setUploadedImage(compressed);
      } catch (err) {
        showToast("Image optimization failed", "error");
      }
    }
  };

  const handleSubmit = async () => {
    if (!uploadedImage) {
      showToast("Please upload an image", "error");
      return;
    }
    
    setIsSubmitting(true);
    try {
      let imageUrl = uploadedImage;
      
      // If we have a new file selected, upload it to professional storage
      if (selectedFile) {
        const publicUrl = await uploadProductImage(selectedFile, selectedFile.name);
        if (publicUrl) {
          imageUrl = publicUrl;
        }
      }

      const productData = {
        name: formData.name,
        slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
        price: parseFloat(formData.price),
        category_id: formData.category_id,
        subcategory_id: formData.subcategory_id,
        short_description: formData.description,
        calories: formData.calories,
        composition: formData.composition,
        images: [imageUrl],
        is_hidden: formData.is_hidden,
        stock_status: "in_stock",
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
      setShowAddModal(false);
    } catch (err: any) {
      showToast(err.message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (showDeleteConfirm) {
      try {
        await deleteProduct(showDeleteConfirm);
        showToast("Masterpiece deleted successfully");
      } catch (err: any) {
        showToast(err.message, "error");
      } finally {
        setShowDeleteConfirm(null);
      }
    }
  };

  return (
    <div className="space-y-6 pb-8 relative h-full flex flex-col">
      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}

      <div className="flex items-center justify-between gap-4 bg-white p-6 rounded-[1.5rem] border border-[#EAE2D8] shadow-sm relative overflow-hidden shrink-0">
        <div className="absolute top-0 left-0 w-1 h-full bg-[#B89B72]" />
        <div>
          <h2 className="text-lg font-bold text-[#2D221F] font-heading uppercase tracking-tight leading-tight">Masterpieces</h2>
          <p className="text-[7px] text-[#2D221F]/60 uppercase tracking-[0.3em] font-black mt-0.5">Inventory Control</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center space-x-2 bg-[#FDFBF9] px-3 py-1.5 rounded-lg border border-[#EAE2D8] group">
            <Search size={12} className="text-[#2D221F]/40" />
            <input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..." 
              className="bg-transparent border-none outline-none text-[9px] font-bold text-[#2D221F] w-32" 
            />
          </div>
          <div className="flex p-0.5 bg-[#F9F6F2] rounded-lg border border-[#EAE2D8]/30">
            <button onClick={() => setView("grid")} className={cn("p-1.5 rounded-md transition-all", view === "grid" ? "bg-white text-[#B89B72] shadow-sm" : "text-[#2D221F]/40")}><LayoutGrid size={12} /></button>
            <button onClick={() => setView("list")} className={cn("p-1.5 rounded-md transition-all", view === "list" ? "bg-white text-[#B89B72] shadow-sm" : "text-[#2D221F]/40")}><List size={12} /></button>
          </div>
          <Button variant="premium" size="sm" className="h-8 px-4 text-[9px]" onClick={handleOpenAddModal}>
            <Plus size={12} className="mr-1.5" />
            New Piece
          </Button>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto scrollbar-hide pr-1">
        {isLoading ? (
          <div className="flex justify-center py-10"><div className="w-6 h-6 border-2 border-[#B89B72] border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 pb-4">
            {filteredProducts.map((product) => (
              <motion.div key={product.id} className="bg-white rounded-2xl border border-[#EAE2D8] p-3 shadow-sm hover:shadow-md transition-all group relative">
                <div className="aspect-square rounded-xl overflow-hidden mb-3 border border-[#F9F6F2] relative bg-[#F9F6F2]">
                  <img src={product.images[0]} className={cn("w-full h-full object-cover group-hover:scale-105 transition-transform duration-500", product.is_hidden && "grayscale opacity-40")} />
                  <div className="absolute top-1.5 right-1.5 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleOpenEditModal(product)} className="p-1.5 bg-white/90 backdrop-blur-sm rounded-lg text-[#2D221F] shadow-sm border border-[#EAE2D8] hover:text-[#B89B72]"><Edit2 size={10} /></button>
                    <button onClick={() => setShowDeleteConfirm(product.id)} className="p-1.5 bg-white/90 backdrop-blur-sm rounded-lg text-red-500 shadow-sm border border-[#EAE2D8] hover:bg-red-50"><Trash2 size={10} /></button>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[7px] font-black text-[#B89B72] uppercase tracking-widest truncate">
                    {categories.find(c => c.id === product.category_id)?.name}
                    {product.subcategory_id && ` • ${product.subcategory_id.replace('-', ' ')}`}
                  </p>
                  <h4 className="text-[10px] font-bold text-[#2D221F] truncate">{product.name}</h4>
                  <div className="flex justify-between items-center pt-1.5 border-t border-[#F9F6F2] mt-1.5">
                    <p className="text-[9px] font-black">{formatPrice(product.price)}</p>
                    <div className={cn("w-1.5 h-1.5 rounded-full", product.is_hidden ? "bg-red-400" : "bg-green-500")} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {showAddModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddModal(false)} className="fixed inset-0 bg-[#1A1614]/80 backdrop-blur-md z-[100]" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="fixed inset-0 m-auto w-full max-w-2xl h-fit bg-white rounded-[3rem] p-12 z-[110] shadow-3d">
               <div className="grid grid-cols-2 gap-10">
                  <div className="col-span-2 flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold text-[#2D221F] uppercase tracking-tight">{editingItem ? 'Refine' : 'New'} Masterpiece</h3>
                      <p className="text-[9px] text-[#B89B72] font-black uppercase tracking-[0.4em] mt-1">Archive Update Protocol</p>
                    </div>
                    <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-xl transition-colors"><X size={24} /></button>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Entity Name</label>
                      <input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#F9F6F2] p-4 rounded-2xl outline-none font-bold text-sm border border-transparent focus:border-[#B89B72]/20" placeholder="Product Name..." />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Valuation (PKR)</label>
                      <input value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="w-full bg-[#F9F6F2] p-4 rounded-2xl outline-none font-bold text-sm border border-transparent focus:border-[#B89B72]/20" placeholder="0.00" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Series Assignment</label>
                      <select value={formData.category_id} onChange={(e) => setFormData({...formData, category_id: e.target.value, subcategory_id: ""})} className="w-full bg-[#F9F6F2] p-4 rounded-2xl outline-none font-bold text-sm border border-transparent focus:border-[#B89B72]/20 appearance-none">
                        {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                      </select>
                    </div>
                    {(categories || []).find(c => c.id === formData.category_id)?.sub_categories && (categories || []).find(c => c.id === formData.category_id)!.sub_categories!.length > 0 && (
                      <div className="space-y-2">
                        <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Sub-Series Assignment</label>
                        <select value={formData.subcategory_id} onChange={(e) => setFormData({...formData, subcategory_id: e.target.value})} className="w-full bg-[#F9F6F2] p-4 rounded-2xl outline-none font-bold text-sm border border-transparent focus:border-[#B89B72]/20 appearance-none">
                          <option value="">Select Sub-Series...</option>
                          {(categories || []).find(c => c.id === formData.category_id)?.sub_categories?.map((sub: any) => (
                            <option key={sub.id} value={sub.id}>{sub.name}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Photography</label>
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="aspect-[4/3] bg-[#F9F6F2] rounded-2xl border-2 border-dashed border-[#EAE2D8] flex flex-col items-center justify-center cursor-pointer hover:border-[#B89B72] transition-all overflow-hidden relative"
                      >
                        {uploadedImage ? (
                          <>
                            <img src={uploadedImage} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity">
                              <Upload className="text-white" />
                            </div>
                          </>
                        ) : (
                          <div className="text-center">
                            <ImageIcon className="mx-auto text-[#B89B72] mb-2" size={24} />
                            <p className="text-[10px] font-bold text-[#2D221F]/40">Click to Upload</p>
                          </div>
                        )}
                        <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Artisan's Note</label>
                      <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full bg-[#F9F6F2] p-4 rounded-2xl outline-none font-bold text-sm h-20 border border-transparent focus:border-[#B89B72]/20" placeholder="Short description..." />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Calories (kcal)</label>
                        <input value={formData.calories} onChange={(e) => setFormData({...formData, calories: e.target.value})} className="w-full bg-[#F9F6F2] p-4 rounded-2xl outline-none font-bold text-sm border border-transparent focus:border-[#B89B72]/20" placeholder="e.g. 250" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Bake Composition</label>
                        <input value={formData.composition} onChange={(e) => setFormData({...formData, composition: e.target.value})} className="w-full bg-[#F9F6F2] p-4 rounded-2xl outline-none font-bold text-sm border border-transparent focus:border-[#B89B72]/20" placeholder="e.g. Flour, Sugar..." />
                      </div>
                    </div>
                  </div>

                  <div className="col-span-2 flex items-center justify-between pt-6 border-t border-[#F9F6F2]">
                    <label className="flex items-center gap-3 cursor-pointer">
                       <input type="checkbox" checked={formData.is_hidden} onChange={(e) => setFormData({...formData, is_hidden: e.target.checked})} className="w-4 h-4 accent-[#B89B72]" />
                       <span className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/60">Archive from Catalog</span>
                    </label>
                    <div className="flex gap-4">
                      <button onClick={() => setShowAddModal(false)} className="px-8 font-black uppercase tracking-widest text-[10px] text-gray-400 hover:text-red-500">Discard</button>
                      <Button variant="premium" className="px-10 py-4 shadow-xl" onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>
                            <Save size={18} className="mr-2" />
                            Commit Piece
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showDeleteConfirm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowDeleteConfirm(null)} className="fixed inset-0 bg-[#1A1614]/80 backdrop-blur-md z-[150]" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="fixed inset-0 m-auto w-full max-w-sm h-fit bg-white rounded-[2.5rem] p-10 z-[160] text-center space-y-6 shadow-3d">
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto"><AlertTriangle size={40} /></div>
              <div>
                <h4 className="text-xl font-bold text-[#2D221F] uppercase">Delete Piece?</h4>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-2">This action is irreversible.</p>
              </div>
              <div className="flex flex-col gap-3">
                <button onClick={handleDelete} className="w-full py-4 bg-red-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg">Confirm Deletion</button>
                <button onClick={() => setShowDeleteConfirm(null)} className="w-full py-4 text-gray-400 font-black text-[10px] uppercase tracking-widest">Cancel</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
