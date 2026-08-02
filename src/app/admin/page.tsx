"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  Package, 
  Grid3X3, 
  LogOut,
  Command,
  Truck,
  LineChart,
  Settings,
  CreditCard,
  ShoppingBag
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductsModule } from "@/components/admin/modules/ProductsModule";
import { CategoriesModule } from "@/components/admin/modules/CategoriesModule";
import { OrdersModule } from "@/components/admin/modules/OrdersModule";
import { OverviewModule } from "@/components/admin/modules/OverviewModule";
import { ExpenseModule } from "@/components/admin/modules/ExpenseModule";
import { SupplierModule } from "@/components/admin/modules/SupplierModule";
import { AnalyticsModule } from "@/components/admin/modules/AnalyticsModule";
import { SettingsModule } from "@/components/admin/modules/SettingsModule";

type AdminSection = "overview" | "products" | "categories" | "orders" | "expenses" | "suppliers" | "analytics" | "settings";

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState<AdminSection>("overview");

  const navGroups = [
    {
      title: "Store Management",
      items: [
        { id: "overview", label: "Dashboard", icon: LayoutDashboard },
        { id: "orders", label: "Customer Orders", icon: ShoppingBag },
        { id: "products", label: "Products", icon: Package },
        { id: "categories", label: "Categories", icon: Grid3X3 },
      ]
    },
    {
      title: "Bakery Operations",
      items: [
        { id: "expenses", label: "Expenses", icon: CreditCard },
        { id: "suppliers", label: "Suppliers", icon: Truck },
      ]
    },
    {
      title: "Insights & Setup",
      items: [
        { id: "analytics", label: "Analytics", icon: LineChart },
        { id: "settings", label: "Bakery Settings", icon: Settings },
      ]
    }
  ];

  return (
    <div className="flex h-screen bg-[#FDFBF9] overflow-hidden text-[#2D221F]">
      {/* SIDEBAR */}
      <div className="w-64 bg-[#1A1614] text-white flex flex-col shadow-2xl relative z-50">
        <div className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#B89B72] rounded-xl flex items-center justify-center text-white shadow-lg">
              <Command size={20} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tighter uppercase italic leading-tight">Bake Delight</h1>
              <p className="text-[8px] font-black tracking-[0.2em] uppercase text-[#B89B72]">Admin Panel</p>
            </div>
          </div>
        </div>

        <div className="flex-grow px-3 overflow-y-auto scrollbar-hide pb-24">
          <div className="space-y-6">
            {navGroups.map((group, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="text-[8px] font-black uppercase tracking-[0.4em] text-white/40 px-4">
                  {group.title}
                </h4>
                <div className="space-y-0.5">
                  {group.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id as AdminSection)}
                      className={cn(
                        "w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl transition-all duration-300 group",
                        activeSection === item.id 
                          ? "bg-[#B89B72] text-white shadow-lg" 
                          : "text-white/60 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <item.icon size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-[#1A1614] border-t border-white/5">
          <button 
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all border border-red-500/20"
            onClick={() => window.location.href = '/'}
          >
            <LogOut size={14} />
            <span className="text-[9px] font-black uppercase tracking-widest">Secure Exit</span>
          </button>
        </div>
      </div>

      {/* MAIN VIEWPORT */}
      <div className="flex-grow flex flex-col h-screen overflow-hidden">
        <header className="bg-[#FDFBF9] border-b border-[#EAE2D8] px-8 py-5 flex items-center justify-between shrink-0">
           <div>
              <h2 className="text-xl font-bold font-heading uppercase tracking-tight">
                {activeSection.replace('-', ' ')}
              </h2>
              <p className="text-[8px] text-[#B89B72] font-black uppercase tracking-[0.3em]">Operational Control</p>
           </div>
           <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-1.5 bg-white rounded-full border border-[#EAE2D8] shadow-sm">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[8px] font-black uppercase tracking-widest">System Active</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#1A1614] flex items-center justify-center text-[#B89B72] border border-[#B89B72]/20 shadow-lg font-bold text-xs uppercase">BD</div>
           </div>
        </header>

        <main className="flex-grow p-8 overflow-y-auto scrollbar-hide bg-[#FDFBF9]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-full"
            >
              {activeSection === "overview" && <OverviewModule onNavigate={setActiveSection} />}
              {activeSection === "products" && <ProductsModule />}
              {activeSection === "categories" && <CategoriesModule />}
              {activeSection === "orders" && <OrdersModule />}
              {activeSection === "expenses" && <ExpenseModule />}
              {activeSection === "suppliers" && <SupplierModule />}
              {activeSection === "analytics" && <AnalyticsModule />}
              {activeSection === "settings" && <SettingsModule />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
