"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  {
    id: "signature",
    name: "Signature Cakes",
    tagline: "Luxury handcrafted cakes for unforgettable celebrations.",
    image: "/assets/signature_cakes_egg_blue.png",
    className: "lg:col-span-7 h-[450px]",
    link: "/products?category=signature"
  },
  {
    id: "pastries",
    name: "Pastries & Desserts",
    tagline: "Elegant desserts crafted with perfection.",
    image: "/assets/pastries_bright.png",
    className: "lg:col-span-5 h-[450px]",
    link: "/products?category=pastries"
  },
  {
    id: "arabian",
    name: "Arabian Sweets",
    tagline: "A royal taste of Middle Eastern sweetness.",
    image: "/assets/arabian_sweets_bright.png",
    className: "lg:col-span-12 h-[380px]",
    link: "/products?category=arabian"
  },
  {
    id: "studio",
    name: "Customized Cakes Studio",
    tagline: "Designed beautifully for your special moments.",
    image: "/assets/studio_new.png",
    className: "lg:col-span-12 h-[500px]",
    link: "/products?category=custom-studio",
    isStudio: true
  }
];

const studioChildCategories = [
  "Birthday", "Floral", "Graduation", "Doctor", "Engineer", "Astronaut", "Kids", "Wedding", "Corporate"
];

export const FeaturedCategories = () => {
  return (
    <section className="pt-32 pb-16 bg-[#FDFBF9]">
      <div className="container-wide px-6 lg:px-12">
        {/* Editorial Header - Refined */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-12 lg:mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl space-y-3"
          >
            <div className="flex items-center space-x-4">
              <span className="text-[#B89B72] font-black tracking-[0.5em] uppercase text-[9px] lg:text-[10px]">The Collection</span>
              <div className="h-[1px] w-16 bg-[#B89B72]/30" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-[#4A3728] tracking-tighter leading-none">
              Bespoke <span className="italic font-serif font-light text-[#B89B72]">Specialties</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-lg lg:pt-8"
          >
            <p className="text-[#4A3728]/60 font-light text-base lg:text-lg leading-relaxed">
              Discover artisanal mastery through our curated dessert collections, each crafted to tell a unique story of flavor.
            </p>
          </motion.div>
        </div>

        {/* Master Elite Category Grid - Floating Boutique Interaction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={cn("group relative", cat.className)}
            >
              <Link href={cat.link} className="relative block h-full overflow-hidden rounded-[3rem] bg-white shadow-luxury hover:shadow-luxury-hover transition-all duration-1000">
                {/* Cinematic Image Backdrop */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={cat.image} 
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-40 group-hover:opacity-0 transition-opacity" />
                </div>

                {/* Floating Smart Card - Centered & Strictly Contained */}
                <div className="absolute inset-x-0 bottom-8 lg:bottom-10 z-10 px-6 lg:px-12 flex justify-center pointer-events-none">
                  <motion.div 
                    className="glass-morphism w-full max-w-2xl rounded-[2.5rem] border-white/60 bg-white/40 backdrop-blur-xl group-hover:bg-white/95 transition-all duration-700 ease-in-out shadow-2xl pointer-events-auto overflow-hidden"
                    initial={{ height: "60px" }}
                    whileHover={{ height: "auto" }}
                  >
                    <div className="px-6 py-4 lg:px-8 lg:py-5 flex flex-col justify-center min-h-[60px]">
                      {/* Initial Centered Title Section */}
                      <div className="flex items-center justify-between relative">
                        <div className="flex-1 text-center">
                          <h3 className="text-lg lg:text-xl font-bold text-[#4A3728] tracking-tight transform -translate-y-0.5 group-hover:translate-y-0 transition-transform">
                            {cat.name}
                          </h3>
                        </div>
                        <div className="absolute right-0 w-7 h-7 rounded-full border border-[#4A3728]/10 flex items-center justify-center text-[#B89B72] group-hover:bg-[#B89B72] group-hover:text-white transition-all">
                          <ArrowUpRight size={12} />
                        </div>
                      </div>

                      {/* Expansion Details - Strictly Inside the Glass Card */}
                      <div className="overflow-hidden h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 space-y-5 pt-4">
                        <p className="text-[#4A3728]/70 text-sm font-light italic font-serif leading-tight max-w-md mx-auto text-center">
                          {cat.tagline}
                        </p>

                        {cat.isStudio && (
                          <div className="hidden lg:grid grid-cols-3 gap-3 pt-4 border-t border-[#4A3728]/10">
                            {studioChildCategories.map((child, i) => (
                              <div key={i} className="flex items-center justify-center space-x-1.5 text-[#4A3728]/60 hover:text-[#B89B72] transition-colors cursor-pointer">
                                <div className="w-1 h-1 rounded-full bg-[#B89B72]/40" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.1em]">{child}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-center space-x-2 text-[#B89B72] pt-1">
                          <span className="text-[9px] font-black uppercase tracking-[0.4em] border-b border-[#B89B72]/20 pb-0.5">Explore Boutique</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Subtle Branding - Floating Top Right */}
                <div className="absolute top-8 right-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm bg-white/10 text-white shadow-sm">
                    <span className="text-[8px] font-black uppercase tracking-tighter">B.D</span>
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
