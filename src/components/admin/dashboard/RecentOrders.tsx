"use client";

import React from "react";
import { 
  ShoppingBag, 
  User, 
  Clock, 
  ChevronRight,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { motion } from "framer-motion";

const RECENT_ORDERS = [
  {
    id: "ORD-7281",
    customer: "Haroon Traders",
    date: "2 hours ago",
    amount: 4500,
    status: "pending",
    items: 3
  },
  {
    id: "ORD-7280",
    customer: "Ayesha Khan",
    date: "5 hours ago",
    amount: 12500,
    status: "confirmed",
    items: 5
  },
  {
    id: "ORD-7279",
    customer: "Zainab Malik",
    date: "Yesterday",
    amount: 3200,
    status: "delivered",
    items: 1
  }
];

export function RecentOrders() {
  return (
    <div className="bg-white rounded-[2.5rem] border border-[#EAE2D8] shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-8 border-b border-[#F9F6F2] flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#2D221F] font-heading tracking-tight">Recent <span className="text-[#B89B72] italic">Commissions</span></h3>
          <p className="text-[10px] text-[#2D221F]/40 font-bold uppercase tracking-widest mt-1">Latest customer orders</p>
        </div>
        <button className="text-[10px] font-black uppercase tracking-[0.2em] text-[#B89B72] hover:text-[#2D221F] transition-colors flex items-center group">
          View All <ChevronRight size={12} className="ml-1 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      
      <div className="flex-grow">
        <div className="divide-y divide-[#F9F6F2]">
          {RECENT_ORDERS.map((order, i) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={order.id}
              className="p-6 flex items-center justify-between hover:bg-[#FDFBF9] transition-colors group cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F9F6F2] flex items-center justify-center text-[#B89B72] shadow-sm group-hover:scale-110 transition-transform duration-500">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-bold text-[#2D221F]">{order.customer}</p>
                    <span className="text-[8px] font-black uppercase tracking-tighter text-[#2D221F]/20">{order.id}</span>
                  </div>
                  <div className="flex items-center space-x-3 mt-1 text-[10px] text-[#2D221F]/40 font-medium">
                    <span className="flex items-center"><Clock size={10} className="mr-1" /> {order.date}</span>
                    <span className="w-1 h-1 rounded-full bg-[#B89B72]/30" />
                    <span>{order.items} items</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm font-black text-[#2D221F]">{formatPrice(order.amount)}</p>
                <div className="mt-1.5">
                  <span className={`
                    text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg border
                    ${order.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                      order.status === 'confirmed' ? 'bg-blue-50 text-blue-600 border-blue-100' : 
                      'bg-green-50 text-green-600 border-green-100'}
                  `}>
                    {order.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
