import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export const useSettings = () => {
  const [bakeryPhone, setBakeryPhone] = useState<string>("923000000000");
  const [isLoading, setIsLoading] = useState(true);

  const fetchSettings = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("settings")
        .select("*")
        .eq("id", "bakery_whatsapp")
        .single();

      if (error && error.code !== "PGRST116") throw error;
      if (data) setBakeryPhone(data.value);
    } catch (err: any) {
      console.error("Error fetching settings:", err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const updateBakeryPhone = async (newNumber: string) => {
    try {
      const { error } = await supabase
        .from("settings")
        .upsert({ id: "bakery_whatsapp", value: newNumber, updated_at: new Date().toISOString() });

      if (error) throw error;
      setBakeryPhone(newNumber);
      return true;
    } catch (err: any) {
      console.error("Error updating settings:", err.message);
      return false;
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return {
    bakeryPhone,
    isLoading,
    updateBakeryPhone,
    refreshSettings: fetchSettings
  };
};
