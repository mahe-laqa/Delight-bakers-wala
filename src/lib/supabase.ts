import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null as any;

/**
 * Uploads an image to Supabase Storage and returns the public URL
 */
export async function uploadProductImage(file: File | Blob, fileName: string) {
  if (!supabase) return null;
  
  try {
    // 1. Create a unique path for the image
    const fileExt = fileName.split('.').pop() || 'jpg';
    const filePath = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    
    // 2. Upload the file to the 'product-images' bucket
    const { data, error } = await supabase.storage
      .from('product-images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });
      
    if (error) throw error;
    
    // 3. Get the public URL for the uploaded file
    const { data: { publicUrl } } = supabase.storage
      .from('product-images')
      .getPublicUrl(filePath);
      
    return publicUrl;
  } catch (err) {
    console.error('Storage upload failed:', err);
    return null;
  }
}

if (!supabase) {
  console.warn("⚠️ Supabase credentials missing. Please create a .env file with NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
}
