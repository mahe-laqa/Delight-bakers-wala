"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Sarah Montgomery",
    text: "The Arctic Rose Lychee was an absolute revelation. Every bite felt like a sophisticated floral dream. Simply the best.",
    image: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: 2,
    name: "James Harrington",
    text: "Ordered a custom cake and it was beyond perfection. The gold leaf detailing was breathtaking. Truly artisan craft.",
    image: "https://i.pravatar.cc/150?u=12"
  },
  {
    id: 3,
    name: "Elena Rossi",
    text: "The minimalist design of the boutique is reflected in the purity of their flavors. A must-try for everyone.",
    image: "https://i.pravatar.cc/150?u=elena"
  }
];

export const ReviewsCarousel = () => {
  return (
    <section className="py-16 bg-white relative overflow-hidden h-auto md:h-[560px] flex items-center border-t border-soft-cream/30">
      <div className="container-wide">
        <div className="text-center mb-12 space-y-2">
          <span className="text-gold-accent font-black tracking-[0.5em] uppercase text-[9px] block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-luxury-charcoal tracking-tighter">
            The <span className="italic font-serif font-light text-gold-accent">Experience</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="group bg-soft-cream/20 p-8 rounded-[2.5rem] border border-soft-cream/50 relative hover:bg-white hover:shadow-luxury transition-all duration-700"
            >
              <div className="absolute top-6 right-8 text-gold-accent/10">
                <Quote size={40} />
              </div>

              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-sm ring-4 ring-gold-accent/5">
                   <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex space-x-1 text-gold-accent">
                   {[...Array(5)].map((_, i) => <Star key={i} size={8} fill="currentColor" />)}
                </div>

                <p className="text-sm font-light text-luxury-charcoal/80 italic font-serif leading-relaxed px-2">
                  "{review.text}"
                </p>

                <div className="space-y-1">
                  <h4 className="text-[10px] font-black text-luxury-charcoal uppercase tracking-[0.2em]">{review.name}</h4>
                  <div className="w-6 h-[1px] bg-gold-accent/30 mx-auto" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
