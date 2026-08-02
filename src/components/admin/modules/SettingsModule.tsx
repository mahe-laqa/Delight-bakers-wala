"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Save, ShieldCheck, HelpCircle, BellRing } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useSettings } from "@/hooks/useSettings";
import { useToast, Toast } from "@/components/ui/Toast";
import { formatWhatsAppNumber } from "@/lib/utils";

export const SettingsModule = () => {
  const { bakeryPhone, updateBakeryPhone, isLoading } = useSettings();
  const [phoneInput, setPhoneInput] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const { toast, showToast, hideToast } = useToast();

  useEffect(() => {
    if (bakeryPhone) setPhoneInput(bakeryPhone);
  }, [bakeryPhone]);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const formatted = formatWhatsAppNumber(phoneInput);
      const success = await updateBakeryPhone(formatted);
      if (success) {
        showToast("Settings updated successfully", "success");
      } else {
        showToast("Failed to update settings", "error");
      }
    } catch (err) {
      showToast("An error occurred", "error");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="p-10 text-center">Loading settings...</div>;

  return (
    <div className="space-y-10 max-w-4xl">
      <div className="space-y-1">
        <h2 className="text-3xl font-bold text-[#2D221F] font-heading tracking-tight uppercase">Bakery <span className="text-[#B89B72] italic font-bold text-2xl lowercase tracking-normal">Configuration</span></h2>
        <p className="text-[10px] text-[#2D221F]/80 font-black uppercase tracking-[0.4em] mt-1">Manage your business contact and preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* WhatsApp Setting */}
        <div className="bg-white p-10 rounded-[3rem] border border-[#EAE2D8] shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F9F6F2] flex items-center justify-center text-[#B89B72]">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#2D221F] uppercase tracking-widest">Business WhatsApp</h3>
              <p className="text-[9px] text-[#2D221F]/50 font-bold uppercase tracking-tight">Orders will be sent to this number</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#2D221F]/40 ml-4">Phone Number</label>
              <input 
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="923001234567" 
                className="w-full bg-[#F9F6F2] border-none rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-[#B89B72]/30 transition-all font-bold text-[#2D221F] text-sm" 
              />
              <p className="text-[8px] text-[#B89B72] font-bold mt-2 ml-4 flex items-center gap-2">
                <HelpCircle size={10} />
                Include country code (e.g., 92 for Pakistan)
              </p>
            </div>

            <Button 
              className="w-full py-4 bg-[#2D221F] text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-black transition-all flex items-center justify-center gap-3"
              onClick={handleSave}
              disabled={isSaving}
            >
              <Save size={14} />
              {isSaving ? "Saving..." : "Save Settings"}
            </Button>
          </div>
        </div>

        {/* Security Info */}
        <div className="bg-[#F9F6F2] p-10 rounded-[3rem] border border-[#EAE2D8] space-y-6 flex flex-col justify-center">
           <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-green-600 shadow-sm">
             <ShieldCheck size={24} />
           </div>
           <div className="space-y-2">
             <h3 className="text-sm font-black text-[#2D221F] uppercase tracking-widest">Privacy & Safety</h3>
             <p className="text-[11px] text-[#2D221F]/60 font-medium leading-relaxed">
               Your phone number is stored securely in your private Supabase database. It is only used to generate WhatsApp links for your customers and is never shared with third parties.
             </p>
           </div>
           <div className="pt-4 border-t border-[#EAE2D8]/50 flex items-center gap-3">
              <BellRing size={14} className="text-[#B89B72]" />
              <span className="text-[9px] font-black uppercase tracking-widest text-[#2D221F]/40">Active Encryption Protected</span>
           </div>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}
    </div>
  );
};
