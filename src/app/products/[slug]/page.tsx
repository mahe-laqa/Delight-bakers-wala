"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { formatPrice, cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Star, MessageCircle, Truck, Clock, ShieldCheck, ChevronRight, ChevronLeft, Sparkles, Flame, ChefHat, Heart, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/types";
import { INITIAL_PRODUCTS } from "@/data/InitialCatalog";
import { ProductCard } from "@/components/products/ProductCard";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedFlavor, setSelectedFlavor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      let foundProduct: Product | null = null;

      // 1. Try local storage first (for live edits)
      try {
        const savedProductsStr = localStorage.getItem("atelier_products");
        if (savedProductsStr) {
          const savedProducts: Product[] = JSON.parse(savedProductsStr);
          foundProduct = savedProducts.find(p => p.slug === slug || p.id === slug) || null;
        }
      } catch (e) {
        console.error("Error reading localStorage:", e);
      }

      // 2. Try Supabase if available
      if (!foundProduct && supabase) {
        try {
          const { data } = await supabase
            .from("products")
            .select("*")
            .or(`slug.eq.${slug},id.eq.${slug}`)
            .maybeSingle();
            
          if (data) {
            foundProduct = data;
          }
        } catch (err) {
          console.error("Error fetching product from Supabase:", err);
        }
      }

      // 3. Fallback to INITIAL_PRODUCTS catalog
      if (!foundProduct) {
        foundProduct = INITIAL_PRODUCTS.find(p => p.slug === slug || p.id === slug) || null;
      }

      if (foundProduct) {
        // Merge with initial catalog to ensure making_process, calories, ingredients, etc. are guaranteed
        const catalogItem = INITIAL_PRODUCTS.find(p => p.slug === slug || p.id === slug || p.id === foundProduct?.id);
        const mergedProduct: Product = {
          ...catalogItem,
          ...foundProduct,
          making_process: foundProduct.making_process || catalogItem?.making_process || "Handcrafted by our master pastry chefs using traditional stone-hearth baking techniques, slow-chilled to lock in rich aromas and velvety texture.",
          calories: foundProduct.calories || catalogItem?.calories || "380",
          composition: foundProduct.composition || catalogItem?.composition || "Artisan Butter Crust, Signature Custard Layer, Fresh Topping",
          ingredients: foundProduct.ingredients || catalogItem?.ingredients || "Organic Flour, Grass-fed Creamery Butter, Pure Milk, Cane Sugar, Natural Vanilla Bean, Free-range Eggs.",
          flavors: (foundProduct.flavors?.length ?? 0) > 0 ? foundProduct.flavors : (catalogItem?.flavors || ["Signature Classic", "Gourmet Cream"]),
          sizes: (foundProduct.sizes?.length ?? 0) > 0 ? foundProduct.sizes : (catalogItem?.sizes || ["Standard Portion", "Family Size"])
        };

        setProduct(mergedProduct);
        if (mergedProduct.flavors && mergedProduct.flavors.length > 0) setSelectedFlavor(mergedProduct.flavors[0]);
        if (mergedProduct.sizes && mergedProduct.sizes.length > 0) setSelectedSize(mergedProduct.sizes[0]);

        // Find related products in same category
        const related = INITIAL_PRODUCTS
          .filter(p => p.category_id === mergedProduct.category_id && p.id !== mergedProduct.id)
          .slice(0, 4);
        setRelatedProducts(related);
      }
    };

    fetchProduct();
    setCurrentImageIndex(0);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFBF9] space-y-4">
        <Sparkles className="w-10 h-10 text-[#B89B72] animate-spin" />
        <p className="text-[#4A3728] font-serif text-2xl animate-pulse">Unveiling Masterpiece Details...</p>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hello Delight Bakers! I would like to order: *${product.name}*\n` +
      `Flavor: ${selectedFlavor || "Default"}\n` +
      `Size: ${selectedSize || "Standard"}\n` +
      `Quantity: ${quantity}\n` +
      `Total Price: ${formatPrice((product.discounted_price || product.price) * quantity)}`
    );
    window.open(`https://wa.me/923001234567?text=${message}`, "_blank");
  };

  return (
    <main className="min-h-screen bg-[#FDFBF9]">
      <Navbar />
      
      <section className="pt-36 pb-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.25em] text-[#4A3728]/50 mb-10">
            <Link href="/" className="hover:text-[#B89B72] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#B89B72] transition-colors">Collections</Link>
            <span>/</span>
            <span className="text-[#B89B72]">{product.category_id?.replace('-', ' ')}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Image Gallery */}
            <div className="space-y-6 lg:sticky lg:top-36">
              <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-white shadow-luxury border border-[#EAE2D8]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    src={product.images[currentImageIndex] || product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                
                {product.images.length > 1 && (
                  <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                    <button 
                      onClick={() => setCurrentImageIndex(prev => (prev === 0 ? product.images.length - 1 : prev - 1))}
                      className="pointer-events-auto bg-white/60 backdrop-blur-md p-3 rounded-2xl text-[#4A3728] shadow-lg hover:bg-white transition-all active:scale-95"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button 
                      onClick={() => setCurrentImageIndex(prev => (prev === product.images.length - 1 ? 0 : prev + 1))}
                      className="pointer-events-auto bg-white/60 backdrop-blur-md p-3 rounded-2xl text-[#4A3728] shadow-lg hover:bg-white transition-all active:scale-95"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                )}

                <div className="absolute top-6 left-6 bg-[#4A3728]/80 backdrop-blur-md text-[#B89B72] px-4 py-1.5 rounded-full border border-[#B89B72]/30 flex items-center space-x-2">
                  <Sparkles size={12} />
                  <span className="text-[9px] font-black uppercase tracking-widest">Bespoke Artisan Craft</span>
                </div>
              </div>
              
              {product.images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-4 px-1 custom-scrollbar">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={cn(
                        "relative w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden border-2 transition-all duration-500",
                        currentImageIndex === idx ? "border-[#B89B72] scale-105 shadow-md" : "border-transparent opacity-50 hover:opacity-100"
                      )}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details Section */}
            <div className="flex flex-col pt-2 lg:pt-0">
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-[#B89B72] font-black tracking-[0.4em] uppercase text-[10px] block">
                  {product.category_id?.replace('-', ' ') || "Signature Collection"}
                </span>
                <div className="h-[1px] w-12 bg-[#B89B72]/30" />
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#4A3728] mb-6 leading-[1.1] tracking-tighter">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-8">
                <div className="flex text-[#B89B72] bg-[#B89B72]/10 px-3.5 py-1.5 rounded-full border border-[#B89B72]/20">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(product.rating || 5) ? "currentColor" : "none"} className="mr-0.5" />
                  ))}
                </div>
                <span className="text-[#4A3728]/60 text-[11px] font-bold uppercase tracking-widest">({product.review_count || 48} Gourmet Reviews)</span>
              </div>

              {/* Pricing Display */}
              <div className="mb-8 p-6 bg-white rounded-3xl border border-[#EAE2D8] shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#B89B72] block mb-1">Pricing</span>
                  {product.discounted_price ? (
                    <div className="flex items-center space-x-4">
                      <span className="text-4xl font-bold text-[#4A3728] tracking-tight">{formatPrice(product.discounted_price)}</span>
                      <span className="text-lg text-[#4A3728]/40 line-through font-medium">{formatPrice(product.price)}</span>
                    </div>
                  ) : (
                    <span className="text-4xl font-bold text-[#4A3728] tracking-tight">{formatPrice(product.price)}</span>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-wider border border-emerald-200">
                    Fresh In Stock
                  </span>
                </div>
              </div>

              {/* Short & Full Description */}
              <div className="space-y-4 mb-10">
                <p className="text-[#4A3728]/80 text-lg font-medium leading-relaxed">
                  {product.short_description}
                </p>
                {product.full_description && (
                  <p className="text-[#4A3728]/60 text-sm font-normal leading-relaxed">
                    {product.full_description}
                  </p>
                )}
              </div>

              {/* Artisanal Making Process / Craftsmanship Section - ALWAYS RENDERED */}
              <div className="mb-10 p-8 bg-gradient-to-br from-[#F5EFE6] to-[#FDFBF9] rounded-3xl border border-[#B89B72]/20 shadow-sm relative overflow-hidden">
                <div className="absolute top-4 right-4 text-[#B89B72]/20 pointer-events-none">
                  <ChefHat size={48} />
                </div>
                <div className="flex items-center space-x-3 mb-3">
                  <ChefHat size={18} className="text-[#B89B72]" />
                  <label className="text-[10px] font-black text-[#B89B72] uppercase tracking-[0.25em]">Artisan Making & Baking Craft</label>
                </div>
                <p className="text-sm text-[#4A3728] font-medium leading-relaxed italic">
                  "{product.making_process}"
                </p>
              </div>

              {/* Customization Options */}
              <div className="space-y-8 mb-10">
                {(product.flavors?.length ?? 0) > 0 && (
                  <div>
                    <label className="text-[10px] font-black text-[#4A3728] uppercase tracking-[0.2em] block mb-3">Select Flavor Profile</label>
                    <div className="flex flex-wrap gap-3">
                      {product.flavors?.map(flavor => (
                        <button
                          key={flavor}
                          onClick={() => setSelectedFlavor(flavor)}
                          className={cn(
                            "px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 border-2",
                            selectedFlavor === flavor 
                              ? "bg-[#4A3728] text-white border-[#4A3728] shadow-md" 
                              : "bg-white text-[#4A3728] border-[#EAE2D8] hover:border-[#B89B72]"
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
                    <label className="text-[10px] font-black text-[#4A3728] uppercase tracking-[0.2em] block mb-3">Select Presentation Weight / Portion</label>
                    <div className="flex flex-wrap gap-3">
                      {product.sizes?.map(size => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={cn(
                            "px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 border-2",
                            selectedSize === size 
                              ? "bg-[#4A3728] text-white border-[#4A3728] shadow-md" 
                              : "bg-white text-[#4A3728] border-[#EAE2D8] hover:border-[#B89B72]"
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div>
                  <label className="text-[10px] font-black text-[#4A3728] uppercase tracking-[0.2em] block mb-3">Quantity</label>
                  <div className="flex items-center space-x-6 bg-white w-fit p-1.5 rounded-2xl border border-[#EAE2D8] shadow-sm">
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[#F9F6F2] text-[#4A3728] font-bold text-lg transition-all"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold text-base">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => q + 1)}
                      className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[#F9F6F2] text-[#4A3728] font-bold text-lg transition-all"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Order Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button 
                  size="lg" 
                  className="flex-grow py-7 bg-[#4A3728] text-white rounded-2xl text-[11px] uppercase font-black tracking-[0.2em] shadow-xl hover:bg-[#38291e] transition-all border-none"
                  onClick={() => addToCart(product, quantity, selectedFlavor, selectedSize)}
                >
                  Add to Cart
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="flex-grow py-7 border-2 border-[#B89B72] text-[#B89B72] rounded-2xl text-[11px] uppercase font-black tracking-[0.2em] hover:bg-[#B89B72]/10 transition-all"
                  onClick={handleWhatsAppOrder}
                >
                  <MessageCircle size={18} className="mr-3 text-[#25D366]" />
                  Order on WhatsApp
                </Button>
              </div>

              {/* Nutrition, Composition & Ingredients Cards - ALWAYS RENDERED */}
              <div className="space-y-6 mb-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-6 bg-white rounded-3xl border border-[#EAE2D8] shadow-sm flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                      <Flame size={24} />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-[#B89B72] uppercase tracking-[0.2em] block">Calorie Estimate</span>
                      <p className="text-xl font-bold text-[#4A3728]">{product.calories} <span className="text-xs font-normal text-[#4A3728]/50">kcal/serving</span></p>
                    </div>
                  </div>

                  <div className="p-6 bg-white rounded-3xl border border-[#EAE2D8] shadow-sm flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#B89B72] flex items-center justify-center flex-shrink-0">
                      <Sparkles size={24} />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-[#B89B72] uppercase tracking-[0.2em] block">Layer Composition</span>
                      <p className="text-xs font-bold text-[#4A3728] line-clamp-2">{product.composition}</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 bg-white rounded-3xl border border-[#EAE2D8] shadow-sm space-y-2">
                  <span className="text-[9px] font-black text-[#B89B72] uppercase tracking-[0.2em] block">Artisan Ingredients</span>
                  <p className="text-xs text-[#4A3728]/80 font-medium leading-relaxed italic">
                    {product.ingredients}
                  </p>
                </div>
              </div>

              {/* Guarantees Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-[#EAE2D8]">
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-2">
                  <div className="p-3 bg-[#B89B72]/10 rounded-2xl text-[#B89B72]">
                    <Truck size={20} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]">Chilled Express Delivery</span>
                  <p className="text-[9px] text-[#4A3728]/60 font-medium">Temperature controlled delivery across Karachi</p>
                </div>
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-2">
                  <div className="p-3 bg-[#B89B72]/10 rounded-2xl text-[#B89B72]">
                    <Clock size={20} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]">Baked Fresh Daily</span>
                  <p className="text-[9px] text-[#4A3728]/60 font-medium">Prepared on the morning of delivery</p>
                </div>
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-2">
                  <div className="p-3 bg-[#B89B72]/10 rounded-2xl text-[#B89B72]">
                    <ShieldCheck size={20} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#4A3728]">100% Pure Butter & Cocoa</span>
                  <p className="text-[9px] text-[#4A3728]/60 font-medium">No artificial preservatives or substitutes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Masterpieces Carousel / Grid */}
          {relatedProducts.length > 0 && (
            <div className="mt-32 pt-16 border-t border-[#EAE2D8]">
              <div className="flex items-center space-x-4 mb-3">
                <span className="text-[#B89B72] font-black tracking-[0.4em] uppercase text-[9px]">The Collection</span>
                <div className="h-[1px] w-12 bg-[#B89B72]/30" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#4A3728] tracking-tighter mb-12">
                You May Also <span className="italic font-serif font-light text-[#B89B72]">Admire</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map(rel => (
                  <ProductCard key={rel.id} product={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

