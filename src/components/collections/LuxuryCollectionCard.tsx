"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, GalleryHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { MainCategory } from "./CollectionsData";

interface LuxuryCollectionCardProps {
  category: MainCategory;
  onClick: () => void;
  index: number;
}

export const LuxuryCollectionCard = ({ category, onClick, index }: LuxuryCollectionCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-[300px] lg:h-[400px] w-full overflow-hidden rounded-[2.5rem] bg-white cursor-pointer shadow-luxury hover:shadow-luxury-hover transition-all duration-700"
      onClick={onClick}
    >
      {/* Cinematic Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src={category.heroImage.startsWith("/") || category.heroImage.startsWith("http") ? category.heroImage : `/${category.heroImage}`}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-[3000ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors duration-700" />
      </div>

      {/* Boutique Overlay - Compact Centered Glass */}
      <div className="absolute inset-x-0 bottom-6 z-10 px-6 flex justify-center">
        <div className="glass-morphism w-full max-w-sm rounded-[2rem] border-white/60 bg-white/40 backdrop-blur-xl p-6 shadow-2xl transition-all duration-700 group-hover:bg-white/95 group-hover:translate-y-[-5px]">
          <div className="space-y-2 text-center">
            <span className="text-[#B89B72] font-black tracking-[0.3em] uppercase text-[8px] block">{category.isStudio ? "Master Studio" : "Elite Collection"}</span>
            <h3 className="text-xl lg:text-2xl font-bold text-[#4A3728] tracking-tight leading-none">
              {category.name}
            </h3>
            <p className="text-[#4A3728]/60 font-light text-[10px] leading-tight italic font-serif group-hover:text-[#4A3728]/80 transition-colors">
              {category.tagline}
            </p>
            
            <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="flex items-center justify-center space-x-2 text-[#B89B72]">
                <span className="text-[9px] font-black uppercase tracking-[0.2em]">Explore Gallery</span>
                <ArrowRight size={12} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Branding - Floating Top Right */}
      <div className="absolute top-6 right-6 z-20 opacity-40 group-hover:opacity-100 transition-opacity duration-700">
        <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm bg-white/10 text-white shadow-sm">
          <span className="text-[7px] font-black uppercase tracking-tighter">B.D</span>
        </div>
      </div>

      {/* Indicator for Studio */}
      {category.isStudio && (
        <div className="absolute top-6 left-6 z-20">
          <div className="bg-[#B89B72]/80 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.1em] shadow-lg">
            Bespoke Studio
          </div>
        </div>
      )}
    </motion.div>
  );
};
