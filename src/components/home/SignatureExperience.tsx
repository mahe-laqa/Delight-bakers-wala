"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import Link from "next/link";

export const SignatureExperience = () => {
  return (
    <section className="section-spacing bg-soft-cream/30 relative">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-luxury">
              <img 
                src="/assets/philosophy_cake.png" 
                alt="Signature Creation" 
                className="w-full h-full object-cover hover:scale-105 transition-all duration-1000"
              />
            </div>
            {/* Minimal Float Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-10 -right-10 bg-white p-10 rounded-2xl shadow-xl border border-soft-cream max-w-[320px] hidden md:block"
            >
              <span className="text-gold-accent font-bold text-[10px] tracking-widest uppercase mb-4 block">Limited Series</span>
              <p className="text-luxury-charcoal font-serif italic text-xl mb-4 leading-relaxed">
                "A pursuit of absolute perfection in flavor and form."
              </p>
              <div className="w-10 h-[1px] bg-gold-accent" />
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <span className="text-gold-accent font-bold tracking-[0.6em] uppercase text-[10px] block">The Philosophy</span>
              <h2 className="text-4xl md:text-6xl font-bold text-luxury-charcoal leading-tight">
                Minimalism <br />
                <span className="italic font-serif font-light text-dark-gray">As An Art.</span>
              </h2>
              <p className="text-xl text-dark-gray/60 leading-relaxed font-light">
                We believe that true luxury lies in simplicity. By removing the unnecessary, we allow the purity of our ingredients and the precision of our craft to shine.
              </p>
            </motion.div>

            <div className="space-y-10">
              {[
                { title: "Sustainably Sourced", desc: "Every ingredient is traced back to its organic origin." },
                { title: "Bespoke Finishing", desc: "Hand-finished details that ensure no two pieces are identical." },
                { title: "Atmospheric Baking", desc: "Temperature and humidity controlled for perfect texture." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start space-x-6 group"
                >
                  <div className="w-1 h-1 rounded-full bg-gold-accent mt-3 group-hover:scale-150 transition-transform" />
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-luxury-charcoal">{item.title}</h4>
                    <p className="text-dark-gray/50 text-sm font-light">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link href="/products">
                <Button variant="premium" size="lg" className="shadow-2xl">
                  View Signature Range
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
