"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { 
  Heart, 
  ChefHat, 
  ArrowRight,
  ShieldCheck,
  Zap
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-[#B89B72] selection:text-white">
      <Navbar />
      
      {/* 1. CLEAN HERO - No Box, Text on the Left */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        {/* The Original Dark Cake Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2089&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="The Bake Delight Masterpiece"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-xl space-y-6"
          >
            <span className="text-[#B89B72] font-black uppercase text-[10px] tracking-[0.5em] block mb-4 drop-shadow-lg">ARTISANAL BAKERY SINCE 2014</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white font-heading leading-tight drop-shadow-2xl">
              Crafting <br />
              <span className="italic font-light text-[#B89B72]">Excellence</span>
            </h1>
            <div className="w-16 h-1 bg-[#B89B72] rounded-full mb-8 shadow-2xl" />
            <p className="text-white/90 text-sm md:text-lg font-medium leading-relaxed italic drop-shadow-xl max-w-md">
              "We believe that every masterpiece starts with a vision and ends with a bite of pure joy."
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. THE STORY */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-[#2D221F] font-heading">Our <span className="text-[#B89B72] italic">Story</span></h2>
              <div className="w-16 h-1 bg-[#B89B72]/30 rounded-full" />
            </div>
            <div className="space-y-6 text-[#2D221F]/70 text-lg leading-relaxed font-medium">
              <p>
                Founded in 2014, Bake Delight began with a simple mission: to bring the sophistication of international pastry arts to every home celebration. What started as a home-based kitchen experiment has evolved into Karachi's premier "Atelier" for custom cakes and artisanal sweets.
              </p>
              <p>
                Every cake we create is a blend of science and art. We don't just follow recipes; we engineer flavors and design structures that make your special moments truly unforgettable.
              </p>
            </div>
            
            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-[#2D221F] font-heading">10+</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-[#B89B72]">Years Experience</p>
              </div>
              <div className="w-px h-12 bg-[#EAE2D8]" />
              <div className="text-center">
                <p className="text-3xl font-bold text-[#2D221F] font-heading">5k+</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-[#B89B72]">Masterpieces Delivered</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop" 
                alt="The Artisan at Work"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-[#B89B72] text-white p-8 rounded-[2rem] shadow-xl hidden sm:block">
              <ChefHat size={40} className="mb-4" />
              <p className="font-bold uppercase tracking-widest text-[10px]">Head Artisan</p>
              <p className="font-heading italic text-xl">Handcrafted with Love</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. OUR QUALITY PROMISE */}
      <section className="py-24 bg-[#F9F6F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-[#2D221F] font-heading">The <span className="text-[#B89B72] italic">Quality</span> Promise</h2>
            <p className="text-[#2D221F]/40 font-bold uppercase tracking-widest text-xs">Why we are the best at what we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: Heart,
                title: "Pure Ingredients",
                desc: "We use only the finest Belgian chocolate, Madagascar vanilla, and French butter. No artificial preservatives, ever."
              },
              {
                icon: ShieldCheck,
                title: "Structural Excellence",
                desc: "Our custom cakes are engineered to stay perfect from our studio to your doorstep, regardless of size."
              },
              {
                icon: Zap,
                title: "Timely Delivery",
                desc: "We understand that your celebrations are time-sensitive. We pride ourselves on 100% punctual deliveries."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-12 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 text-center space-y-6"
              >
                <div className="w-16 h-16 bg-[#FDFBF9] rounded-2xl flex items-center justify-center text-[#B89B72] mx-auto border border-[#EAE2D8]">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#2D221F] uppercase tracking-tight">{item.title}</h3>
                <p className="text-[#2D221F]/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE CRAFTSMANSHIP */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="bg-[#2D221F] rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl">
          <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center space-y-8">
            <span className="text-[#B89B72] font-black uppercase text-xs tracking-[0.4em]">OUR CRAFT</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white font-heading">Every <span className="italic font-light text-[#B89B72]">Detail</span> Matters</h2>
            <p className="text-white/60 text-lg leading-relaxed font-medium">
              From hand-sculpted sugar flowers to precise piping work, our artisans spend hours on a single piece to ensure it meets our "Master Atelier" standard.
            </p>
            <Button 
              variant="premium" 
              onClick={() => window.location.href = "/products"}
              className="w-fit"
            >
              <span>View our craft</span>
              <ArrowRight size={16} className="ml-3 group-hover:translate-x-2 transition-transform" />
            </Button>
          </div>
          <div className="lg:w-1/2 aspect-video lg:aspect-auto min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-full object-cover"
              alt="Craftsmanship"
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
