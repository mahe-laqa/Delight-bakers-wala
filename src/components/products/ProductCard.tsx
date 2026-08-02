"use client";

import React from "react";
import Link from "next/link";
import { ShoppingCart, Star, MessageCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/types";
import { Button } from "../ui/Button";
import { formatPrice, cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useAdmin } from "@/context/AdminContext";
import { InlineProductEditor } from "@/components/admin/InlineProductEditor";

interface ProductCardProps {
  product: Product;
  onUpdate?: (updated: Product) => void;
  onDelete?: (id: string) => void;
}

export const ProductCard = ({ product, onUpdate, onDelete }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { isEditMode } = useAdmin();

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      {/* Inline Editor Overlay */}
      <AnimatePresence>
        {isEditMode && onUpdate && onDelete && (
          <InlineProductEditor 
            product={product} 
            onUpdate={onUpdate} 
            onDelete={onDelete} 
            onReorder={(id, dir) => {
              // Reorder logic will be handled by the parent
              if (window.confirm(`Move product ${dir}?`)) {
                // This is a bit of a hack since we don't have the parent's reorder function here directly
                // but we can dispatch a custom event or wait for the parent to handle it via onUpdate
                const event = new CustomEvent('reorderProduct', { detail: { id, dir } });
                window.dispatchEvent(event);
              }
            }}
          />
        )}
      </AnimatePresence>

      <div className="bg-transparent rounded-none overflow-hidden transition-all duration-700 h-full flex flex-col">
        {/* Image Section */}
        <Link href={`/products/${product.slug}`} className="block relative aspect-[4/5] overflow-hidden bg-[#F9F6F2] rounded-[2rem] shadow-sm group-hover:shadow-luxury transition-all duration-700">
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
          
          <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#4A3728] hover:text-white transition-all duration-300" onClick={(e) => { e.preventDefault(); /* Favorite logic */ }}>
              <Star size={18} />
            </button>
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#4A3728] hover:text-white transition-all duration-300" onClick={(e) => { e.preventDefault(); /* Contact logic */ }}>
              <MessageCircle size={18} />
            </button>
          </div>

          <div className="absolute bottom-6 left-6 right-6 translate-y-20 group-hover:translate-y-0 transition-all duration-700">
            <Button 
              variant="minimal" 
              className="w-full"
              onClick={(e) => {
                e.preventDefault();
                addToCart(product, 1);
              }}
            >
              Add to Cart
            </Button>
          </div>
        </Link>

        {/* Info Section */}
        <div className="pt-6 px-2 flex-grow flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <Link href={`/products/${product.slug}`} className="flex-grow">
              <p className="text-[#B89B72] text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                {product.category_id?.replace('-', ' ')}
              </p>
              <h3 className="text-lg font-bold text-[#4A3728] tracking-tight group-hover:text-[#B89B72] transition-colors">
                {product.name}
              </h3>
            </Link>
            <div className="text-right">
              <p className="text-lg font-bold text-[#4A3728]">
                {formatPrice(product.price)}
              </p>
            </div>
          </div>
          
          <p className="text-[#4A3728]/60 text-xs leading-relaxed line-clamp-2 mb-4">
            {product.short_description}
          </p>

          <Link 
            href={`/products/${product.slug}`}
            className="mt-auto flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-[#4A3728] hover:text-[#B89B72] transition-colors group/link"
          >
            View Product
            <ArrowRight size={14} className="ml-2 -translate-x-2 opacity-0 group-hover/link:translate-x-0 group-hover/link:opacity-100 transition-all" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
