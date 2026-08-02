"use client";

import React from "react";
import { motion } from "framer-motion";

const MOMENTS = [
  { id: 1, image: "/assets/pastery 1.png", size: "col-span-1 row-span-1" },
  { id: 2, image: "/assets/gallery_main.png", size: "col-span-2 row-span-2" },
  { id: 3, image: "/assets/signature_cakes_bright.png", size: "col-span-1 row-span-1" },
  { id: 4, image: "/assets/hero_floral.png", size: "col-span-1 row-span-1" },
  { id: 5, image: "/assets/signature_cakes_blue.png", size: "col-span-1 row-span-1" },
];

export const MomentsGallery = () => {
  return (
    <section className="py-16 bg-[#FDFBF9] relative overflow-hidden">
      {/* Decorative Branding */}
      <div className="absolute top-10 -left-10 text-[10rem] font-black text-[#4A3728]/2 select-none pointer-events-none uppercase">Atelier</div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 space-y-4">
          <div className="flex items-center justify-center space-x-4">
            <div className="h-[1px] w-12 bg-[#B89B72]/30" />
            <span className="text-[#B89B72] font-black tracking-[0.5em] uppercase text-[9px]">The Gallery</span>
            <div className="h-[1px] w-12 bg-[#B89B72]/30" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-[#2D221F] tracking-tighter leading-none">
            Capture <span className="italic font-serif font-light text-[#B89B72]">Perfection</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 auto-rows-[200px]">
          {MOMENTS.map((moment, idx) => (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: idx * 0.1 }}
              className={`relative overflow-hidden rounded-[2.5rem] group shadow-luxury hover:shadow-3d transition-all duration-700 ${moment.size}`}
            >
              <img
                src={moment.image}
                alt="Bakery Moment"
                className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A3728]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Subtle Corner Branding */}
              <div className="absolute top-5 right-5 w-7 h-7 rounded-full border border-white/40 flex items-center justify-center text-white text-[6px] font-black opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                B.D
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
