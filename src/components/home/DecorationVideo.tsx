"use client";

import React from "react";
import { motion } from "framer-motion";

export const DecorationVideo = () => {
  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] brightness-[0.8]"
      >
        <source src="/assets/my video.mp4" type="video/mp4" />
        {/* Fallback image if video fails to load or isn't placed yet */}
        <img src="/assets/best_sellers_hero.png" className="w-full h-full object-cover" alt="Bakery Atelier" />
      </video>

      {/* Luxury Overlay Content */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#4A3728]/40 via-transparent to-[#4A3728]/40 flex items-center justify-center text-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="max-w-4xl space-y-8"
        >
          <span className="text-white font-black tracking-[0.8em] uppercase text-xs md:text-sm block">Artisan Mastery</span>
          <h2 className="text-5xl md:text-8xl font-bold text-white leading-tight tracking-tighter">
            Handcrafted <br />
            <span className="italic font-serif font-light text-white/80">With Soul.</span>
          </h2>
          <div className="w-24 h-[1px] bg-white/30 mx-auto" />
          <p className="text-xl md:text-2xl text-white/70 font-light italic font-serif">
            "Watching the birth of a masterpiece, where every stroke is a testament to precision."
          </p>
        </motion.div>
      </div>

      {/* Decorative Branding Ring */}
      <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm hidden md:flex">
        <span className="text-[10px] font-black text-white uppercase tracking-widest text-center">Atelier<br/>B.D</span>
      </div>
    </section>
  );
};
