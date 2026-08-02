"use client";

import React from "react";
import { CyberButton } from "@/components/ui/CyberButton";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-12 p-8">
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic">
          Atelier <span className="text-[#00f2ff] drop-shadow-[0_0_15px_#00f2ff]">Cyber</span>
        </h1>
        <p className="text-gray-400 font-mono text-sm tracking-widest">NEXT-GEN UI COMPONENT REVEAL</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Cyan Neon Button */}
        <div className="flex flex-col items-center gap-4">
          <CyberButton glowColor="#00f2ff">
            Initialize System
          </CyberButton>
          <span className="text-[10px] text-gray-600 font-mono uppercase tracking-[0.3em]">Protocol: Cyan</span>
        </div>

        {/* Magenta Neon Button */}
        <div className="flex flex-col items-center gap-4">
          <CyberButton glowColor="#ff00ff">
            Override Access
          </CyberButton>
          <span className="text-[10px] text-gray-600 font-mono uppercase tracking-[0.3em]">Protocol: Magenta</span>
        </div>

        {/* Amber Neon Button */}
        <div className="flex flex-col items-center gap-4">
          <CyberButton glowColor="#ffaa00">
            Secure Terminal
          </CyberButton>
          <span className="text-[10px] text-gray-600 font-mono uppercase tracking-[0.3em]">Protocol: Amber</span>
        </div>

        {/* Emerald Neon Button */}
        <div className="flex flex-col items-center gap-4">
          <CyberButton glowColor="#00ff88">
            Deploy Matrix
          </CyberButton>
          <span className="text-[10px] text-gray-600 font-mono uppercase tracking-[0.3em]">Protocol: Emerald</span>
        </div>
      </div>

      {/* Feature List */}
      <div className="mt-16 max-w-2xl w-full border border-white/10 bg-white/5 p-8 rounded-2xl backdrop-blur-xl">
        <h2 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-[#00f2ff] animate-pulse" />
          Component Specifications
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-400 font-mono">
          <li className="flex items-center gap-2">
            <span className="text-[#00f2ff]">&gt;</span> Infinite Border Orbit
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#00f2ff]">&gt;</span> Dynamic Neon Glow
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#00f2ff]">&gt;</span> Hollow Glassmorphism
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#00f2ff]">&gt;</span> Active Scanline FX
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#00f2ff]">&gt;</span> Responsive Geometry
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#00f2ff]">&gt;</span> Variable Color Ports
          </li>
        </ul>
      </div>

      <style jsx global>{`
        @keyframes scanline {
          from { transform: translateY(0); }
          to { transform: translateY(-50%); }
        }
      `}</style>
    </div>
  );
}
