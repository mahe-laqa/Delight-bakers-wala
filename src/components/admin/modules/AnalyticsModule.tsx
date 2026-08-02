import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCT_PERFORMANCE, REVENUE_DATA } from "@/lib/admin-data";
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  Calendar, 
  BarChart3, 
  Star, 
  Eye,
  ArrowUpRight,
  Package,
  Sparkles,
  PieChart,
  DollarSign,
  ArrowDownRight,
  Filter
} from "lucide-react";
import { cn } from "@/lib/utils";

export const AnalyticsModule = () => {
  const [timeRange, setTimeRange] = useState("30 Days");

  const kpis = [
    { label: "Total Revenue", value: "Rs. 428,500", trend: "+14.2%", positive: true, icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
    { label: "Total Orders", value: "1,248", trend: "+8.1%", positive: true, icon: ShoppingBag, color: "text-[#B89B72]", bg: "bg-stone-50" },
    { label: "New Customers", value: "342", trend: "-2.4%", positive: false, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Expenses", value: "Rs. 176,900", trend: "+5.2%", positive: false, icon: BarChart3, color: "text-red-600", bg: "bg-red-50" },
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Header & Range Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-[#2D221F] font-heading tracking-tight uppercase">Atelier <span className="text-[#B89B72] italic font-bold text-2xl lowercase tracking-normal">intelligence</span></h2>
          <p className="text-[10px] text-[#2D221F]/80 font-black uppercase tracking-[0.4em] mt-1">Deep Business Insights & Performance</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white rounded-2xl border border-[#EAE2D8] p-1 shadow-sm">
            {["7 Days", "30 Days", "90 Days"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={cn(
                  "px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all",
                  timeRange === range ? "bg-[#2D221F] text-white shadow-lg" : "text-[#2D221F]/40 hover:text-[#2D221F]"
                )}
              >
                {range}
              </button>
            ))}
          </div>
          <div className="bg-white p-2.5 rounded-xl border border-[#EAE2D8] shadow-sm text-[#B89B72] cursor-pointer hover:bg-[#FDFBF9] transition-colors">
            <Filter size={16} />
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i}
            className="bg-white p-8 rounded-[2.5rem] border border-[#EAE2D8] shadow-sm group hover:border-[#B89B72] transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-4 rounded-2xl", kpi.bg, kpi.color)}>
                <kpi.icon size={20} />
              </div>
              <div className={cn("flex items-center gap-1 text-[10px] font-black", kpi.positive ? "text-green-500" : "text-red-500")}>
                {kpi.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {kpi.trend}
              </div>
            </div>
            <p className="text-[9px] font-black text-[#2D221F]/30 uppercase tracking-widest">{kpi.label}</p>
            <p className="text-2xl font-bold text-[#2D221F] mt-1 font-heading">{kpi.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Top Performing Categories */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-[#EAE2D8] shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
            <PieChart size={140} />
          </div>
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-sm font-black text-[#2D221F] uppercase tracking-widest flex items-center gap-3">
               <BarChart3 size={16} className="text-[#B89B72]" />
               Revenue by Collection
            </h3>
            <span className="text-[9px] font-black text-[#B89B72] uppercase tracking-[0.2em] bg-[#B89B72]/5 px-3 py-1 rounded-full">Top Performer: Signature</span>
          </div>
          
          <div className="space-y-8">
            {[
              { label: "Signature Pastries", percentage: 42, amount: "Rs. 180,000", color: "bg-[#2D221F]" },
              { label: "Arabian Series", percentage: 28, amount: "Rs. 120,000", color: "bg-[#B89B72]" },
              { label: "Bespoke Cakes", percentage: 20, amount: "Rs. 85,700", color: "bg-[#4A3728]" },
              { label: "Studio Specials", percentage: 10, amount: "Rs. 42,800", color: "bg-[#EAE2D8]" },
            ].map((item, i) => (
              <div key={i} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-2 h-2 rounded-full", item.color)} />
                    <span className="text-[11px] font-black text-[#2D221F] uppercase tracking-tight">{item.label}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black text-[#2D221F]">{item.amount}</span>
                    <span className="text-[9px] font-black text-[#B89B72] ml-3">{item.percentage}%</span>
                  </div>
                </div>
                <div className="h-2 w-full bg-[#F9F6F2] rounded-full overflow-hidden border border-[#EAE2D8]/30">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${item.percentage}%` }} 
                    transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }} 
                    className={cn("h-full rounded-full", item.color)} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sales Momentum Card */}
        <div className="bg-[#2D221F] p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
          <div className="relative z-10 flex flex-col h-full">
             <div className="flex items-center justify-between mb-10">
                <div className="w-10 h-10 rounded-2xl bg-[#B89B72]/40 flex items-center justify-center text-[#B89B72]">
                   <TrendingUp size={20} />
                </div>
                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#B89B72]">Momentum</span>
             </div>
             
             <div className="flex-grow space-y-2">
                <p className="text-[9px] font-black uppercase tracking-widest text-white/50">Average Daily Revenue</p>
                <h4 className="text-3xl font-bold font-heading">Rs. 14,280</h4>
                <div className="flex items-center gap-2 text-green-400 mt-4">
                   <ArrowUpRight size={14} />
                   <span className="text-[10px] font-black uppercase tracking-widest">+12.4% vs prev. month</span>
                </div>
             </div>

             <div className="pt-10 mt-10 border-t border-white/10">
                <div className="grid grid-cols-2 gap-8">
                   <div>
                      <p className="text-[9px] font-black uppercase tracking-widest text-white/50">Fulfillment</p>
                      <p className="text-lg font-bold mt-1 text-[#B89B72]">98.2%</p>
                   </div>
                   <div>
                      <p className="text-[9px] font-black uppercase tracking-widest text-white/50">Efficiency</p>
                      <p className="text-lg font-bold mt-1 text-[#B89B72]">1.2x</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Product Analytics Table */}
      <div className="bg-white rounded-[3rem] border border-[#EAE2D8] overflow-hidden shadow-sm">
        <div className="p-10 border-b border-[#F9F6F2] flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-xs font-black text-[#2D221F] uppercase tracking-[0.2em] flex items-center gap-3">
              <Star size={16} className="text-[#B89B72]" />
              Masterpiece Performance
            </h3>
            <p className="text-[9px] text-[#2D221F]/80 font-bold italic tracking-tight">Analytics by sales volume and engagement</p>
          </div>
          <div className="flex gap-4">
             <div className="flex items-center gap-2 bg-[#F9F6F2] px-4 py-2 rounded-xl border border-[#EAE2D8]/50">
                <Eye size={12} className="text-[#B89B72]" />
                <span className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/80">Engagement View</span>
             </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#FDFBF9] border-b border-[#F9F6F2]">
                {["Product Details", "Sales Volume", "Revenue Generated", "Engagement Growth", "Impact Status"].map((h) => (
                  <th key={h} className="text-left py-6 px-10 text-[9px] font-black text-[#2D221F]/60 uppercase tracking-[0.1em]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F9F6F2]">
              {PRODUCT_PERFORMANCE.map((product, i) => (
                <tr key={i} className="hover:bg-[#FDFBF9] transition-colors group">
                  <td className="py-6 px-10">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-xl bg-[#F9F6F2] flex items-center justify-center border border-[#EAE2D8] group-hover:border-[#B89B72]/50 transition-all overflow-hidden relative">
                          <Package size={20} className="text-[#B89B72]/40" />
                          {i === 0 && <div className="absolute top-0 right-0 p-1"><Sparkles size={8} className="text-[#B89B72]" /></div>}
                       </div>
                       <div>
                          <p className="text-[11px] font-black text-[#2D221F] group-hover:text-[#B89B72] transition-colors leading-none">{product.name}</p>
                          <p className="text-[9px] text-[#2D221F]/80 font-black uppercase tracking-widest mt-1.5">{product.category}</p>
                       </div>
                    </div>
                  </td>
                  <td className="py-6 px-10">
                    <p className="text-[11px] font-black text-[#2D221F]">{product.sales} units</p>
                  </td>
                  <td className="py-6 px-10">
                    <p className="text-[11px] font-black text-[#2D221F]">Rs. {product.revenue.toLocaleString()}</p>
                  </td>
                  <td className="py-6 px-10">
                    <div className="flex items-center gap-2 text-green-700 font-black">
                       <ArrowUpRight size={14} />
                       <span className="text-[10px] uppercase">{product.growth}</span>
                    </div>
                  </td>
                  <td className="py-6 px-10">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest",
                      i < 2 ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                    )}>
                      {i < 2 ? "High Impact" : "Stable Growth"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
