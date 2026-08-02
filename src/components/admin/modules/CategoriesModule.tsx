"use client";

import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCategories } from "@/hooks/useCategories";
import { useToast, Toast } from "@/components/ui/Toast";
import { 
  Plus, 
  Search, 
  LayoutGrid, 
  ChevronRight,
  X,
  Save,
  Trash2,
  AlertTriangle,
  Upload,
  Image as ImageIcon
} from "lucide-react";
import { cn, compressImage } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Category } from "@/types";

export const CategoriesModule = () => {
  const { categories, addCategory, updateCategory, deleteCategory, isLoading } = useCategories();
  const { toast, showToast, hideToast } = useToast();

  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Category | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const [formData, setFormData] = useState<any>({
    name: "",
    description: "",
    sub_categories: []
  });

  const filteredCategories = useMemo(() => {
    return categories.filter(c => 
      c.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [categories, search]);

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setUploadedImage(null);
    setFormData({ name: "", description: "", sub_categories: [] });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (item: Category) => {
    setEditingItem(item);
    setUploadedImage(item.image_url || null);
    setFormData({
      name: item.name,
      description: item.description || "",
      sub_categories: item.sub_categories || []
    });
    setShowAddModal(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImage(file);
        setUploadedImage(compressed);
      } catch (err) {
        showToast("Image optimization failed", "error");
      }
    }
  };

  const handleSubmit = async () => {
    try {
      const categoryData = {
        id: editingItem ? editingItem.id : formData.name.toLowerCase().replace(/\s+/g, '-'),
        name: formData.name,
        slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
        description: formData.description,
        image_url: uploadedImage || "",
        sub_categories: formData.sub_categories || []
      };

      if (editingItem) {
        await updateCategory(editingItem.id, categoryData);
        showToast("Series updated successfully");
      } else {
        await addCategory(categoryData);
        showToast("New Series created successfully");
      }
      setShowAddModal(false);
    } catch (err: any) {
      showToast(err.message, "error");
    }
  };

  return (
    <div className="space-y-6 pb-8 relative h-full flex flex-col">
      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}

      <div className="flex items-center justify-between gap-4 bg-white p-6 rounded-[1.5rem] border border-[#EAE2D8] shadow-sm relative overflow-hidden shrink-0">
        <div className="absolute top-0 left-0 w-1 h-full bg-[#B89B72]" />
        <div>
          <h2 className="text-lg font-bold text-[#2D221F] font-heading uppercase tracking-tight leading-tight">Series</h2>
          <p className="text-[7px] text-[#2D221F]/60 uppercase tracking-[0.3em] font-black mt-0.5">Catalog Groups</p>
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
          <Button variant="premium" size="sm" className="h-8 px-4 text-[9px]" onClick={handleOpenAddModal}>
            <Plus size={12} className="mr-1.5" />
            New Series
          </Button>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto scrollbar-hide pr-1">
        {isLoading ? (
          <div className="flex justify-center py-10"><div className="w-6 h-6 border-2 border-[#B89B72] border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-4">
            {filteredCategories.map((cat) => (
              <div key={cat.id} className="bg-white p-6 rounded-[2rem] border border-[#EAE2D8] shadow-sm group hover:shadow-md transition-all relative overflow-hidden flex flex-col justify-between">
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#F9F6F2] flex items-center justify-center text-[#B89B72] border border-[#EAE2D8] group-hover:bg-[#1A1614] group-hover:text-white transition-all duration-300 overflow-hidden shadow-sm">
                         {cat.image_url ? <img src={cat.image_url} className="w-full h-full object-cover" /> : <LayoutGrid size={18} />}
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-800 text-[7px] font-black uppercase tracking-widest">Active</span>
                   </div>
                   <div>
                      <h4 className="text-sm font-black uppercase tracking-tighter text-[#2D221F] truncate">{cat.name}</h4>
                      <p className="text-[8px] text-[#2D221F]/60 font-bold uppercase tracking-widest mt-1 leading-relaxed line-clamp-2">
                        {cat.description || "No description."}
                      </p>
                      {cat.sub_categories && cat.sub_categories.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {cat.sub_categories.slice(0, 3).map((sub: any, idx: number) => (
                            <span key={idx} className="text-[6px] font-black uppercase tracking-widest px-1.5 py-0.5 bg-[#F9F6F2] text-[#B89B72] rounded-md border border-[#EAE2D8]/50">
                              {sub.name}
                            </span>
                          ))}
                          {cat.sub_categories.length > 3 && (
                            <span key="more" className="text-[6px] font-black uppercase tracking-widest px-1.5 py-0.5 bg-[#F9F6F2] text-[#B89B72] rounded-md border border-[#EAE2D8]/50">
                              +{cat.sub_categories.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                   </div>
                </div>
                <div className="pt-4 border-t border-[#F9F6F2] mt-4 flex items-center justify-between shrink-0">
                  <button onClick={() => handleOpenEditModal(cat)} className="text-[8px] font-black text-[#B89B72] uppercase tracking-[0.2em] flex items-center gap-1.5 hover:translate-x-1 transition-transform">Edit <ChevronRight size={10} /></button>
                  <button onClick={() => setShowDeleteConfirm(cat.id)} className="p-1.5 text-[#2D221F]/30 hover:text-red-500 transition-colors"><Trash2 size={12} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {showAddModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddModal(false)} className="fixed inset-0 bg-[#1A1614]/80 backdrop-blur-md z-[100]" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="fixed inset-0 m-auto w-full max-w-lg h-fit bg-white rounded-[3rem] p-12 z-[110] shadow-3d">
               <div className="space-y-8">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold text-[#2D221F] uppercase tracking-tight">{editingItem ? 'Refine' : 'New'} Series</h3>
                      <p className="text-[9px] text-[#B89B72] font-black uppercase tracking-[0.4em] mt-1">Catalog Group Protocol</p>
                    </div>
                    <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-xl transition-colors"><X size={24} /></button>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Series Identity</label>
                      <input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#F9F6F2] p-4 rounded-2xl outline-none font-bold text-sm border border-transparent focus:border-[#B89B72]/20" placeholder="Collection Name..." />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Visual Cover</label>
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="aspect-video bg-[#F9F6F2] rounded-2xl border-2 border-dashed border-[#EAE2D8] flex flex-col items-center justify-center cursor-pointer hover:border-[#B89B72] transition-all overflow-hidden relative"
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

                    <div className="space-y-1.5">
                      <label className="text-[8px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Series Narrative</label>
                      <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full bg-[#F9F6F2] p-3 rounded-xl outline-none font-bold text-[10px] h-16 border border-transparent focus:border-[#B89B72]/20" placeholder="Collection description..." />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[8px] font-black uppercase tracking-widest text-[#2D221F]/60 ml-1">Sub-Series (JSON)</label>
                      <textarea 
                        value={JSON.stringify(formData.sub_categories || [], null, 2)} 
                        onChange={(e) => {
                          try {
                            const parsed = JSON.parse(e.target.value);
                            setFormData({...formData, sub_categories: parsed});
                          } catch (err) {}
                        }} 
                        className="w-full bg-[#F9F6F2] p-3 rounded-xl outline-none font-bold text-[8px] h-20 border border-transparent focus:border-[#B89B72]/20 font-mono" 
                        placeholder='[{"id": "anniversary", "name": "Anniversary Cakes"}]' 
                      />
                      <p className="text-[6px] text-[#B89B72] font-bold uppercase tracking-widest italic leading-tight">* Define child categories in JSON array format.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button variant="premium" className="flex-grow py-5 shadow-2xl" onClick={handleSubmit}>
                      <Save size={18} className="mr-2" />
                      Commit Series
                    </Button>
                    <button onClick={() => setShowAddModal(false)} className="px-8 font-black uppercase tracking-widest text-[10px] text-gray-400 hover:text-red-500">Discard</button>
                  </div>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
