"use client";

import React from "react";
import { motion } from "framer-motion";
import { ADMIN_STATS, RECENT_ACTIVITY, ORDER_LEDGER, PRODUCT_PERFORMANCE, REVENUE_DATA } from "@/lib/admin-data";
import { 
  TrendingUp, 
  ArrowRight, 
  Clock, 
  Plus, 
  Package, 
  LayoutGrid, 
  ShoppingBag, 
  Receipt, 
  Truck, 
  Sparkles, 
  BarChart3, 
  ExternalLink, 
  Activity 
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const OverviewModule = ({ onNavigate }: { onNavigate?: (section: any) => void }) => {
  const [stats, setStats] = React.useState({
    revenue: 428500,
    expenses: 0,
    profit: 0,
    productCount: 0
  });

  React.useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("atelier_products") || "[]");
    const savedExpenses = JSON.parse(localStorage.getItem("atelier_expenses") || "[]");
    
    const totalExp = savedExpenses.reduce((acc: number, curr: any) => acc + curr.amount, 0);
    const rev = 428500; // Simulated revenue for demo
    
    setStats({
      revenue: rev,
      expenses: totalExp,
      profit: rev - totalExp,
      productCount: savedProducts.length
    });
  }, []);

  return (
    <div className="space-y-10 pb-16">
      {/* 1. ATELIER COMMAND HUB (High-Contrast Accessibility Optimized) */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-[#2D221F] font-heading tracking-tight uppercase">Atelier <span className="text-[#B89B72] italic font-bold text-2xl lowercase tracking-normal">command center</span></h2>
            <p className="text-[10px] text-[#2D221F]/80 uppercase tracking-[0.4em] font-black mt-2">Centralized Bakery Operations</p>
          </div>
          <div className="flex items-center space-x-3 text-[#B89B72]">
             <Clock size={14} className="animate-pulse" />
             <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-100">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "New Masterpiece", desc: `${stats.productCount} Items in Catalog`, icon: Plus, color: "bg-[#2D221F] text-white", tab: "products" },
            { id: "add-cat", label: "Series Creation", desc: "Create new category", icon: LayoutGrid, color: "bg-white text-[#2D221F] border-[#EAE2D8]", tab: "categories" },
            { id: "log-exp", label: "Expense Entry", desc: `${(stats.expenses / 1000).toFixed(1)}k Recorded Costs`, icon: Receipt, color: "bg-white text-[#2D221F] border-[#EAE2D8]", tab: "expenses" },
            { id: "sup-call", label: "Supplier Connect", desc: "Manage resource partners", icon: Truck, color: "bg-white text-[#2D221F] border-[#EAE2D8]", tab: "suppliers" },
          ].map((action, i) => (
            <motion.button
              key={i}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate?.(action.tab)}
              className={cn(
                "p-8 rounded-[2.5rem] border flex flex-col items-start text-left space-y-6 transition-all duration-500 shadow-sm relative group overflow-hidden",
                action.color
              )}
            >
              {action.color.includes('bg-white') && (
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#B89B72]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500",
                action.color.includes('bg-[#2D221F]') ? "bg-[#B89B72] text-[#2D221F] shadow-[0_0_20px_#B89B7288]" : "bg-[#F9F6F2] text-[#B89B72]"
              )}>
                <action.icon size={22} />
              </div>
              <div className="space-y-1 relative z-10">
                <h4 className="text-sm font-black uppercase tracking-widest">{action.label}</h4>
                <p className={cn(
                  "text-[10px] font-black leading-relaxed",
                  action.color.includes('bg-[#2D221F]') ? "text-white/80" : "text-[#2D221F]/80"
                )}>{action.desc}</p>
              </div>
              <ArrowRight size={18} className={cn(
                "transition-all duration-500 group-hover:translate-x-2",
                action.color.includes('bg-[#2D221F]') ? "text-[#B89B72]" : "text-[#2D221F]/40"
              )} />
            </motion.button>
          ))}
        </div>
      </section>

      {/* 2. REAL-TIME INTELLIGENCE (Business Performance) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        {/* Sales & Analytics (2/3 width) */}
        <div className="xl:col-span-2 space-y-10">
          <div className="bg-white p-10 rounded-[3rem] border border-[#EAE2D8] shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity pointer-events-none">
              <BarChart3 size={120} />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-[#B89B72] mb-1">
                   <TrendingUp size={16} />
                   <span className="text-[10px] font-black uppercase tracking-[0.4em]">Revenue Growth</span>
                </div>
                <h3 className="text-4xl font-bold text-[#2D221F] font-heading tracking-tighter leading-none">Rs. {stats.revenue.toLocaleString()} <span className="text-[#B89B72] text-xl italic font-bold ml-2 lowercase">this month</span></h3>
              </div>
              <div className="flex gap-6">
                 <div className="text-right">
                    <p className="text-[9px] font-black text-[#2D221F]/60 uppercase tracking-widest">Total Expenses</p>
                    <p className="text-lg font-bold text-red-600 mt-1">Rs. {stats.expenses.toLocaleString()}</p>
                 </div>
                 <div className="w-[1px] h-10 bg-[#EAE2D8]" />
                 <div className="text-right">
                    <p className="text-[9px] font-black text-[#2D221F]/60 uppercase tracking-widest">Net Profit</p>
                    <p className={cn("text-lg font-bold mt-1", stats.profit >= 0 ? "text-green-700" : "text-red-700")}>Rs. {stats.profit.toLocaleString()}</p>
                 </div>
              </div>
            </div>

            {/* Simple Visual Chart Area */}
            <div className="h-64 flex items-end justify-between gap-4 px-4 pt-10">
              {REVENUE_DATA.map((data, i) => (
                <div key={i} className="flex-grow flex flex-col items-center gap-4 group/bar">
                  <div className="relative w-full flex justify-center">
                    <motion.div 
                      initial={{ height: 0 }} 
                      animate={{ height: data.value / 40 }} 
                      className="w-full max-w-[40px] bg-[#F9F6F2] group-hover/bar:bg-[#B89B72]/30 rounded-t-2xl transition-all duration-500 relative"
                    >
                      <motion.div 
                        initial={{ height: 0 }} 
                        animate={{ height: (data.value / 40) * 0.7 }} 
                        className="absolute bottom-0 left-0 right-0 bg-[#2D221F] group-hover/bar:bg-[#B89B72] rounded-t-2xl transition-all duration-700 delay-100" 
                      />
                    </motion.div>
                    <div className="absolute -top-8 opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap bg-[#2D221F] text-white text-[9px] px-3 py-1.5 rounded-lg font-black tracking-widest z-10">
                      Rs. {data.value.toLocaleString()}
                    </div>
                  </div>
                  <span className="text-[9px] font-black text-[#2D221F]/80 uppercase tracking-widest">{data.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Selling Products */}
          <div className="bg-white p-10 rounded-[3rem] border border-[#EAE2D8] shadow-sm">
             <div className="flex items-center justify-between mb-8">
                <div className="space-y-1">
                   <h3 className="text-lg font-bold text-[#2D221F] font-heading uppercase tracking-tight">Best <span className="text-[#B89B72] italic font-bold">sellers</span></h3>
                   <p className="text-[9px] text-[#2D221F]/80 uppercase tracking-widest font-black">Product Performance Index</p>
                </div>
                <button 
                  onClick={() => onNavigate?.('analytics')}
                  className="text-[9px] font-black text-[#B89B72] uppercase tracking-[0.2em] flex items-center space-x-2 group hover:text-[#2D221F] transition-colors"
                >
                   <span>Full Analytics</span>
                   <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PRODUCT_PERFORMANCE.map((product, i) => (
                  <div key={i} className="flex items-center gap-6 p-5 bg-[#FDFBF9] rounded-2xl border border-[#F9F6F2] group hover:border-[#B89B72]/50 transition-all cursor-pointer">
                    <div className="w-16 h-16 rounded-xl bg-white border border-[#EAE2D8] flex items-center justify-center shrink-0 shadow-sm relative overflow-hidden">
                       <Package size={24} className="text-[#B89B72]/40" />
                       <div className="absolute top-1 right-1">
                          <Sparkles size={10} className="text-[#B89B72] opacity-0 group-hover:opacity-100 transition-opacity" />
                       </div>
                    </div>
                    <div className="flex-grow space-y-1">
                       <p className="text-[10px] font-black text-[#2D221F] uppercase tracking-tight truncate group-hover:text-[#B89B72] transition-colors">{product.name}</p>
                       <p className="text-[9px] text-[#2D221F]/80 font-bold italic">{product.category}</p>
                       <div className="flex items-center justify-between pt-1">
                          <span className="text-[10px] font-black text-[#B89B72]">Rs. {product.revenue.toLocaleString()}</span>
                          <span className="text-[8px] font-black text-green-700 uppercase">{product.growth}</span>
                       </div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Sidebar Status (1/3 width) */}
        <div className="space-y-10">
          {/* Active Ledger Summary */}
          <div className="bg-[#2D221F] p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
            <div className="relative z-10 space-y-8">
               <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-[#B89B72]/40 flex items-center justify-center text-[#B89B72]">
                     <ShoppingBag size={20} />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#B89B72] animate-pulse">Live Orders</span>
               </div>
               
               <div className="space-y-5">
                  {ORDER_LEDGER.slice(0, 3).map((order, i) => (
                    <div key={i} className="flex items-start justify-between group/order cursor-pointer border-b border-white/10 pb-4">
                       <div className="space-y-1">
                          <p className="text-[11px] font-black text-white group-hover/order:text-[#B89B72] transition-colors">{order.customer}</p>
                          <p className="text-[9px] text-white/80 font-bold italic truncate max-w-[140px]">{order.item}</p>
                       </div>
                       <div className="text-right">
                          <p className="text-[10px] font-black text-white">Rs. {order.total.toLocaleString()}</p>
                          <span className={cn(
                            "text-[7px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full mt-1 inline-block",
                            order.status === 'pending' ? 'bg-amber-500/30 text-amber-500' : 'bg-blue-500/30 text-blue-500'
                          )}>
                            {order.status}
                          </span>
                       </div>
                    </div>
                  ))}
               </div>

               <Button variant="premium" size="md" className="w-full py-4 text-[9px] group/btn">
                  <span>View Full Ledger</span>
                  <ExternalLink size={14} className="ml-2 opacity-100 group-hover/btn:opacity-100 transition-opacity" />
               </Button>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-white p-10 rounded-[3rem] border border-[#EAE2D8] shadow-sm">
             <h3 className="text-xs font-black text-[#2D221F] uppercase tracking-widest mb-8 flex items-center gap-2">
                <Activity size={14} className="text-[#B89B72]" />
                Protocol Feed
             </h3>
             <div className="space-y-8 relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-[#F9F6F2]" />
                {RECENT_ACTIVITY.map((activity, i) => (
                  <div key={i} className="flex items-start gap-5 relative group">
                    <div className={cn(
                      "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 z-10 transition-transform group-hover:scale-110 shadow-md",
                      activity.bg, activity.color
                    )}>
                       <activity.icon size={14} />
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-black text-[#2D221F] uppercase tracking-tight leading-none">{activity.title}</p>
                       <p className="text-[9px] text-[#2D221F]/80 font-bold leading-relaxed line-clamp-2">{activity.desc}</p>
                       <p className="text-[8px] font-black text-[#B89B72] uppercase tracking-widest mt-1.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
