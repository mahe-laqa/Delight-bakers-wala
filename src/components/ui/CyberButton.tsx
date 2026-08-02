"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CyberButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  glowColor?: string;
  className?: string;
  children: React.ReactNode;
}

export const CyberButton = ({
  glowColor = "#00f2ff",
  className,
  children,
  ...props
}: CyberButtonProps) => {
  return (
    <button
      className={cn(
        "group relative px-8 py-3 bg-transparent text-white font-bold uppercase tracking-widest transition-all duration-300 active:scale-95",
        className
      )}
      {...props}
    >
      {/* --- BORDER ANIMATION LAYER --- */}
      <div className="absolute inset-0 z-0 overflow-hidden rounded-md pointer-events-none">
        {/* The rotating gradient light */}
        <div 
          className="absolute inset-[-200%] animate-[spin_3s_linear_infinite]"
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, ${glowColor} 180deg, transparent 270deg)`
          }}
        />
        
        {/* The Mask - Creating the hollow effect with a thin border */}
        <div 
          className="absolute inset-[2px] bg-black rounded-[4px]" 
        />
      </div>

      {/* --- NEON GLOW EFFECTS --- */}
      {/* Static subtle glow */}
      <div 
        className="absolute inset-0 z-0 opacity-20 blur-sm rounded-md"
        style={{ border: `1px solid ${glowColor}` }}
      />
      
      {/* Hover intense glow */}
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md rounded-md"
        style={{ 
          boxShadow: `0 0 20px ${glowColor}, inset 0 0 10px ${glowColor}`,
          border: `1px solid ${glowColor}`
        }}
      />

      {/* --- CYBERPUNK ACCENTS --- */}
      {/* Small corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 opacity-50 group-hover:opacity-100 transition-opacity" style={{ borderColor: glowColor }} />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 opacity-50 group-hover:opacity-100 transition-opacity" style={{ borderColor: glowColor }} />

      {/* --- BUTTON CONTENT --- */}
      <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors duration-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
        {children}
      </span>

      {/* --- SCANLINE EFFECT ON HOVER --- */}
      <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-10 pointer-events-none overflow-hidden rounded-md">
        <div className="w-full h-[1000%] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.1)_3px,transparent_4px)] animate-[scanline_10s_linear_infinite]" />
      </div>
    </button>
  );
};
