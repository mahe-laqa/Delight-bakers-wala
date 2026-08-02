"use client";

import React from "react";
import { 
  Plus, 
  Settings, 
  Eye, 
  ShoppingBag, 
  MessageSquare,
  BarChart3,
  Image as ImageIcon
} from "lucide-react";
import { motion } from "framer-motion";

export function QuickActions({ onOpenModal }: { onOpenModal: (type: "product" | "category") => void }) {
  const actions = [
    { label: "New Piece", icon: Plus, onClick: () => onOpenModal("product"), color: "bg-[#2D221F] text-white" },
    { label: "New Series", icon: ShoppingBag, onClick: () => onOpenModal("category"), color: "bg-[#B89B72] text-[#2D221F]" },
    { label: "View Store", icon: Eye, onClick: () => window.open("/products", "_blank"), color: "bg-white text-[#2D221F] border border-[#EAE2D8]" },
    { label: "Analytics", icon: BarChart3, onClick: () => {}, color: "bg-white text-[#2D221F] border border-[#EAE2D8]" },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {actions.map((action, i) => (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          key={i}
          onClick={action.onClick}
          className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-black text-[9px] uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95 shadow-sm ${action.color}`}
        >
          <action.icon size={14} />
          <span>{action.label}</span>
        </motion.button>
      ))}
    </div>
  );
}
