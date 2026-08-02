"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "premium" | "minimal" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = ({ 
  variant = "premium", 
  size = "md", 
  className, 
  children, 
  ...props 
}: ButtonProps) => {
  
  const sizes = {
    sm: "px-6 py-3 text-[8px]",
    md: "px-8 py-4 text-[10px]",
    lg: "px-10 py-5 text-[11px]",
  };

  if (variant === "premium") {
    return (
      <button
        className={cn(
          "relative inline-flex items-center justify-center font-black uppercase tracking-[0.3em] transition-all duration-700 rounded-full group overflow-hidden bg-transparent border-none",
          sizes[size],
          className
        )}
        {...props}
      >
        {/* 1. THE INFINITE ORBITING BORDER (Truly Transparent Center) */}
        <div className="absolute inset-0 z-0 p-[1px] pointer-events-none">
          {/* Spinning Gradient Layer */}
          <div className="absolute inset-[-400%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg,#B89B72_0%,#4A3728_25%,#B89B72_50%,#4A3728_75%,#B89B72_100%)] opacity-80" />
          
          {/* THE MASK: Punching a hole in the center to make it a border */}
          <div 
            className="absolute inset-0 bg-white" 
            style={{ 
              maskImage: 'radial-gradient(circle at center, transparent calc(100% - 2px), black calc(100% - 1.5px))',
              WebkitMaskImage: 'radial-gradient(circle at center, transparent calc(100% - 2px), black calc(100% - 1.5px))' 
            }}
          />
        </div>

        {/* 2. THE LIQUID FLOOD FILL (Hover Background) */}
        <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="absolute inset-0 bg-[#2D221F]" />
          <motion.div 
            initial={{ y: "100%", opacity: 0 }}
            whileHover={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-gradient-to-t from-[#B89B72]/20 to-transparent"
          />
        </div>

        {/* 3. SIGNATURE SHIMMER */}
        <motion.div 
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[30deg] z-20 pointer-events-none"
        />

        {/* 4. CONTENT (High Contrast White Text as requested) */}
        <span className="relative z-30 flex items-center text-white transition-all duration-500 group-hover:scale-105 group-hover:text-[#B89B72]">
          {children}
        </span>

        {/* 5. PREMIUM GLOW AURA */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 shadow-[0_0_40px_rgba(184,155,114,0.3)] z-0 rounded-full" />
      </button>
    );
  }

  // Fallback variants
  const baseSecondary = "relative inline-flex items-center justify-center font-black uppercase tracking-[0.2em] transition-all duration-500 rounded-full overflow-hidden border active:scale-95";
  const secondaryVariants = {
    minimal: "bg-[#F9F6F2] border-[#EAE2D8] text-[#2D221F] hover:bg-[#B89B72] hover:text-white",
    outline: "border-[#B89B72]/30 text-[#2D221F] hover:border-[#B89B72] hover:bg-[#F9F6F2]",
    ghost: "border-transparent text-[#2D221F]/60 hover:text-[#2D221F] hover:bg-[#F9F6F2]",
  };

  return (
    <button 
      className={cn(baseSecondary, secondaryVariants[variant as keyof typeof secondaryVariants] || secondaryVariants.outline, sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};
