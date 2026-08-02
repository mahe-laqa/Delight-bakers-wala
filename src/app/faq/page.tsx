"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How far in advance should I place my order?",
    answer: "We require at least 24 hours notice for all standard menu items. For custom cakes, we recommend booking at least 3-5 days in advance to ensure availability and design time."
  },
  {
    question: "Do you offer delivery in Karachi?",
    answer: "Yes, we offer delivery across most areas of Karachi. Delivery charges vary based on the distance from our kitchen in DHA Phase 6. We take extreme care to ensure your treats arrive in perfect condition."
  },
  {
    question: "Can I request a custom design for my cake?",
    answer: "Absolutely! We love creating custom cakes. You can use our Custom Cake Order page to share your inspiration photos and details, and we'll work with you to create something unique."
  },
  {
    question: "What are your payment methods?",
    answer: "We currently accept bank transfers and Cash on Delivery (COD) for orders within certain limits. For high-value custom cakes, a 50% advance deposit is required via bank transfer."
  },
  {
    question: "Do you have eggless or gluten-free options?",
    answer: "Yes, we can prepare many of our items as eggless. For gluten-free options, please contact us directly on WhatsApp as we take special care to avoid cross-contamination, though we do work in a kitchen that handles flour."
  },
  {
    question: "How should I store my cake?",
    answer: "Our cakes are best kept refrigerated. However, we recommend taking them out 30-60 minutes before serving to enjoy the best texture and flavor, especially for our chocolate and butter-based cakes."
  }
];

const FAQItem = ({ faq, isOpen, toggle }: any) => (
  <div className="border-b border-soft-cream last:border-0">
    <button 
      onClick={toggle}
      className="w-full py-8 flex items-center justify-between text-left focus:outline-none group"
    >
      <h3 className={cn(
        "text-lg md:text-xl font-bold transition-colors",
        isOpen ? "text-gold-accent" : "text-luxury-brown group-hover:text-gold-accent"
      )}>
        {faq.question}
      </h3>
      {isOpen ? <ChevronUp className="text-gold-accent" /> : <ChevronDown className="text-luxury-brown group-hover:text-gold-accent" />}
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden"
        >
          <p className="pb-8 text-muted-text leading-relaxed">
            {faq.answer}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold-accent font-medium tracking-[0.3em] uppercase text-xs mb-4 block">Help Center</span>
            <h1 className="text-4xl md:text-6xl font-bold text-luxury-brown mb-6">Frequently Asked <span className="italic font-serif">Questions</span></h1>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-luxury border border-soft-cream/30">
            {faqs.map((faq, index) => (
              <FAQItem 
                key={index} 
                faq={faq} 
                isOpen={openIndex === index} 
                toggle={() => setOpenIndex(openIndex === index ? null : index)} 
              />
            ))}
          </div>

          <div className="mt-16 text-center bg-primary-bg p-12 rounded-[3rem]">
            <h3 className="text-2xl font-bold text-luxury-brown mb-4">Still have questions?</h3>
            <p className="text-muted-text mb-8">If you couldn't find the answer you were looking for, please don't hesitate to reach out to us on WhatsApp.</p>
            <button 
              onClick={() => window.open("https://wa.me/923001234567", "_blank")}
              className="bg-green-600 text-white px-8 py-4 rounded-full font-bold flex items-center mx-auto hover:bg-green-700 transition-all shadow-lg"
            >
              Chat on WhatsApp
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
