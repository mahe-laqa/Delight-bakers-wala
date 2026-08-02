"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/assets/v_mango_1.png",
  "/assets/v_berry_2.png",
  "/assets/v_citrus_3.png",
  "/assets/v_floral_4.png"
];

export const SummerCarousel = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative flex items-center justify-center py-10 md:py-20 px-10">
      {/* TWO THIN BROWN BORDERS (Static & Simple) */}
      <div className="absolute w-[320px] h-[320px] md:w-[580px] md:h-[580px] border-[0.5px] border-[#4A3728]/20 rounded-full z-0" />
      <div className="absolute w-[305px] h-[305px] md:w-[560px] md:h-[560px] border-[0.5px] border-[#4A3728]/10 rounded-full z-0" />

      {/* MAGNIFIED IMAGE FRAME */}
      <div className="relative w-[280px] h-[280px] md:w-[500px] md:h-[500px] rounded-full overflow-hidden shadow-2xl border-4 border-white bg-white z-10">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={images[index]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full h-full object-cover"
            alt="Bespoke Summer Collection"
          />
        </AnimatePresence>
        
        {/* Subtle Luxury Sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#4A3728]/5 to-transparent pointer-events-none" />
      </div>

      {/* MINIMAL PROGRESS DOTS */}
      <div className="absolute -bottom-4 md:-bottom-10 flex space-x-3 z-20">
        {images.map((_, i) => (
          <div 
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1 rounded-full cursor-pointer transition-all duration-500 ${index === i ? "w-8 bg-[#B89B72]" : "w-2 bg-[#B89B72]/20"}`}
          />
        ))}
      </div>
    </div>
  );
};
