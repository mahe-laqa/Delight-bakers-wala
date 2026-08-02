"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { 
  Calendar, 
  Clock, 
  Image as ImageIcon, 
  CheckCircle2, 
  ChevronRight, 
  ChefHat, 
  Sparkles, 
  MapPin, 
  Phone, 
  MessageSquare,
  Cake,
  Heart,
  Users
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, generateWhatsAppMessage, formatWhatsAppNumber } from "@/lib/utils";
import { useSettings } from "@/hooks/useSettings";
import { useOrders } from "@/hooks/useOrders";
import { useToast, Toast } from "@/components/ui/Toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  whatsapp: z.string().min(10, "WhatsApp number is required"),
  eventType: z.string().min(2, "Event type is required"),
  flavor: z.string().min(2, "Flavor preference is required"),
  size: z.string().min(1, "Approximate size is required"),
  deliveryDate: z.string().min(1, "Delivery date is required"),
  deliverySlot: z.string().min(1, "Delivery slot is required"),
  address: z.string().min(10, "Complete address is required"),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function CustomCakePage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const { addOrder } = useOrders();
  const { bakeryPhone } = useSettings();
  const { toast, showToast, hideToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const nextStep = async () => {
    const fields: any = {
      1: ["name", "phone", "whatsapp"],
      2: ["eventType", "flavor", "size"],
      3: ["deliveryDate", "deliverySlot", "address"]
    };
    
    const isValid = await trigger(fields[step]);
    if (isValid) setStep(step + 1);
  };

  const onSubmit = async (data: FormValues) => {
    try {
      setIsSubmitting(true);
      
      const itemData = {
        id: `custom_${Date.now()}`,
        name: "Custom Bespoke Cake",
        price: 0, 
        quantity: 1,
        selectedFlavor: data.flavor,
        selectedSize: data.size,
        images: [previewImage || "https://images.unsplash.com/photo-1578985545062-69928b1d9587"],
        category_id: "custom"
      };

      // Save to Database as a custom order
      await addOrder({
        customer_name: data.name,
        phone: data.phone,
        whatsapp: data.whatsapp,
        address: data.address,
        delivery_date: data.deliveryDate,
        delivery_slot: data.deliverySlot,
        notes: `CUSTOM CAKE: ${data.notes || "None"}. Event: ${data.eventType}`,
        items: [itemData],
        total_amount: 0 
      });

      const waMessage = generateWhatsAppMessage([itemData], 0, data);
      const bakeryPhoneNum = formatWhatsAppNumber(bakeryPhone || "923121234567");
      
      window.open(`https://wa.me/${bakeryPhoneNum}?text=${waMessage}`, "_blank");
      setSubmitted(true);
    } catch (err: any) {
      showToast(err.message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#FDFBF9]">
        <Navbar />
        <div className="pt-40 pb-20 px-6 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-12 lg:p-20 rounded-[4rem] shadow-2xl border border-[#EAE2D8] max-w-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-[#B89B72]" />
            <div className="w-24 h-24 bg-[#F9F6F2] rounded-full flex items-center justify-center text-green-500 mx-auto mb-10 shadow-inner">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-4xl font-bold text-[#2D221F] font-heading mb-6">Request Received</h2>
            <p className="text-[#2D221F]/60 text-lg mb-10 font-medium leading-relaxed">
              Your vision has been shared with our Master Artisans. We will reach out to you on WhatsApp within 2 hours to discuss design details, pricing, and availability.
            </p>
            <Button variant="premium" size="lg" onClick={() => window.location.href = "/"}>
              Return to Gallery
            </Button>
          </motion.div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FDFBF9] selection:bg-[#B89B72] selection:text-white">
      <Navbar />
      
      {/* LUXURY HERO */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-full bg-gradient-to-b from-[#F9F6F2] to-transparent -z-10 rounded-[100%]" />
        
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-[#B89B72] font-black uppercase text-[10px] tracking-[0.6em] block mb-2">Our Custom Cake Process</span>
              Design Your <span className="italic font-light text-[#B89B72]">Dream Cake</span>
            <p className="text-[#2D221F]/50 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
              From concept to creation, collaborate with our expert pastry architects to build the center-piece of your celebration.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MULTI-STEP FORM */}
      <section className="pb-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Progress & Info */}
            <div className="lg:col-span-4 space-y-10">
              <div className="bg-white p-10 rounded-[3rem] border border-[#EAE2D8] shadow-sm space-y-8 sticky top-32">
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-[#B89B72] uppercase tracking-[0.3em]">Curation Progress</p>
                  <div className="flex items-end space-x-2">
                    <span className="text-4xl font-bold text-[#2D221F] font-heading">0{step}</span>
                    <span className="text-lg text-[#2D221F]/30 font-bold mb-1">/ 03</span>
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    { s: 1, label: "Client Identity", icon: Users },
                    { s: 2, label: "Artisan Specs", icon: ChefHat },
                    { s: 3, label: "Logistics", icon: MapPin }
                  ].map((item) => (
                    <div key={item.s} className="flex items-center space-x-4">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500",
                        step >= item.s ? "bg-[#2D221F] text-white shadow-lg" : "bg-[#F9F6F2] text-[#2D221F]/20"
                      )}>
                        <item.icon size={18} />
                      </div>
                      <p className={cn(
                        "text-[10px] font-black uppercase tracking-widest transition-colors duration-500",
                        step >= item.s ? "text-[#2D221F]" : "text-[#2D221F]/20"
                      )}>
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-[#F9F6F2]">
                  <p className="text-[9px] text-[#2D221F]/40 leading-relaxed font-bold uppercase tracking-widest italic">
                    "Every cake is a unique engineering feat. We require 24 hours notice for all bespoke orders."
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Form Sections */}
            <div className="lg:col-span-8">
              <div className="bg-white p-10 lg:p-16 rounded-[4rem] border border-[#EAE2D8] shadow-2xl relative overflow-hidden">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10"
                      >
                        <div className="space-y-2">
                          <h3 className="text-3xl font-bold text-[#2D221F] font-heading">Client <span className="text-[#B89B72] italic font-light">Identity</span></h3>
                          <p className="text-[10px] text-[#2D221F]/40 font-black uppercase tracking-widest">How should we address you?</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6">Full Name</label>
                            <input 
                              {...register("name")}
                              className="w-full bg-[#F9F6F2] border-none rounded-2xl px-8 py-5 focus:ring-2 focus:ring-[#B89B72]/20 font-bold text-[#2D221F] outline-none transition-all placeholder:text-[#2D221F]/10" 
                              placeholder="E.g. Zainab Ahmed"
                            />
                            {errors.name && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest mt-2 ml-6">{errors.name.message}</p>}
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6">Contact Number</label>
                            <input 
                              {...register("phone")}
                              className="w-full bg-[#F9F6F2] border-none rounded-2xl px-8 py-5 focus:ring-2 focus:ring-[#B89B72]/20 font-bold text-[#2D221F] outline-none transition-all placeholder:text-[#2D221F]/10"
                              placeholder="03XX XXXXXXX"
                            />
                            {errors.phone && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest mt-2 ml-6">{errors.phone.message}</p>}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6 flex items-center">
                            <MessageSquare size={12} className="mr-2" />
                            WhatsApp Channel
                          </label>
                          <input 
                            {...register("whatsapp")}
                            className="w-full bg-[#F9F6F2] border-none rounded-2xl px-8 py-5 focus:ring-2 focus:ring-[#B89B72]/20 font-bold text-[#2D221F] outline-none transition-all placeholder:text-[#2D221F]/10"
                            placeholder="Same as contact?"
                          />
                          {errors.whatsapp && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest mt-2 ml-6">{errors.whatsapp.message}</p>}
                        </div>

                        <div className="pt-10 border-t border-[#F9F6F2]">
                          <Button type="button" variant="premium" size="lg" className="w-full" onClick={nextStep}>
                            <span>Proceed to Design Spec</span>
                            <ChevronRight size={18} className="ml-2" />
                          </Button>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10"
                      >
                        <div className="space-y-2">
                          <h3 className="text-3xl font-bold text-[#2D221F] font-heading">Artisan <span className="text-[#B89B72] italic font-light">Specifications</span></h3>
                          <p className="text-[10px] text-[#2D221F]/40 font-black uppercase tracking-widest">Define the profile of your piece</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6">Occasion Type</label>
                            <select 
                              {...register("eventType")}
                              className="w-full bg-[#F9F6F2] border-none rounded-2xl px-8 py-5 focus:ring-2 focus:ring-[#B89B72]/20 font-bold text-[#2D221F] outline-none transition-all appearance-none cursor-pointer"
                            >
                              <option value="">Select Event</option>
                              <option value="Birthday">Birthday</option>
                              <option value="Wedding">Wedding</option>
                              <option value="Corporate">Corporate</option>
                              <option value="Other">Other</option>
                            </select>
                            {errors.eventType && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest mt-2 ml-6">{errors.eventType.message}</p>}
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6">Core Flavor</label>
                            <input 
                              {...register("flavor")}
                              className="w-full bg-[#F9F6F2] border-none rounded-2xl px-8 py-5 focus:ring-2 focus:ring-[#B89B72]/20 font-bold text-[#2D221F] outline-none transition-all placeholder:text-[#2D221F]/10"
                              placeholder="E.g. Belgian Noir"
                            />
                            {errors.flavor && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest mt-2 ml-6">{errors.flavor.message}</p>}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6">Dimension / Scale</label>
                          <input 
                            {...register("size")}
                            className="w-full bg-[#F9F6F2] border-none rounded-2xl px-8 py-5 focus:ring-2 focus:ring-[#B89B72]/20 font-bold text-[#2D221F] outline-none transition-all placeholder:text-[#2D221F]/10"
                            placeholder="E.g. 3 lbs / Two-tier / 30 people"
                          />
                          {errors.size && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest mt-2 ml-6">{errors.size.message}</p>}
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6">Visual Inspiration</label>
                          <div className="relative">
                            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" id="cake-upload" />
                            <label htmlFor="cake-upload" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-[#EAE2D8] rounded-[2.5rem] bg-[#F9F6F2]/50 cursor-pointer hover:bg-white hover:border-[#B89B72] transition-all group overflow-hidden">
                              {previewImage ? (
                                <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                              ) : (
                                <>
                                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#B89B72] mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                    <ImageIcon size={24} />
                                  </div>
                                  <p className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/40 group-hover:text-[#2D221F]">Upload Inspiration Photo</p>
                                </>
                              )}
                            </label>
                          </div>
                        </div>

                        <div className="flex gap-4 pt-10 border-t border-[#F9F6F2]">
                          <Button type="button" variant="outline" size="lg" className="flex-grow" onClick={() => setStep(1)}>Back</Button>
                          <Button type="button" variant="premium" size="lg" className="flex-grow" onClick={nextStep}>
                            <span>Logistics</span>
                            <ChevronRight size={18} className="ml-2" />
                          </Button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10"
                      >
                        <div className="space-y-2">
                          <h3 className="text-3xl font-bold text-[#2D221F] font-heading">Artisan <span className="text-[#B89B72] italic font-light">Logistics</span></h3>
                          <p className="text-[10px] text-[#2D221F]/40 font-black uppercase tracking-widest">Finalize the deployment of your piece</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6">Desired Date</label>
                            <div className="relative">
                              <input 
                                type="date" 
                                {...register("deliveryDate")} 
                                min={new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                                className="w-full bg-[#F9F6F2] border-none rounded-2xl px-8 py-5 focus:ring-2 focus:ring-[#B89B72]/20 font-bold text-[#2D221F] outline-none pl-14" 
                              />
                              <Calendar size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#B89B72]" />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6">Time Window</label>
                            <div className="relative">
                              <select {...register("deliverySlot")} className="w-full bg-[#F9F6F2] border-none rounded-2xl px-14 py-5 focus:ring-2 focus:ring-[#B89B72]/20 font-bold text-[#2D221F] outline-none appearance-none cursor-pointer">
                                <option value="">Select Window</option>
                                <option value="9 AM – 12 PM">9 AM – 12 PM</option>
                                <option value="12 PM – 3 PM">12 PM – 3 PM</option>
                                <option value="3 PM – 6 PM">3 PM – 6 PM</option>
                              </select>
                              <Clock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#B89B72]" />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6">Delivery Address</label>
                          <textarea 
                            {...register("address")}
                            rows={3}
                            className="w-full bg-[#F9F6F2] border-none rounded-[2rem] px-8 py-6 focus:ring-2 focus:ring-[#B89B72]/20 font-medium text-[#2D221F] outline-none transition-all resize-none text-sm"
                            placeholder="Karachi, Area, House / Apt Number..."
                          />
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2D221F]/30 ml-6">Special Directives</label>
                          <textarea 
                            {...register("notes")}
                            rows={3}
                            className="w-full bg-[#F9F6F2] border-none rounded-[2rem] px-8 py-6 focus:ring-2 focus:ring-[#B89B72]/20 font-medium text-[#2D221F] outline-none transition-all resize-none text-sm"
                            placeholder="Design notes, name on cake, specific themes..."
                          />
                        </div>

                        <div className="flex gap-4 pt-10 border-t border-[#F9F6F2]">
                          <Button type="button" variant="outline" size="lg" className="flex-grow" onClick={() => setStep(2)}>Back</Button>
                          <Button type="submit" variant="premium" size="lg" className="flex-grow">
                            <span>Send Request</span>
                            <Sparkles size={18} className="ml-2" />
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LUXURY TRUST SECTION */}
      <section className="py-24 bg-[#2D221F] text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-[#B89B72]/10 rounded-2xl flex items-center justify-center text-[#B89B72] mx-auto border border-[#B89B72]/20">
              <ChefHat size={32} />
            </div>
            <h4 className="text-sm font-black uppercase tracking-widest">Master Execution</h4>
            <p className="text-white/40 text-xs leading-relaxed">Each bespoke piece is personally supervised by our Head Artisan to ensure structural and aesthetic perfection.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-[#B89B72]/10 rounded-2xl flex items-center justify-center text-[#B89B72] mx-auto border border-[#B89B72]/20">
              <Sparkles size={32} />
            </div>
            <h4 className="text-sm font-black uppercase tracking-widest">Infinite Design</h4>
            <p className="text-white/40 text-xs leading-relaxed">No vision is too complex. We specialize in gravity-defying structures and intricate hand-sculpted details.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-[#B89B72]/10 rounded-2xl flex items-center justify-center text-[#B89B72] mx-auto border border-[#B89B72]/20">
              <Heart size={32} />
            </div>
            <h4 className="text-sm font-black uppercase tracking-widest">Emotional Connection</h4>
            <p className="text-white/40 text-xs leading-relaxed">We don't just bake cakes; we create memories that last long after the last crumb has been enjoyed.</p>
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
