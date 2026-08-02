import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPENSES_LEDGER as INITIAL_EXPENSES } from "@/lib/admin-data";
import { Receipt, Plus, Search, Filter, Package, Truck, X, Calendar, CreditCard, AlignLeft, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const ExpenseModule = () => {
  const [expenses, setExpenses] = React.useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Initialize and sync with localStorage
  React.useEffect(() => {
    const saved = localStorage.getItem("atelier_expenses");
    if (saved) {
      try {
        setExpenses(JSON.parse(saved));
      } catch (e) {
        setExpenses(INITIAL_EXPENSES);
      }
    } else {
      setExpenses(INITIAL_EXPENSES);
    }
  }, []);

  // Save to localStorage whenever expenses change
  React.useEffect(() => {
    if (expenses.length > 0) {
      localStorage.setItem("atelier_expenses", JSON.stringify(expenses));
    }
  }, [expenses]);

  const [formData, setFormData] = useState({
    item: "",
    category: "Ingredients",
    amount: "",
    date: new Date().toISOString().split('T')[0],
    paymentMethod: "Bank Transfer",
    supplier: "Local Market",
    notes: ""
  });

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const newExpense = {
      id: `EXP-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      item: formData.item,
      category: formData.category,
      amount: parseInt(formData.amount),
      date: formData.date,
      supplier: formData.supplier,
      status: "Paid" as const
    };

    setExpenses([newExpense, ...expenses]);
    setIsModalOpen(false);
    setFormData({
      item: "",
      category: "Ingredients",
      amount: "",
      date: new Date().toISOString().split('T')[0],
      paymentMethod: "Bank Transfer",
      supplier: "Local Market",
      notes: ""
    });
  };

  const filteredExpenses = expenses.filter(exp => 
    exp.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
    exp.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    exp.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12 relative">
      {/* Header & Quick Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-[#2D221F] font-heading tracking-tight uppercase">Expense <span className="text-[#B89B72] italic">Ledger</span></h2>
          <p className="text-[10px] text-[#2D221F]/40 uppercase tracking-[0.4em] font-black mt-2">Financial Outflow Management</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white px-6 py-3 rounded-2xl border border-[#EAE2D8] flex items-center gap-4 shadow-sm group">
             <Search size={16} className="text-[#2D221F]/20 group-focus-within:text-[#B89B72] transition-colors" />
             <input 
                placeholder="Search expenses..." 
                className="bg-transparent border-none outline-none text-[10px] font-black text-[#2D221F] w-48 placeholder:text-[#2D221F]/10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
             />
          </div>
          <Button variant="premium" size="md" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} className="mr-2" />
            Add Expense
          </Button>
        </div>
      </div>

      {/* Expense Categories Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Ingredients", amount: `Rs. ${expenses.filter(e => e.category === 'Ingredients').reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}`, trend: "+12%", icon: Package, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Packaging", amount: `Rs. ${expenses.filter(e => e.category === 'Packaging').reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}`, trend: "-5%", icon: DollarSign, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Delivery", amount: `Rs. ${expenses.filter(e => e.category === 'Delivery').reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}`, trend: "+2%", icon: Truck, color: "text-green-600", bg: "bg-green-50" },
          { label: "Utilities", amount: `Rs. ${expenses.filter(e => e.category === 'Utilities').reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}`, trend: "0%", icon: Receipt, color: "text-red-600", bg: "bg-red-50" },
        ].map((cat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-[#EAE2D8] shadow-sm flex items-center gap-4">
            <div className={cn("p-4 rounded-xl", cat.bg, cat.color)}>
              <cat.icon size={20} />
            </div>
            <div>
              <p className="text-[8px] font-black text-[#2D221F]/30 uppercase tracking-widest">{cat.label}</p>
              <p className="text-sm font-black text-[#2D221F] mt-1">{cat.amount}</p>
              <p className={cn("text-[8px] font-bold mt-1", cat.trend.startsWith('+') ? "text-red-500" : "text-green-500")}>
                {cat.trend} this month
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-[2.5rem] border border-[#EAE2D8] overflow-hidden shadow-sm">
        <div className="p-8 border-b border-[#F9F6F2] flex items-center justify-between">
          <h3 className="text-xs font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
            <Receipt size={14} className="text-[#B89B72]" />
            Recent Outflows
          </h3>
          <button className="text-[9px] font-black text-[#B89B72] uppercase tracking-widest hover:translate-x-1 transition-transform flex items-center gap-2">
            Export Report <Filter size={12} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#FDFBF9] border-b border-[#F9F6F2]">
                {["Expense ID", "Category", "Description", "Supplier", "Date", "Amount"].map((h) => (
                  <th key={h} className="text-left py-5 px-8 text-[9px] font-black text-[#2D221F]/30 uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F9F6F2]">
              <AnimatePresence mode="popLayout">
                {filteredExpenses.map((exp) => (
                  <motion.tr 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={exp.id} 
                    className="hover:bg-[#FDFBF9] transition-colors group"
                  >
                    <td className="py-5 px-8 text-[10px] font-black text-[#2D221F]">{exp.id}</td>
                    <td className="py-5 px-8">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest",
                        exp.category === "Ingredients" ? "bg-amber-100 text-amber-700" :
                        exp.category === "Packaging" ? "bg-blue-100 text-blue-700" :
                        exp.category === "Delivery" ? "bg-green-100 text-green-700" :
                        "bg-red-100 text-red-700"
                      )}>
                        {exp.category}
                      </span>
                    </td>
                    <td className="py-5 px-8 text-[10px] text-[#2D221F]/60 font-bold">{exp.item}</td>
                    <td className="py-5 px-8 text-[10px] text-[#B89B72] font-black uppercase tracking-tight">{exp.supplier}</td>
                    <td className="py-5 px-8 text-[10px] text-[#2D221F]/40 font-bold">{exp.date}</td>
                    <td className="py-5 px-8 text-[10px] font-black text-[#2D221F]">Rs. {exp.amount.toLocaleString()}</td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Expense Modal */}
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
                  <h3 className="text-xl font-bold text-[#2D221F] uppercase tracking-tight">Add New <span className="text-[#B89B72] italic">Expense</span></h3>
                  <p className="text-[9px] text-[#2D221F]/40 uppercase font-black tracking-widest mt-1">Record a new financial outflow</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-[#EAE2D8]">
                  <X size={20} className="text-[#2D221F]/40" />
                </button>
              </div>

              <form onSubmit={handleAddExpense} className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                      <Receipt size={12} className="text-[#B89B72]" /> Expense Title
                    </label>
                    <input 
                      required
                      className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors"
                      placeholder="e.g. Premium Butter Stock"
                      value={formData.item}
                      onChange={(e) => setFormData({...formData, item: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                      <Filter size={12} className="text-[#B89B72]" /> Category
                    </label>
                    <select 
                      className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors appearance-none"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      <option>Ingredients</option>
                      <option>Packaging</option>
                      <option>Delivery</option>
                      <option>Utilities</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                      <DollarSign size={12} className="text-[#B89B72]" /> Amount (Rs.)
                    </label>
                    <input 
                      required
                      type="number"
                      className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors"
                      placeholder="5000"
                      value={formData.amount}
                      onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                      <Calendar size={12} className="text-[#B89B72]" /> Date
                    </label>
                    <input 
                      type="date"
                      className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                      <CreditCard size={12} className="text-[#B89B72]" /> Payment Method
                    </label>
                    <select 
                      className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors appearance-none"
                      value={formData.paymentMethod}
                      onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                    >
                      <option>Bank Transfer</option>
                      <option>Cash on Delivery</option>
                      <option>Credit Card</option>
                      <option>Cheque</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                      <Truck size={12} className="text-[#B89B72]" /> Supplier
                    </label>
                    <input 
                      className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors"
                      placeholder="e.g. Metro Wholesale"
                      value={formData.supplier}
                      onChange={(e) => setFormData({...formData, supplier: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-2">
                    <AlignLeft size={12} className="text-[#B89B72]" /> Notes / Description
                  </label>
                  <textarea 
                    rows={3}
                    className="w-full bg-[#FDFBF9] border border-[#EAE2D8] rounded-xl px-4 py-3 text-[11px] font-bold text-[#2D221F] outline-none focus:border-[#B89B72] transition-colors resize-none"
                    placeholder="Add any extra details here..."
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  />
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                  <Button type="submit" variant="premium" className="flex-1 rounded-xl">Record Expense</Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

