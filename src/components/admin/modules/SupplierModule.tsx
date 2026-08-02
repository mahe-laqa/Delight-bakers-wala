import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SUPPLIERS_DATA as INITIAL_SUPPLIERS } from "@/lib/admin-data";
import { Truck, Plus, Search, Phone, Mail, Package, AlertCircle, ExternalLink, X, MapPin, AlignLeft, Info } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const SupplierModule = () => {
  const [suppliers, setSuppliers] = React.useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Initialize and sync with localStorage
  React.useEffect(() => {
    const saved = localStorage.getItem("atelier_suppliers");
    if (saved) {
      try {
        setSuppliers(JSON.parse(saved));
      } catch (e) {
        setSuppliers(INITIAL_SUPPLIERS);
      }
    } else {
      setSuppliers(INITIAL_SUPPLIERS);
    }
  }, []);

  // Save to localStorage whenever suppliers change
  React.useEffect(() => {
    if (suppliers.length > 0) {
      localStorage.setItem("atelier_suppliers", JSON.stringify(suppliers));
    }
  }, [suppliers]);

  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    address: "",
    items: "",
    notes: ""
  });

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    const newSupplier = {
      id: `SUP-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      name: formData.name,
      contact: formData.contact,
      email: formData.email,
      items: formData.items,
      outstanding: 0,
      status: "Active" as const
    };

    setSuppliers([newSupplier, ...suppliers]);
    setIsModalOpen(false);
    setFormData({
      name: "",
      contact: "",
      email: "",
      address: "",
      items: "",
      notes: ""
    });
  };

  const filteredSuppliers = suppliers.filter(sup => 
    sup.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sup.items.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12 relative">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-[#2D221F] font-heading tracking-tight uppercase">Supplier <span className="text-[#B89B72] italic">Directory</span></h2>
          <p className="text-[10px] text-[#2D221F]/40 uppercase tracking-[0.4em] font-black mt-2">Inventory Resource Management</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="premium" size="md" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} className="mr-2" />
            New Supplier
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Suppliers List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2.5rem] border border-[#EAE2D8] overflow-hidden shadow-sm">
            <div className="p-8 border-b border-[#F9F6F2] flex items-center justify-between bg-[#FDFBF9]/50">
              <h3 className="text-xs font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                <Truck size={14} className="text-[#B89B72]" />
                Active Partners
              </h3>
              <div className="flex items-center gap-3">
                <div className="bg-white px-4 py-2 rounded-xl border border-[#EAE2D8] flex items-center gap-3 group">
                  <Search size={14} className="text-[#2D221F]/20 group-focus-within:text-[#B89B72]" />
                  <input 
                    placeholder="Search partners..." 
                    className="bg-transparent border-none outline-none text-[9px] font-black text-[#2D221F] w-32 placeholder:text-[#2D221F]/10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#FDFBF9]/30 border-b border-[#F9F6F2]">
                    {["Partner", "Categories", "Outstanding", "Status", "Actions"].map((h) => (
                      <th key={h} className="text-left py-5 px-8 text-[9px] font-black text-[#2D221F]/30 uppercase tracking-widest">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F9F6F2]">
                  <AnimatePresence mode="popLayout">
                    {filteredSuppliers.map((sup) => (
                      <motion.tr 
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        key={sup.id} 
                        className="hover:bg-[#FDFBF9] transition-colors group"
                      >
                        <td className="py-5 px-8">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-[#F9F6F2] flex items-center justify-center text-[#B89B72] font-black text-[10px] border border-[#EAE2D8]">
                              {sup.name.split(' ').map((n: string) => n[0]).join('')}
                            </div>
                            <div>
                              <p className="text-[11px] font-black text-[#2D221F]">{sup.name}</p>
                              <p className="text-[9px] text-[#2D221F]/40 font-bold mt-0.5">{sup.contact}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 px-8 text-[10px] text-[#2D221F]/60 font-bold max-w-[200px] truncate">{sup.items}</td>
                        <td className="py-5 px-8">
                          <p className={cn("text-[10px] font-black", sup.outstanding > 0 ? "text-red-500" : "text-green-600")}>
                            Rs. {sup.outstanding.toLocaleString()}
                          </p>
                        </td>
                        <td className="py-5 px-8">
                          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-[8px] font-black uppercase tracking-widest">
                            {sup.status}
                          </span>
                        </td>
                        <td className="py-5 px-8">
                          <button className="p-2 hover:bg-[#2D221F] hover:text-white rounded-lg transition-all text-[#2D221F]/20">
                            <ExternalLink size={14} />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick Contacts & Actions */}
        <div className="space-y-6">
          <div className="bg-[#2D221F] p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-[#B89B72]/20 flex items-center justify-center text-[#B89B72]">
                   <AlertCircle size={20} />
                 </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest">Action Alerts</h4>
                  <p className="text-[9px] text-white/40 font-bold tracking-tight">Priority procurement tasks</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { title: "Clear Dues: EcoPack Hub", desc: "Rs. 12,500 pending since May 01.", type: "urgent" },
                  { title: "Order Stock: Dairy Co.", desc: "Butter levels critical (< 10kg).", type: "stock" },
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2 hover:bg-white/10 transition-colors cursor-pointer group">
                    <p className="text-[10px] font-black text-[#B89B72] uppercase tracking-wider group-hover:translate-x-1 transition-transform">{item.title}</p>
                    <p className="text-[9px] text-white/40 font-bold leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
              <Button variant="premium" size="md" className="w-full mt-8 shadow-2xl">
                Procurement Portal
              </Button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-[#EAE2D8] shadow-sm">
             <h4 className="text-xs font-black text-[#2D221F] uppercase tracking-widest mb-6">Resource Analysis</h4>
             <div className="space-y-6">
                {[
                  { label: "Price Stability", value: "92%", color: "bg-green-500" },
                  { label: "Delivery Punctuality", value: "88%", color: "bg-[#B89B72]" },
                  { label: "Inventory Turnover", value: "74%", color: "bg-blue-500" },
                ].map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/40">{stat.label}</span>
                      <span className="text-[10px] font-black text-[#2D221F]">{stat.value}</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#F9F6F2] rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full transition-all duration-1000", stat.color)} style={{ width: stat.value }} />
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* Add Supplier Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-[#2D221F]/60 backdrop-blur-md" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl border border-[#EAE2D8] overflow-hidden"
            >
              <div className="p-8 border-b border-[#F9F6F2] flex items-center justify-between bg-[#FDFBF9]">
                <div>
                  <h3 className="text-xl font-bold text-[#2D221F] uppercase tracking-tight">Register New <span className="text-[#B89B72] italic">Partner</span></h3>
                  <p className="text-[9px] text-[#2D221F]/40 uppercase font-black tracking-widest mt-1">Onboard a new resource supplier</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-[#EAE2D8]">
                  <X size={20} className="text-[#2D221F]/40" />
                </button>
              </div>

              <form onSubmit={handleAddSupplier} className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                      <Truck size={12} className="text-[#B89B72]" /> Supplier Name
                    </label>
                    <input 
                      required
                      className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors"
                      placeholder="e.g. Royal Dairy Co."
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                      <Phone size={12} className="text-[#B89B72]" /> Contact Number
                    </label>
                    <input 
                      required
                      className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors"
                      placeholder="+92 300 1234567"
                      value={formData.contact}
                      onChange={(e) => setFormData({...formData, contact: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                      <Mail size={12} className="text-[#B89B72]" /> Email Address
                    </label>
                    <input 
                      type="email"
                      className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors"
                      placeholder="orders@royaldairy.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                      <Package size={12} className="text-[#B89B72]" /> Items Supplied
                    </label>
                    <input 
                      required
                      className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors"
                      placeholder="e.g. Butter, Cream, Cheese"
                      value={formData.items}
                      onChange={(e) => setFormData({...formData, items: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                    <MapPin size={12} className="text-[#B89B72]" /> Business Address
                  </label>
                  <input 
                    className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors"
                    placeholder="Plot 42, Industrial Area, Karachi"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                    <AlignLeft size={12} className="text-[#B89B72]" /> Additional Notes
                  </label>
                  <textarea 
                    rows={2}
                    className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors resize-none"
                    placeholder="Preferred delivery times, terms, etc."
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  />
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                  <Button type="submit" variant="premium" className="flex-1 rounded-xl">Register Supplier</Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

