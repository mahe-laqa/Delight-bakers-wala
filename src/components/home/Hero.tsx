"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const slides = [
  { 
    id: 1, 
    image: "/assets/my resize final.png",
    title: "Artisan",
    subtitle: "Couture",
    description: "Crafting beautiful cakes where every creation is a narrative of perfection.",
  },
  { 
    id: 2, 
    image: "/assets/cccc.png",
    title: "Amber",
    subtitle: "Essence",
    description: "Experience the pinnacle of artisanal baking from organic, premium flavors.",
  },
  { 
    id: 3, 
    image: "/assets/green.png",
    title: "Crystal",
    subtitle: "Fusion",
    description: "Minimalist design meets absolute flavor in our signature collections.",
  }
];

export const Hero = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative min-h-[100vh] w-full overflow-hidden bg-[#FDFBF9]">
      {/* Cinematic Slider Backdrop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slides[current].image}
            alt="Bake Delight Cake"
            className="h-full w-full object-cover object-center contrast-[102%] brightness-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FDFBF9]/40 via-transparent to-transparent z-10" />
        </motion.div>
      </AnimatePresence>

      {/* Luxury Content Overlay */}
      <div className="container-wide h-full relative z-20 pt-24 lg:pt-32">
        <div className="flex h-full items-start pt-4 lg:pt-8">
          <div className="w-full lg:w-1/2 px-6 lg:px-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${current}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-3xl space-y-4 lg:space-y-6"
              >
                <div className="flex items-center space-x-6 mb-2">
                  <span className="text-[#B89B72] font-black uppercase tracking-[0.5em] text-[9px] lg:text-[11px]">Bake Delight</span>
                  <div className="h-[1px] w-12 lg:w-16 bg-[#B89B72]/30" />
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-[6.5rem] font-bold tracking-tighter leading-none text-[#4A3728]">
                  {slides[current].title} <br />
                  <span className="italic font-serif font-light text-[#B89B72] opacity-90">{slides[current].subtitle}</span>
                </h1>

                <p className="text-base lg:text-xl text-[#4A3728]/70 leading-relaxed font-light max-w-md">
                  {slides[current].description}
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-6 lg:gap-8 pt-4">
                  <Link href="/products">
                    <Button variant="premium" size="lg" className="shadow-2xl">
                      <span>Shop Now</span>
                      <ArrowRight size={18} className="ml-3" />
                    </Button>
                  </Link>

                  <Link href="/custom-cake">
                    <Button variant="ghost" className="tracking-[0.4em] text-[10px]">
                      <span>Custom Cakes</span>
                      <ArrowRight size={18} className="ml-3 rotate-[-45deg] group-hover:rotate-0 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-12 right-12 z-40 flex items-center space-x-4">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={cn(
              "h-[2px] transition-all duration-700 rounded-full",
              current === idx ? "w-12 lg:w-16 bg-[#B89B72]" : "w-4 lg:w-6 bg-[#4A3728]/10 hover:bg-[#4A3728]/20"
            )}
          />
        ))}
      </div>

      {/* Discovery Indicator */}
      <div className="hidden lg:flex absolute bottom-0 left-12 h-40 flex-col items-center space-y-6 z-30">
        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#4A3728]/10 [writing-mode:vertical-rl] rotate-180">Discovery</span>
        <div className="w-[1px] h-full bg-gradient-to-b from-[#B89B72]/30 to-transparent" />
      </div>
    </section>
  );
};
