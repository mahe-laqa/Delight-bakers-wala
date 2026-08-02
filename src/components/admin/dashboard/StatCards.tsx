"use client";

import React from "react";
import { 
  Package, 
  ShoppingBag, 
  Eye, 
  TrendingUp, 
  Users, 
  FileText,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ElementType;
  trend?: string;
  trendUp?: boolean;
  color: string;
  delay?: number;
}

function StatCard({ label, value, icon: Icon, trend, trendUp, color, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white p-6 rounded-[2.5rem] border border-[#EAE2D8] shadow-sm hover:shadow-xl hover:shadow-[#B89B72]/5 transition-all duration-500 relative overflow-hidden group"
    >
      <div className="flex items-start justify-between relative z-10">
        <div className="space-y-4">
          <div className={cn("p-3 rounded-2xl w-fit shadow-sm", color)}>
            <Icon size={20} />
          </div>
          <div>
            <h4 className="text-[#2D221F]/40 text-[9px] font-black tracking-[0.2em] uppercase mb-1">{label}</h4>
            <p className="text-3xl font-bold text-[#2D221F] font-heading tracking-tight">{value}</p>
          </div>
          {trend && (
            <div className="flex items-center space-x-1.5">
              <div className={cn(
                "flex items-center px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-wider",
                trendUp ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
              )}>
                {trendUp ? <ArrowUpRight size={10} className="mr-1" /> : <ArrowDownRight size={10} className="mr-1" />}
                {trend}
              </div>
              <span className="text-[9px] text-[#2D221F]/30 font-bold uppercase tracking-widest">vs last month</span>
            </div>
          )}
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-[#F9F6F2] rounded-full blur-3xl group-hover:bg-[#B89B72]/5 transition-colors duration-500" />
    </motion.div>
  );
}

export function StatCards({ productCount, categoryCount, publicCount }: { productCount: number; categoryCount: number; publicCount: number }) {
  const stats = [
    { 
      label: "Total Masterpieces", 
      value: productCount, 
      icon: Package, 
      trend: "12%", 
      trendUp: true, 
      color: "bg-amber-50 text-amber-600" 
    },
    { 
      label: "Revenue Overview", 
      value: "Rs. 142k", 
      icon: DollarSign, 
      trend: "8.5%", 
      trendUp: true, 
      color: "bg-green-50 text-green-600" 
    },
    { 
      label: "Active Series", 
      value: categoryCount, 
      icon: ShoppingBag, 
      trend: "2 New", 
      trendUp: true, 
      color: "bg-blue-50 text-blue-600" 
    },
    { 
      label: "Public Displays", 
      value: publicCount, 
      icon: Eye, 
      trend: "4.2%", 
      trendUp: false, 
      color: "bg-purple-50 text-purple-600" 
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <StatCard key={i} {...stat} delay={i * 0.1} />
      ))}
    </div>
  );
}
