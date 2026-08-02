"use client";

import React from "react";
import { 
  Star, 
  TrendingUp,
  Image as ImageIcon
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { motion } from "framer-motion";
import { Product } from "@/types";

export function TopProducts({ products }: { products: Product[] }) {
  // Sort products by "rating" or just pick featured ones
  const topProducts = products
    .filter(p => !p.is_hidden)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 4);

  return (
    <div className="bg-white rounded-[2.5rem] border border-[#EAE2D8] shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-8 border-b border-[#F9F6F2]">
        <h3 className="text-lg font-bold text-[#2D221F] font-heading tracking-tight">Best <span className="text-[#B89B72] italic">Sellers</span></h3>
        <p className="text-[10px] text-[#2D221F]/40 font-bold uppercase tracking-widest mt-1">High performing masterpieces</p>
      </div>
      
      <div className="p-6 space-y-4">
        {topProducts.map((product, i) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={product.id}
            className="flex items-center space-x-4 p-3 rounded-2xl hover:bg-[#FDFBF9] transition-all group"
          >
            <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#EAE2D8] group-hover:scale-105 transition-transform duration-500 shrink-0">
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-grow min-w-0">
              <p className="text-sm font-bold text-[#2D221F] truncate uppercase tracking-tight">{product.name}</p>
              <div className="flex items-center mt-1 space-x-3">
                <span className="text-[10px] font-black text-[#B89B72]">{formatPrice(product.price)}</span>
                <span className="w-1 h-1 rounded-full bg-[#B89B72]/20" />
                <div className="flex items-center text-[#B89B72]">
                  <Star size={10} className="fill-current mr-1" />
                  <span className="text-[10px] font-bold">{product.rating || 5.0}</span>
                </div>
              </div>
            </div>
            
            <div className="text-right shrink-0">
              <div className="flex flex-col items-end">
                <span className="text-[8px] font-black text-green-600 bg-green-50 px-2 py-1 rounded-md border border-green-100 uppercase tracking-widest">+12%</span>
                <p className="text-[9px] text-[#2D221F]/30 font-bold uppercase tracking-widest mt-1.5">34 Sold</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
