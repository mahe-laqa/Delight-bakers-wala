"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Phone, Mail, MapPin, MessageCircle, Instagram, Facebook, Send, Clock, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF9] selection:bg-[#B89B72] selection:text-white overflow-x-hidden">
      <Navbar />
      
      {/* 1. PREMIUM HEADER SECTION */}
      <section className="pt-40 pb-20 px-6 relative">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-[#F9F6F2] to-transparent -z-10" />
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#B89B72] font-black uppercase text-[10px] tracking-[0.5em] block mb-4">CONNECT WITH THE ATELIER</span>
            <h1 className="text-5xl md:text-7xl font-bold text-[#2D221F] font-heading leading-tight">
              Let's Start a <span className="italic font-light text-[#B89B72]">Conversation</span>
            </h1>
            <p className="text-[#2D221F]/50 max-w-2xl mx-auto text-base sm:text-lg font-medium mt-6 leading-relaxed">
              Whether you're commissioning a custom masterpiece or have a simple inquiry, our artisans are here to assist you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* 2. CONTACT CHANNELS (LEFT COLUMN) */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-[#2D221F] font-heading uppercase tracking-tight">Direct <span className="text-[#B89B72] italic">Channels</span></h3>
                
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { 
                      icon: Phone, 
                      label: "Voice Inquiry", 
                      value: "+92 300 1234567", 
                      sub: "9 AM - 9 PM Daily",
                      color: "bg-amber-50 text-amber-600"
                    },
                    { 
                      icon: MessageCircle, 
                      label: "WhatsApp Atelier", 
                      value: "Direct Chat", 
                      sub: "Instant response during hours",
                      action: () => window.open("https://wa.me/923001234567", "_blank"),
                      color: "bg-green-50 text-green-600"
                    },
                    { 
                      icon: Mail, 
                      label: "Digital Envelope", 
                      value: "hello@bakedelight.com", 
                      sub: "Replies within 24 hours",
                      color: "bg-blue-50 text-blue-600"
                    },
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      onClick={item.action}
                      className={cn(
                        "p-6 bg-white rounded-[2rem] border border-[#EAE2D8] flex items-center space-x-6 hover:shadow-xl hover:shadow-[#B89B72]/5 transition-all duration-500 cursor-pointer group",
                        item.action ? "hover:-translate-y-1" : ""
                      )}
                    >
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110", item.color)}>
                        <item.icon size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/30 mb-1">{item.label}</p>
                        <p className="text-lg font-bold text-[#2D221F]">{item.value}</p>
                        <p className="text-[10px] text-[#2D221F]/40 font-bold mt-0.5">{item.sub}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* LOCATION & STUDIO INFO */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-[#2D221F] p-10 rounded-[3rem] text-white relative overflow-hidden group shadow-2xl shadow-[#2D221F]/20"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#B89B72]/10 rounded-full blur-3xl group-hover:bg-[#B89B72]/20 transition-colors" />
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#B89B72] rounded-2xl flex items-center justify-center text-[#2D221F]">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold font-heading uppercase tracking-tight">Atelier Studio</h4>
                      <p className="text-[#B89B72] text-[10px] font-black uppercase tracking-widest">DHA Phase 6, Karachi</p>
                    </div>
                  </div>
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
                    <div className="flex items-center space-x-3">
                      <Globe size={16} className="text-[#B89B72]" />
                      <p className="text-xs font-medium text-white/70">Online Boutique (Home-based)</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock size={16} className="text-[#B89B72]" />
                      <p className="text-xs font-medium text-white/70">Pickups: 10 AM - 8 PM</p>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <button className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-[#B89B72] hover:text-[#2D221F] transition-all">
                      <Instagram size={20} />
                    </button>
                    <button className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-[#B89B72] hover:text-[#2D221F] transition-all">
                      <Facebook size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 3. COMMISSION FORM (RIGHT COLUMN) */}
            <div className="lg:col-span-7">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-10 lg:p-14 rounded-[3.5rem] border border-[#EAE2D8] shadow-sm relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-full h-1 bg-[#B89B72]" />
                <div className="mb-10">
                  <h3 className="text-3xl font-bold text-[#2D221F] font-heading tracking-tight mb-2">Inquiry <span className="text-[#B89B72] italic">Portal</span></h3>
                  <p className="text-sm text-[#2D221F]/40 font-medium italic">Share your vision with our master artisans.</p>
                </div>

                <form className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/30 ml-6">Full Identity</label>
                      <input 
                        placeholder="Your Name" 
                        className="w-full bg-[#F9F6F2] border-none focus:ring-2 focus:ring-[#B89B72]/20 rounded-2xl px-6 py-4 outline-none transition-all font-bold text-[#2D221F] text-sm" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/30 ml-6">Digital Address</label>
                      <input 
                        type="email"
                        placeholder="email@example.com" 
                        className="w-full bg-[#F9F6F2] border-none focus:ring-2 focus:ring-[#B89B72]/20 rounded-2xl px-6 py-4 outline-none transition-all font-bold text-[#2D221F] text-sm" 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/30 ml-6">Subject of Inquiry</label>
                    <select className="w-full bg-[#F9F6F2] border-none focus:ring-2 focus:ring-[#B89B72]/20 rounded-2xl px-6 py-4 outline-none transition-all font-bold text-[#2D221F] text-sm appearance-none">
                      <option>General Inquiry</option>
                      <option>Custom Cake Commission</option>
                      <option>Corporate Partnership</option>
                      <option>Event Catering</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/30 ml-6">Your Message</label>
                    <textarea 
                      rows={5} 
                      placeholder="Describe your requirements or questions in detail..." 
                      className="w-full bg-[#F9F6F2] border-none focus:ring-2 focus:ring-[#B89B72]/20 rounded-3xl px-6 py-4 outline-none transition-all font-medium text-[#2D221F] text-sm resize-none" 
                    />
                  </div>

                  <Button 
                    variant="premium"
                    size="lg" 
                    className="w-full"
                  >
                    <Send size={16} className="mr-2" />
                    <span>Send Message</span>
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
