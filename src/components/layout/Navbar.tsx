"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Collections", href: "/products" },
  { name: "Custom Cakes", href: "/custom-cake" },
  { name: "About", href: "/about" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { state } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
        scrolled || pathname === "/about" ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-8"
      )}
    >
      <div className="container-wide">
        <div className="flex items-center justify-between px-6 lg:px-12">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#4A3728]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
 
          {/* Logo */}
          <Link href="/" className="flex flex-col items-center lg:items-start group">
            <span className="font-heading text-2xl lg:text-3xl font-bold tracking-tighter leading-none text-[#4A3728]">
              BAKE <span className="font-light italic text-[#B89B72]">DELIGHT</span>
            </span>
            <span className="text-[7px] uppercase tracking-[0.6em] text-[#B89B72] font-black mt-1 opacity-90">Bakery & Sweets</span>
          </Link>
 
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-[10px] font-bold uppercase tracking-[0.3em] transition-all duration-300 relative group text-[#4A3728]/70 hover:text-[#4A3728]",
                  pathname === link.href && "text-[#B89B72]"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute -bottom-1 left-0 h-[1.5px] bg-[#B89B72] transition-all duration-300 rounded-full",
                  pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                )} />
              </Link>
            ))}
          </div>
 
          {/* Actions */}
          <div className="flex items-center space-x-6 lg:space-x-8">
            <Link
              href="/admin"
              className="hidden sm:flex items-center space-x-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#4A3728]/40 hover:text-[#B89B72] transition-colors"
            >
              <ShieldCheck size={14} className="opacity-60" />
              <span className="hidden md:inline">Control</span>
            </Link>
            
            <Link href="/cart" className="relative group text-[#4A3728]">
              <ShoppingBag className="group-hover:text-[#B89B72] transition-colors duration-300" size={22} />
              {state.totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#B89B72] text-white text-[8px] font-bold h-4 w-4 flex items-center justify-center rounded-full shadow-lg">
                  {state.totalItems}
                </span>
              )}
            </Link>
            
            <Link href="/products" className="hidden lg:block">
              <Button variant="premium" size="sm" className="px-8 py-4">
                Shop Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
 
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-0 bg-white z-[200] flex flex-col p-12"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsOpen(false)} className="text-[#4A3728]"><X size={32} /></button>
            </div>
            <div className="flex flex-col space-y-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-4xl font-heading font-bold text-[#4A3728]",
                    pathname === link.href ? "text-[#B89B72]" : ""
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-10">
                <Link href="/products" onClick={() => setIsOpen(false)}>
                  <Button variant="premium" size="lg" className="w-full">Shop Selection</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
