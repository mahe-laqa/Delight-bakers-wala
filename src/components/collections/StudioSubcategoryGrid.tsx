"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SubCategory } from "./CollectionsData";

interface StudioSubcategoryGridProps {
  subcategories: SubCategory[];
  onSelect: (sub: SubCategory) => void;
}

export const StudioSubcategoryGrid = ({ subcategories, onSelect }: StudioSubcategoryGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {subcategories.map((sub, idx) => (
        <motion.div
          key={sub.id}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: idx * 0.05 }}
          className="group relative h-[250px] rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
          onClick={() => onSelect(sub)}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={sub.images[0].startsWith("/") || sub.images[0].startsWith("http") ? sub.images[0] : `/${sub.images[0]}`}
              alt={sub.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-colors" />
          </div>

          {/* Minimal Label */}
          <div className="absolute inset-x-0 bottom-0 p-6 z-10">
            <div className="glass-morphism rounded-2xl bg-white/60 backdrop-blur-md p-4 group-hover:bg-white/90 transition-all text-center">
              <h4 className="text-xs font-bold text-[#4A3728] uppercase tracking-[0.2em]">
                {sub.name}
              </h4>
              <p className="text-[10px] text-[#4A3728]/60 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Explore Theme
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
