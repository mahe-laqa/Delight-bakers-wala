export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  image_url?: string;
  sub_categories?: { id: string; name: string; slug: string }[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category_id?: string;
  short_description?: string;
  full_description?: string;
  price: number;
  discounted_price?: number;
  stock_status?: 'in_stock' | 'out_of_stock' | 'pre_order';
  featured?: boolean;
  is_hidden?: boolean;
  flavors?: string[];
  sizes?: string[];
  calories?: string;
  making_process?: string;
  composition?: string;
  ingredients?: string;
  rating?: number;
  review_count?: number;
  subcategory_id?: string;
  images: string[];
  created_at: string;
  updated_at: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedFlavor?: string;
  selectedSize?: string;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_whatsapp: string;
  delivery_address: string;
  delivery_date: string;
  delivery_slot: string;
  notes?: string;
  total_price: number;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  items: OrderItem[];
  created_at: string;
}

export interface OrderItem {
  id: string;
  product_id?: string;
  name: string;
  price: number;
  quantity: number;
  flavor?: string;
  size?: string;
  image_url?: string;
}

export interface CustomCakeRequest {
  id: string;
  customer_name: string;
  phone_number: string;
  whatsapp_number: string;
  event_type?: string;
  cake_flavor?: string;
  serving_size?: string;
  custom_notes?: string;
  delivery_address?: string;
  delivery_date?: string;
  delivery_time_slot?: string;
  inspiration_image_url?: string;
  status: 'pending' | 'reviewed' | 'quoted' | 'accepted' | 'cancelled';
  created_at: string;
}
