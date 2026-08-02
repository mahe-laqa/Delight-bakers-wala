"use client";

import React from "react";
import { 
  TrendingUp,
  ChevronDown
} from "lucide-react";
import { motion } from "framer-motion";

export function RevenueChart() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const data = [45, 62, 58, 75, 92, 84, 100]; // Dummy data points

  return (
    <div className="bg-white rounded-[2.5rem] border border-[#EAE2D8] shadow-sm p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-bold text-[#2D221F] font-heading tracking-tight">Revenue <span className="text-[#B89B72] italic">Growth</span></h3>
          <p className="text-[10px] text-[#2D221F]/40 font-bold uppercase tracking-widest mt-1">Weekly sales performance</p>
        </div>
        <div className="flex items-center space-x-2 bg-[#F9F6F2] px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-[#2D221F]/60 cursor-pointer hover:bg-[#EAE2D8] transition-colors">
          <span>This Week</span>
          <ChevronDown size={12} />
        </div>
      </div>

      <div className="flex-grow flex items-end justify-between gap-3 min-h-[200px] mb-6">
        {data.map((val, i) => (
          <div key={i} className="flex-1 flex flex-col items-center group">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${val}%` }}
              transition={{ delay: i * 0.1, duration: 1, ease: "easeOut" }}
              className="w-full max-w-[40px] bg-gradient-to-t from-[#2D221F] to-[#B89B72] rounded-t-xl group-hover:opacity-80 transition-opacity relative"
            >
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#2D221F] text-white text-[8px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                Rs.{val * 100}
              </div>
            </motion.div>
            <span className="mt-4 text-[9px] font-black text-[#2D221F]/30 uppercase tracking-widest">{days[i]}</span>
          </div>
        ))}
      </div>

      <div className="pt-6 border-t border-[#F9F6F2] flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <TrendingUp size={16} className="text-green-500" />
          <p className="text-[10px] font-bold text-[#2D221F]"><span className="text-green-500">+24.5%</span> growth from last week</p>
        </div>
      </div>
    </div>
  );
}
