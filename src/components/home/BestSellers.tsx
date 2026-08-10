"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "../ui/Button";
import { formatPrice } from "@/lib/utils";

const masterpieces = [
  {
    id: "st_an1",
    slug: "st_an1",
    name: "Infinity Rose Anniversary",
    description: "Heart red velvet cake with sugar roses.",
    price: 7500,
    image: "/assets/anniversary 1.jfif",
  },
  {
    id: "st_as1",
    slug: "st_as1",
    name: "Cosmic Voyager Odyssey",
    description: "Galaxy space cake with chocolate planets.",
    price: 7500,
    image: "/assets/astraunaut 1.jfif",
  },
  {
    id: "f3",
    slug: "f3",
    name: "Golden Peony Master",
    description: "Bespoke floral cake with 24k gold leaf.",
    price: 6500,
    image: "/assets/floral 3.jfif",
  },
  {
    id: "st_co1",
    slug: "st_co1",
    name: "Executive Noir Suite",
    description: "Sleek professional corporate design.",
    price: 9500,
    image: "/assets/corporate 1.jfif",
  },
  {
    id: "st_me1",
    slug: "st_me1",
    name: "Azure Marine Fantasy",
    description: "Coral & deep sea ocean luxury.",
    price: 6500,
    image: "/assets/marine 1.jfif",
  },
  {
    id: "st_va1",
    slug: "st_va1",
    name: "Tropical Island Escape",
    description: "Exotic fruit & sunlit vacation hues.",
    price: 5900,
    image: "/assets/vacation 1.jfif",
  }
];

export const BestSellers = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Luminous Glow Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gold-accent/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8">
          <div className="space-y-3">
            <div className="flex items-center space-x-4 mb-1">
              <span className="text-[#B89B72] font-black tracking-[0.6em] uppercase text-[8px]">The Boutique Selection</span>
              <div className="h-[1px] w-12 bg-[#B89B72]/20" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-[#4A3728] tracking-tighter leading-none">
              Edible <span className="italic font-serif font-light text-[#B89B72]">Masterpieces</span>
            </h2>
          </div>
          <p className="max-w-xs text-dark-gray/40 font-light text-sm italic leading-relaxed">
            "Artisan creations designed with soft hues and precision."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {masterpieces.map((cake, idx) => (
            <motion.div
              key={cake.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 1 }}
              className="group relative"
            >
              <Link href={`/products/${cake.slug}`} className="block">
                {/* TWO ULTRA-THIN BORDERS (Soft Brown) */}
                <div className="absolute inset-[-10px] border-[0.5px] border-[#4A3728]/5 rounded-[2.5rem] pointer-events-none group-hover:border-[#B89B72]/30 transition-all duration-700" />
                <div className="absolute inset-[-5px] border-[0.5px] border-[#4A3728]/10 rounded-[2.3rem] pointer-events-none group-hover:border-[#B89B72]/50 transition-all duration-700" />

                <div className="bg-white rounded-[2rem] overflow-hidden shadow-luxury group-hover:shadow-3d transition-all duration-1000 border border-soft-cream/50 relative">
                  <div className="aspect-[4/5] relative overflow-hidden bg-soft-cream/20">
                    <img 
                      src={cake.image} 
                      alt={cake.name}
                      className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                    />
                    {/* Soft Light Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    
                    {/* Hero-Style Floating Tag */}
                    <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/80 backdrop-blur-md rounded-full border border-soft-cream/30">
                      <span className="text-[7px] font-black tracking-widest text-[#B89B72] uppercase">Signature Art</span>
                    </div>

                    {/* Elegant View Details Button */}
                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                      <Button variant="premium" className="w-full py-4 shadow-2xl text-[10px]">
                        VIEW MASTERPIECE DETAILS
                      </Button>
                    </div>
                  </div>

                  <div className="p-6 space-y-2 text-center relative z-10 bg-white">
                    <div className="flex items-center justify-center space-x-1.5 text-[#B89B72]/60 mb-1">
                      {[...Array(5)].map((_, i) => <Star key={i} size={8} fill="currentColor" />)}
                    </div>
                    <h3 className="text-lg font-bold text-[#4A3728] uppercase tracking-tighter group-hover:text-[#B89B72] transition-colors duration-500">{cake.name}</h3>
                    <div className="w-6 h-[1px] bg-[#B89B72]/10 mx-auto" />
                    <p className="text-[10px] text-dark-gray/40 font-light leading-relaxed px-2 line-clamp-1">{cake.description}</p>
                    <div className="pt-2">
                      <span className="text-base font-bold text-[#4A3728] tracking-tight">{formatPrice(cake.price)}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

