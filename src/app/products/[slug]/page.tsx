"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { formatPrice, cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Star, MessageCircle, Truck, Clock, ShieldCheck, ChevronRight, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/types";
import { INITIAL_PRODUCTS } from "@/data/InitialCatalog";

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Belgian Chocolate Dream",
    slug: "belgian-chocolate-dream",
    category_id: "cakes",
    price: 3500,
    discounted_price: 2900,
    short_description: "Indulge in layers of moist chocolate sponge filled with premium Belgian chocolate ganache.",
    full_description: "Our Belgian Chocolate Dream is the ultimate indulgence for chocolate lovers. We use only the finest 70% dark Belgian chocolate to create a rich, silky ganache that perfectly complements our signature moist chocolate sponge. Each layer is meticulously assembled and finished with a smooth chocolate coating and hand-piped decorations.",
    images: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2089&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1887&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582295527031-64195155949d?q=80&w=1887&auto=format&fit=crop"
    ],
    stock_status: "in_stock",
    rating: 4.9,
    review_count: 124,
    featured: true,
    is_hidden: false,
    flavors: ["Dark Chocolate", "Milk Chocolate", "Hazelnut"],
    sizes: ["2 lbs", "4 lbs", "6 lbs"],
    ingredients: "Premium Belgian Chocolate, Grass-fed Butter, Organic Flour, Free-range Eggs, Pure Vanilla Extract.",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
];

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedFlavor, setSelectedFlavor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!supabase) return;
      
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("slug", slug)
          .single();
          
        if (error) throw error;
        if (data) {
          setProduct(data);
          if (data.flavors && data.flavors.length > 0) setSelectedFlavor(data.flavors[0]);
          if (data.sizes && data.sizes.length > 0) setSelectedSize(data.sizes[0]);
        } else {
          // Fallback to local catalog if not in DB yet
          const localProd = INITIAL_PRODUCTS.find(p => p.slug === slug);
          if (localProd) {
            setProduct(localProd);
            if (localProd.flavors && localProd.flavors.length > 0) setSelectedFlavor(localProd.flavors[0]);
            if (localProd.sizes && localProd.sizes.length > 0) setSelectedSize(localProd.sizes[0]);
          }
        }
      } catch (err) {
        console.error("Error fetching product:", err);
        // Fallback to local catalog on error too
        const localProd = INITIAL_PRODUCTS.find(p => p.slug === slug);
        if (localProd) {
          setProduct(localProd);
          if (localProd.flavors && localProd.flavors.length > 0) setSelectedFlavor(localProd.flavors[0]);
          if (localProd.sizes && localProd.sizes.length > 0) setSelectedSize(localProd.sizes[0]);
        }
      }
    };

    fetchProduct();
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDFBF9]">
        <p className="text-[#2D221F] font-heading text-2xl animate-pulse">Loading Deliciousness...</p>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hello! I want to order: *${product.name}*\nFlavor: ${selectedFlavor}\nSize: ${selectedSize}\nQuantity: ${quantity}\nTotal: ${formatPrice((product.discounted_price || product.price) * quantity)}`
    );
    window.open(`https://wa.me/923001234567?text=${message}`, "_blank");
  };

  return (
    <main className="min-h-screen bg-[#FDFBF9]">
      <Navbar />
      
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Image Gallery */}
          <div className="space-y-6 lg:sticky lg:top-32">
            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-white shadow-luxury border border-[#EAE2D8]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImageIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  src={product.images[currentImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              
              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                <button 
                  onClick={() => setCurrentImageIndex(prev => (prev === 0 ? product.images.length - 1 : prev - 1))}
                  className="pointer-events-auto bg-white/40 backdrop-blur-md p-3 rounded-2xl text-[#2D221F] shadow-lg hover:bg-white transition-all active:scale-95"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={() => setCurrentImageIndex(prev => (prev === product.images.length - 1 ? 0 : prev + 1))}
                  className="pointer-events-auto bg-white/40 backdrop-blur-md p-3 rounded-2xl text-[#2D221F] shadow-lg hover:bg-white transition-all active:scale-95"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-4 px-1 custom-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={cn(
                    "relative w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden border-2 transition-all duration-500",
                    currentImageIndex === idx ? "border-[#B89B72] scale-105 shadow-md" : "border-transparent opacity-40 hover:opacity-100"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col pt-4 lg:pt-0">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-[#B89B72] font-black tracking-[0.4em] uppercase text-[9px] block">
                {product.category_id || "Signature Series"}
              </span>
              <div className="h-[1px] w-8 bg-[#B89B72]/30" />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D221F] mb-6 leading-[1.1] tracking-tighter font-heading">
              {product.name}
            </h1>
            
            <div className="flex items-center space-x-4 mb-8">
              <div className="flex text-[#B89B72] bg-[#B89B72]/5 px-3 py-1.5 rounded-full border border-[#B89B72]/10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(product.rating || 5) ? "currentColor" : "none"} className="mr-0.5" />
                ))}
              </div>
              <span className="text-[#4A403D]/50 text-[11px] font-bold uppercase tracking-widest">({product.review_count || 0} Verified Reviews)</span>
            </div>

            <div className="mb-10">
              {product.discounted_price ? (
                <div className="flex items-center space-x-4">
                  <span className="text-4xl font-bold text-[#2D221F] tracking-tight">{formatPrice(product.discounted_price)}</span>
                  <span className="text-lg text-[#4A403D]/40 line-through font-medium">{formatPrice(product.price)}</span>
                </div>
              ) : (
                <span className="text-4xl font-bold text-[#2D221F] tracking-tight">{formatPrice(product.price)}</span>
              )}
            </div>

            <p className="text-[#4A403D]/60 leading-relaxed mb-10 text-base font-medium">
              {product.full_description || product.short_description}
            </p>

            {/* Selection Options */}
            <div className="space-y-10 mb-12">
              {(product.flavors?.length ?? 0) > 0 && (
                <div>
                  <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-[0.2em] block mb-4">Master Flavor Selection</label>
                  <div className="flex flex-wrap gap-3">
                    {product.flavors?.map(flavor => (
                      <button
                        key={flavor}
                        onClick={() => setSelectedFlavor(flavor)}
                        className={cn(
                          "px-6 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 border-2",
                          selectedFlavor === flavor 
                            ? "bg-[#2D221F] text-white border-[#2D221F] shadow-lg" 
                            : "bg-white text-[#2D221F] border-[#EAE2D8] hover:border-[#B89B72]"
                        )}
                      >
                        {flavor}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {(product.sizes?.length ?? 0) > 0 && (
                <div>
                  <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-[0.2em] block mb-4">Presentation Size</label>
                  <div className="flex flex-wrap gap-3">
                    {product.sizes?.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "px-6 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 border-2",
                          selectedSize === size 
                            ? "bg-[#2D221F] text-white border-[#2D221F] shadow-lg" 
                            : "bg-white text-[#2D221F] border-[#EAE2D8] hover:border-[#B89B72]"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="text-[10px] font-black text-[#2D221F] uppercase tracking-[0.2em] block mb-4">Quantity</label>
                <div className="flex items-center space-x-6 bg-white w-fit p-1.5 rounded-2xl border border-[#EAE2D8] shadow-sm">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[#F9F6F2] text-[#2D221F] transition-all"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-sm">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[#F9F6F2] text-[#2D221F] transition-all"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <Button 
                size="lg" 
                className="flex-grow py-7 bg-[#2D221F] text-white rounded-xl text-[10px] uppercase font-black tracking-[0.2em] shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all border-none"
                onClick={() => addToCart(product, quantity, selectedFlavor, selectedSize)}
              >
                Add to Cart
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="flex-grow py-7 border-[#B89B72] text-[#B89B72] rounded-xl text-[10px] uppercase font-black tracking-[0.2em] hover:bg-[#B89B72]/5 transition-all"
                onClick={handleWhatsAppOrder}
              >
                <MessageCircle size={18} className="mr-3" />
                WhatsApp Order
              </Button>
            </div>

            {/* Nutrition, Composition & Ingredients */}
            {(product.calories || product.composition || product.ingredients) && (
              <div className="space-y-6 mb-14">
                {(product.calories || product.composition) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 p-8 bg-white/50 rounded-3xl border border-[#EAE2D8] shadow-sm">
                    {product.calories && (
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-[#B89B72] uppercase tracking-[0.2em] block">Approx. Calories</label>
                        <p className="text-2xl font-bold text-[#2D221F] tracking-tight">{product.calories} <span className="text-sm font-medium text-[#4A403D]/40 ml-1 uppercase tracking-widest italic">kcal/serving</span></p>
                      </div>
                    )}
                    {product.composition && (
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-[#B89B72] uppercase tracking-[0.2em] block">Bake Composition</label>
                        <p className="text-[11px] font-bold text-[#2D221F]/60 leading-relaxed uppercase tracking-widest">{product.composition}</p>
                      </div>
                    )}
                  </div>
                )}
                
                {product.ingredients && (
                  <div className="p-8 bg-white/30 rounded-3xl border border-[#EAE2D8] border-dashed">
                    <label className="text-[10px] font-black text-[#B89B72] uppercase tracking-[0.2em] block mb-3">Artisan Ingredients</label>
                    <p className="text-sm text-[#4A403D]/70 font-medium italic leading-relaxed">
                      {product.ingredients}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Product Meta */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-[#EAE2D8]">
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-3">
                <div className="p-3 bg-[#B89B72]/10 rounded-2xl text-[#B89B72]">
                  <Truck size={20} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]">Fresh Delivery</span>
                <p className="text-[9px] text-[#4A403D]/60 font-bold uppercase tracking-wider">Across Karachi</p>
              </div>
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-3">
                <div className="p-3 bg-[#B89B72]/10 rounded-2xl text-[#B89B72]">
                  <Clock size={20} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]">24h Advance</span>
                <p className="text-[9px] text-[#4A403D]/60 font-bold uppercase tracking-wider">Meticulous Prep</p>
              </div>
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-3">
                <div className="p-3 bg-[#B89B72]/10 rounded-2xl text-[#B89B72]">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]">Pure Origin</span>
                <p className="text-[9px] text-[#4A403D]/60 font-bold uppercase tracking-wider">Luxury Selection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
