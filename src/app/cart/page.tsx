"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { formatPrice, generateWhatsAppMessage, cn } from "@/lib/utils";
import { Trash2, ShoppingBag, ArrowRight, Calendar, Clock, MapPin, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useOrders } from "@/hooks/useOrders";
import { useToast, Toast } from "@/components/ui/Toast";
import { isAtLeast24HoursAhead, formatWhatsAppNumber } from "@/lib/utils";
import { useSettings } from "@/hooks/useSettings";

const checkoutSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  whatsapp: z.string().min(10, "WhatsApp number is required"),
  address: z.string().min(10, "Complete address is required"),
  deliveryDate: z.string().min(1, "Delivery date is required"),
  deliverySlot: z.string().min(1, "Delivery slot is required"),
  notes: z.string().optional(),
}).superRefine((data, ctx) => {
  if (!isAtLeast24HoursAhead(data.deliveryDate, data.deliverySlot)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Orders must be scheduled at least 24 hours in advance from now.",
      path: ["deliveryDate"],
    });
  }
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export default function CartPage() {
  const { state, removeFromCart, updateQuantity, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { toast, showToast, hideToast } = useToast();
  const { bakeryPhone } = useSettings();
  const [isCheckout, setIsCheckout] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
  });

  const onCheckout = async (data: CheckoutValues) => {
    try {
      setIsSubmitting(true);
      
      // Save to Database
      await addOrder({
        customer_name: data.name,
        phone: data.phone,
        whatsapp: data.whatsapp,
        address: data.address,
        delivery_date: data.deliveryDate,
        delivery_slot: data.deliverySlot,
        notes: data.notes,
        items: state.items,
        total_amount: state.totalPrice
      });

      const waMessage = generateWhatsAppMessage(state.items, state.totalPrice, data);
      const bakeryWhatsAppNumber = formatWhatsAppNumber(bakeryPhone || "923121234567"); 
      window.open(`https://wa.me/${bakeryWhatsAppNumber}?text=${waMessage}`, "_blank");
      setSubmitted(true);
      clearCart();
    } catch (err: any) {
      showToast(err.message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#FDFBF9]">
        <Navbar />
        <div className="pt-40 pb-20 px-6 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-12 rounded-[3rem] shadow-luxury border border-[#EAE2D8] max-w-lg"
          >
            <div className="w-20 h-20 bg-[#B89B72]/10 rounded-3xl flex items-center justify-center text-[#B89B72] mx-auto mb-8">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-3xl font-bold text-[#2D221F] mb-4 font-heading">Order Dispatched!</h2>
            <p className="text-[#4A403D]/60 mb-10 font-medium leading-relaxed">
              Your artisanal selection has been shared via WhatsApp. Our master patissier will confirm the details shortly.
            </p>
            <Button className="bg-[#2D221F] text-white px-10 py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-all" onClick={() => window.location.href = "/"}>
               Back to Shop
            </Button>
          </motion.div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FDFBF9]">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-[#B89B72] font-black tracking-[0.4em] uppercase text-[10px] block">
                {isCheckout ? "Secure Checkout" : "Shopping Cart"}
              </span>
              <div className="h-[1px] w-12 bg-[#B89B72]/30" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D221F] mb-3 tracking-tighter font-heading">
              {isCheckout ? "Checkout" : "My Cart"}
            </h1>
            <p className="text-[#4A403D]/50 font-medium uppercase tracking-[0.1em] text-[10px]">
              {isCheckout ? "Complete your order details" : `You have ${state.totalItems} items in your cart`}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Cart Items or Checkout Form */}
            <div className="lg:col-span-8">
              {!isCheckout ? (
                <div className="space-y-6">
                  {state.items.length === 0 ? (
                    <div className="bg-white rounded-[2.5rem] p-24 text-center shadow-luxury border border-[#EAE2D8]">
                      <div className="w-20 h-20 bg-[#F9F6F2] rounded-3xl flex items-center justify-center text-[#B89B72]/30 mx-auto mb-8">
                        <ShoppingBag size={40} />
                      </div>
                      <h3 className="text-2xl font-bold text-[#2D221F] mb-4 font-heading">Your cart is empty</h3>
                      <p className="text-[#4A403D]/50 mb-10 font-medium italic">Looks like you haven't added anything to your cart yet.</p>
                      <Link href="/products">
                        <Button className="bg-[#2D221F] text-white px-10 py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.2em]">Shop Now</Button>
                      </Link>
                    </div>
                  ) : (
                    state.items.map((item) => (
                      <motion.div
                        layout
                        key={`${item.id}-${item.selectedFlavor}-${item.selectedSize}`}
                        className="bg-white rounded-[2.5rem] p-6 lg:p-8 shadow-sm border border-[#EAE2D8] flex flex-col sm:flex-row items-center gap-8 group hover:shadow-luxury transition-all duration-500"
                      >
                        <div className="w-28 h-28 rounded-2xl overflow-hidden shrink-0 border border-[#F9F6F2] shadow-inner group-hover:scale-105 transition-transform duration-700">
                          <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow text-center sm:text-left">
                          <span className="text-[#B89B72] text-[8px] font-black uppercase tracking-widest mb-1 block">{item.category_id || "Signature"}</span>
                          <h3 className="text-xl font-bold text-[#2D221F] mb-2 font-heading tracking-tight">{item.name}</h3>
                          <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-[10px] text-[#4A403D]/50 font-bold uppercase tracking-wider mb-3">
                            {item.selectedFlavor && <span className="bg-[#F9F6F2] px-2 py-0.5 rounded">Flavor: {item.selectedFlavor}</span>}
                            {item.selectedSize && <span className="bg-[#F9F6F2] px-2 py-0.5 rounded">Size: {item.selectedSize}</span>}
                          </div>
                          <span className="text-[#2D221F] font-bold text-lg">{formatPrice(item.price)}</span>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="flex items-center space-x-4 bg-[#F9F6F2] rounded-xl p-1.5 border border-[#EAE2D8]">
                            <button 
                              onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1), item.selectedFlavor, item.selectedSize)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg text-[#2D221F] transition-all"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-sm font-bold text-[#2D221F]">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedFlavor, item.selectedSize)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg text-[#2D221F] transition-all"
                            >
                              +
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id, item.selectedFlavor, item.selectedSize)}
                            className="text-red-300 hover:text-red-500 p-2 transition-colors"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              ) : (
                <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-luxury border border-[#EAE2D8]">
                  <form onSubmit={handleSubmit(onCheckout)} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/40 ml-4">Full Identity (Name)</label>
                        <input {...register("name")} placeholder="Your Name" className="w-full bg-[#F9F6F2] border-none rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-[#B89B72]/30 transition-all font-bold text-[#2D221F] text-sm" />
                        {errors.name && <p className="text-red-500 text-[10px] font-bold mt-1 ml-4">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/40 ml-4">Phone Contact</label>
                        <input {...register("phone")} placeholder="03XX XXXXXXX" className="w-full bg-[#F9F6F2] border-none rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-[#B89B72]/30 transition-all font-bold text-[#2D221F] text-sm" />
                        {errors.phone && <p className="text-red-500 text-[10px] font-bold mt-1 ml-4">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/40 ml-4">WhatsApp Profile</label>
                      <input {...register("whatsapp")} placeholder="03XX XXXXXXX" className="w-full bg-[#F9F6F2] border-none rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-[#B89B72]/30 transition-all font-bold text-[#2D221F] text-sm" />
                      {errors.whatsapp && <p className="text-red-500 text-[10px] font-bold mt-1 ml-4">{errors.whatsapp.message}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/40 ml-4">Delivery Date</label>
                        <div className="relative">
                          <input 
                            type="date" 
                            {...register("deliveryDate")} 
                            min={new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                            className="w-full bg-[#F9F6F2] border-none rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-[#B89B72]/30 transition-all pl-12 font-bold text-[#2D221F] text-sm appearance-none" 
                          />
                          <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B89B72]" />
                        </div>
                        {errors.deliveryDate && <p className="text-red-500 text-[10px] font-bold mt-1 ml-4">{errors.deliveryDate.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/40 ml-4">Time Slot</label>
                        <div className="relative">
                          <select {...register("deliverySlot")} className="w-full bg-[#F9F6F2] border-none rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-[#B89B72]/30 transition-all pl-12 font-bold text-[#2D221F] text-sm appearance-none">
                            <option value="">Select Slot</option>
                            <option value="9 AM – 12 PM">9 AM – 12 PM</option>
                            <option value="12 PM – 3 PM">12 PM – 3 PM</option>
                            <option value="3 PM – 6 PM">3 PM – 6 PM</option>
                          </select>
                          <Clock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B89B72]" />
                        </div>
                        {errors.deliverySlot && <p className="text-red-500 text-[10px] font-bold mt-1 ml-4">{errors.deliverySlot.message}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/40 ml-4">Destination Address</label>
                      <div className="relative">
                        <textarea {...register("address")} rows={3} placeholder="Complete Address in Karachi" className="w-full bg-[#F9F6F2] border-none rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-[#B89B72]/30 transition-all pl-12 font-medium text-[#2D221F] text-sm resize-none" />
                        <MapPin size={18} className="absolute left-4 top-5 text-[#B89B72]" />
                      </div>
                      {errors.address && <p className="text-red-500 text-[10px] font-bold mt-1 ml-4">{errors.address.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/40 ml-4">Special Requests (Notes)</label>
                      <textarea {...register("notes")} rows={2} placeholder="Any specific requirements?" className="w-full bg-[#F9F6F2] border-none rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-[#B89B72]/30 transition-all font-medium text-[#2D221F] text-sm resize-none" />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-8">
                      <button type="button" className="flex-grow py-5 border border-[#EAE2D8] hover:bg-[#F9F6F2] rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-[#2D221F] transition-all" onClick={() => setIsCheckout(false)}>Back to Cart</button>
                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="flex-grow py-5 bg-[#2D221F] text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-black transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? "Processing..." : "Place Order"}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-[3rem] p-10 shadow-luxury border border-[#EAE2D8] lg:sticky lg:top-40">
                <h3 className="text-xl font-bold text-[#2D221F] mb-8 font-heading">Order Summary</h3>
                <div className="space-y-5 mb-10">
                  <div className="flex justify-between text-[#4A403D]/60 text-sm font-medium">
                    <span>Subtotal</span>
                    <span className="text-[#2D221F] font-bold">{formatPrice(state.totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-[#4A403D]/60 text-sm font-medium">
                    <span>Delivery</span>
                    <span className="text-[#B89B72] font-black uppercase tracking-widest text-[10px]">Free Delivery</span>
                  </div>
                  <div className="pt-6 border-t border-[#F9F6F2] flex justify-between items-end">
                    <span className="font-black uppercase tracking-widest text-[10px] text-[#2D221F]">Total Amount</span>
                    <span className="text-3xl font-bold text-[#2D221F] font-heading tracking-tight">{formatPrice(state.totalPrice)}</span>
                  </div>
                </div>

                {!isCheckout && state.items.length > 0 && (
                  <button 
                    className="w-full py-5 bg-[#2D221F] text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center group"
                    onClick={() => setIsCheckout(true)}
                  >
                    Proceed to Checkout
                    <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={16} />
                  </button>
                )}

                <div className="mt-10 p-6 bg-[#F9F6F2] rounded-[2rem] border border-[#EAE2D8]">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-[#2D221F] mb-4 flex items-center">
                    <Clock size={12} className="mr-2 text-[#B89B72]" />
                    Bakery Terms
                  </h4>
                  <ul className="space-y-3">
                    {[
                      "24-hour advance booking is mandatory.",
                      "Exclusively serving the Karachi region.",
                      "Handcrafted upon order confirmation."
                    ].map((term, i) => (
                      <li key={i} className="flex items-start text-[10px] text-[#4A403D]/60 font-medium leading-relaxed">
                        <span className="w-1 h-1 bg-[#B89B72] rounded-full mt-1.5 mr-2 shrink-0" />
                        {term}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}
      </AnimatePresence>
      <Footer />
    </main>
  );
}
