"use client";

import React, { useState } from "react";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Settings, 
  Users, 
  MessageSquare, 
  BarChart3, 
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bell,
  Search,
  Star,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const MENU_GROUPS = [
  {
    title: "Management",
    items: [
      { id: "overview", label: "Dashboard", icon: LayoutDashboard },
      { id: "products", label: "Products", icon: Package },
      { id: "categories", label: "Categories", icon: ShoppingBag },
      { id: "orders", label: "Orders", icon: FileText },
    ]
  },
  {
    title: "Community",
    items: [
      { id: "customers", label: "Customers", icon: Users },
      { id: "reviews", label: "Reviews", icon: Star },
      { id: "messages", label: "Messages", icon: MessageSquare },
    ]
  },
  {
    title: "System",
    items: [
      { id: "analytics", label: "Analytics", icon: BarChart3 },
      { id: "media", label: "Media Library", icon: ImageIcon },
      { id: "settings", label: "Settings", icon: Settings },
    ]
  }
];

export function AdminSidebar({ activeTab, setActiveTab, onLogout }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="bg-[#2D221F] border-r border-white/5 flex flex-col h-screen sticky top-0 z-[150] transition-all duration-500 ease-in-out shrink-0 overflow-hidden text-white/70"
    >
      {/* Sidebar Header */}
      <div className="p-6 flex items-center justify-between shrink-0">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col"
            >
              <span className="font-heading text-xl font-bold text-white tracking-tight uppercase">BAKE <span className="text-[#B89B72] italic">DELIGHT</span></span>
              <p className="text-[8px] uppercase tracking-[0.4em] text-[#B89B72] font-black mt-1">Master Atelier</p>
            </motion.div>
          )}
        </AnimatePresence>
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-white/5 rounded-xl text-[#B89B72] transition-colors"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-grow px-4 py-4 space-y-8 overflow-y-auto custom-scrollbar no-scrollbar">
        {MENU_GROUPS.map((group, idx) => (
          <div key={idx} className="space-y-3">
            {!isCollapsed && (
              <h3 className="px-4 text-[9px] font-black uppercase tracking-[0.3em] text-white/20">{group.title}</h3>
            )}
            <div className="space-y-1">
              {group.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center px-4 py-3 rounded-2xl transition-all duration-300 relative group",
                    activeTab === item.id 
                      ? "bg-[#B89B72] text-[#2D221F] shadow-lg shadow-[#B89B72]/10" 
                      : "hover:bg-white/5 hover:text-white"
                  )}
                  title={isCollapsed ? item.label : ""}
                >
                  <item.icon size={20} className={cn(
                    "shrink-0 transition-colors",
                    activeTab === item.id ? "text-[#2D221F]" : "text-white/20 group-hover:text-[#B89B72]"
                  )} />
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="ml-3 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {activeTab === item.id && !isCollapsed && (
                    <motion.div 
                      layoutId="sidebar-active-indicator"
                      className="absolute right-4 w-1.5 h-1.5 rounded-full bg-[#2D221F]/30"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-white/5 bg-black/10 shrink-0">
        <div className={cn("flex items-center", isCollapsed ? "justify-center" : "justify-between px-2")}>
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="w-10 h-10 rounded-2xl bg-[#B89B72] flex items-center justify-center text-[#2D221F] font-black text-xs shrink-0 shadow-lg">AD</div>
            {!isCollapsed && (
              <div className="min-w-0">
                <p className="text-[11px] font-black text-white truncate uppercase tracking-wider">Atelier Admin</p>
                <div className="flex items-center text-[9px] text-green-500 font-bold mt-0.5 uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse" />
                  Active
                </div>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <button 
              onClick={onLogout}
              className="p-2 text-white/20 hover:text-red-400 transition-colors hover:bg-white/5 rounded-xl"
            >
              <LogOut size={18} />
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
