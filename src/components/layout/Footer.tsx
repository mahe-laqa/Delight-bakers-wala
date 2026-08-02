import React from "react";
import Link from "next/link";
import { Instagram, Facebook, Phone, Mail, MapPin, ArrowRight, Send } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-[#1A1614] text-white py-24 lg:py-32 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#B89B72]/5 rounded-full blur-[120px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#B89B72]/5 rounded-full blur-[100px] -ml-32 -mb-32" />

      <div className="max-w-[1440px] mx-auto px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Brand & Mission */}
          <div className="lg:col-span-5 space-y-12">
            <Link href="/" className="flex flex-col items-start group">
              <span className="font-heading text-4xl font-bold tracking-tighter leading-none italic">
                BAKE <span className="font-light text-[#B89B72]">DELIGHT</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.6em] text-[#B89B72] font-black mt-2">Artisan Atelier Hub</span>
            </Link>
            
            <p className="text-lg leading-relaxed text-white/50 max-w-md font-serif italic">
              "Crafting ephemeral moments of joy through the alchemy of fine ingredients and artistic precision."
            </p>

            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#B89B72]">Newsletter Protocol</h4>
              <div className="flex max-w-sm relative group">
                <input 
                  type="email" 
                  placeholder="Enter your email for exclusive invites" 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-[11px] font-bold outline-none focus:border-[#B89B72]/50 transition-all placeholder:text-white/20"
                />
                <button className="absolute right-2 top-2 bottom-2 aspect-square bg-[#B89B72] rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#1A1614] transition-all group-focus-within:scale-105 shadow-lg">
                  <Send size={14} />
                </button>
              </div>
              <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest">Join 5,000+ patrons for early access to seasonal drops.</p>
            </div>
          </div>

          {/* Navigation Matrix */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-8">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#B89B72]">The Archive</h4>
              <ul className="space-y-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
                <li><Link href="/products" className="hover:text-white transition-colors flex items-center group">Catalog <ArrowRight size={10} className="ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /></Link></li>
                <li><Link href="/custom-cake" className="hover:text-white transition-colors flex items-center group">Bespoke <ArrowRight size={10} className="ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /></Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors flex items-center group">Philosophy <ArrowRight size={10} className="ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /></Link></li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#B89B72]">Atelier Nodes</h4>
              <ul className="space-y-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
                <li className="flex items-start space-x-3 group">
                   <MapPin size={14} className="text-[#B89B72] shrink-0 mt-0.5" />
                   <span className="leading-relaxed group-hover:text-white transition-colors">DHA Phase 6, Karachi</span>
                </li>
                <li className="flex items-center space-x-3 group">
                   <Phone size={14} className="text-[#B89B72] shrink-0" />
                   <span className="group-hover:text-white transition-colors">+92 300 1234567</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#B89B72]">Social Stream</h4>
              <div className="flex items-center space-x-6">
                <Link href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#B89B72] hover:bg-[#B89B72] hover:text-white transition-all transform hover:-translate-y-1">
                  <Instagram size={18} />
                </Link>
                <Link href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#B89B72] hover:bg-[#B89B72] hover:text-white transition-all transform hover:-translate-y-1">
                  <Facebook size={18} />
                </Link>
              </div>
              <p className="text-[10px] text-white/20 font-medium">Follow our process in real-time.</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-12">
            <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20">
              © {new Date().getFullYear()} Bake Delight Atelier. International Luxury Standard.
            </p>
            <div className="flex items-center space-x-8">
              <Link href="/terms" className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20 hover:text-[#B89B72] transition-colors">Terms</Link>
              <Link href="/privacy" className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20 hover:text-[#B89B72] transition-colors">Privacy</Link>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-[0.4em] text-[#B89B72]">
             <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
             <span>Global Service Status: Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
