"use client";

import React, { useState, useRef } from "react";
import { Product } from "@/types";
import { 
  Edit3, 
  Eye, 
  EyeOff, 
  Trash2, 
  Check, 
  X, 
  MoveUp, 
  MoveDown, 
  Upload, 
  Save,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, compressImage } from "@/lib/utils";
import { useCategories } from "@/hooks/useCategories";

interface InlineProductEditorProps {
  product: Product;
  onUpdate: (updated: Product) => void;
  onDelete: (id: string) => void;
  onReorder?: (id: string, direction: 'up' | 'down') => void;
  forceOpen?: boolean;
}

export function InlineProductEditor({ product, onUpdate, onDelete, onReorder, forceOpen }: InlineProductEditorProps) {
  const [isModalOpen, setIsModalOpen] = useState(forceOpen || false);
  const { categories } = useCategories();
  const [uploadedImage, setUploadedImage] = useState<string | null>(product.images[0]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImage(file);
        setUploadedImage(compressed);
      } catch (error) {
        console.error("Compression failed:", error);
      }
    }
  };

  const handleSaveChanges = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updated: Product = {
      ...product,
      name: formData.get("name") as string,
      price: Number(formData.get("price")),
      short_description: formData.get("description") as string,
      category_id: formData.get("category") as string,
      images: uploadedImage ? [uploadedImage, ...product.images.slice(1)] : product.images,
      updated_at: new Date().toISOString(),
    };
    onUpdate(updated);
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Quick Access Overlay (Visible on parent hover) */}
      <div 
        className="absolute inset-0 z-40 bg-[#4A3728]/10 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-[2.5rem] flex flex-col items-center justify-center pointer-events-none"
      >
        <div className="flex space-x-2 pointer-events-auto">
          <button 
            onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl text-[#4A3728] hover:bg-[#B89B72] hover:text-white transition-all transform hover:scale-110"
            title="Edit Masterpiece"
          >
            <Edit3 size={18} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onUpdate({ ...product, is_hidden: !product.is_hidden }); }}
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center shadow-xl transition-all transform hover:scale-110",
              product.is_hidden ? "bg-red-50 text-red-500" : "bg-white text-green-500 hover:bg-green-500 hover:text-white"
            )}
            title={product.is_hidden ? "Show in Catalog" : "Hide from Public"}
          >
            {product.is_hidden ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onDelete(product.id); }}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl text-[#4A3728]/40 hover:bg-red-500 hover:text-white transition-all transform hover:scale-110"
            title="Remove Piece"
          >
            <Trash2 size={18} />
          </button>
        </div>
        
        {onReorder && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex space-x-1 pointer-events-auto">
            <button 
              onClick={(e) => { e.stopPropagation(); onReorder(product.id, 'up'); }}
              className="p-1.5 bg-white/90 backdrop-blur-md rounded-lg text-[#4A3728] hover:bg-[#B89B72] hover:text-white transition-all"
            >
              <MoveUp size={14} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onReorder(product.id, 'down'); }}
              className="p-1.5 bg-white/90 backdrop-blur-md rounded-lg text-[#4A3728] hover:bg-[#B89B72] hover:text-white transition-all"
            >
              <MoveDown size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Advanced Editor Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#2D221F]/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-luxury overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-8 border-b border-[#F9F6F2] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#B89B72] mb-1 block">Atelier Live Editor</span>
                  <h2 className="text-2xl font-bold text-[#4A3728] tracking-tight">Refine <span className="italic font-serif font-light text-[#B89B72]">Masterpiece</span></h2>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-3 hover:bg-red-50 hover:text-red-500 rounded-2xl text-[#4A3728]/20 transition-all"><X size={20} /></button>
              </div>

              <div className="p-8 overflow-y-auto custom-scrollbar flex-grow">
                <form onSubmit={handleSaveChanges} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]/40 ml-4">Product Imagery</label>
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="aspect-[4/5] rounded-[2rem] bg-[#F9F6F2] border-2 border-dashed border-[#EAE2D8] flex flex-col items-center justify-center cursor-pointer hover:border-[#B89B72] transition-all overflow-hidden relative group"
                      >
                        {uploadedImage ? (
                          <>
                            <img src={uploadedImage} alt="Preview" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300"><Upload className="text-white" size={32} /></div>
                          </>
                        ) : (
                          <div className="text-center p-6"><div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#B89B72] mx-auto mb-4">ICON</div><p className="text-sm font-bold text-[#4A3728]">Click to Replace</p></div>
                        )}
                        <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]/40 ml-4">Identity Name</label>
                        <input name="name" defaultValue={product.name} required className="w-full bg-[#FDFBF9] border border-[#4A3728]/5 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/10 focus:border-[#B89B72] transition-all font-bold text-[#4A3728]" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]/40 ml-4">Valuation (PKR)</label>
                        <input name="price" type="number" defaultValue={product.price} required className="w-full bg-[#FDFBF9] border border-[#4A3728]/5 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/10 focus:border-[#B89B72] transition-all font-black text-[#4A3728]" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]/40 ml-4">Collection Assignment</label>
                        <div className="relative">
                          <select name="category" defaultValue={product.category_id} className="w-full bg-[#FDFBF9] border border-[#4A3728]/5 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/10 focus:border-[#B89B72] transition-all font-bold text-[#4A3728] appearance-none">
                            {categories.map(cat => (
                              <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                          </select>
                          <ChevronDown size={18} className="absolute right-6 top-1/2 -translate-y-1/2 text-[#B89B72] pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]/40 ml-4">Artisan's Note</label>
                    <textarea name="description" defaultValue={product.short_description} rows={4} className="w-full bg-[#FDFBF9] border border-[#4A3728]/5 rounded-3xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#B89B72]/10 focus:border-[#B89B72] transition-all font-medium text-[#4A3728] text-sm leading-relaxed" />
                  </div>
                  <div className="flex items-center justify-end space-x-4 pt-4">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-[#4A3728]/40 hover:text-[#4A3728] transition-all">Discard Changes</button>
                    <button type="submit" className="bg-[#4A3728] text-white px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-[#4A3728]/20 hover:bg-[#B89B72] transition-all flex items-center space-x-3">
                      <Save size={16} className="text-[#B89B72]" />
                      <span>Archive Updates</span>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
