import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export interface Order {
  id: string;
  created_at: string;
  customer_name: string;
  phone: string;
  whatsapp: string;
  address: string;
  delivery_date: string;
  delivery_slot: string;
  notes?: string;
  items: any[];
  total_amount: number;
  status: 'pending' | 'accepted' | 'rejected' | 'delivered';
}

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchOrders = async () => {
    if (!supabase) {
      console.warn('Supabase client not initialized');
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (err: any) {
      console.error('Error fetching orders:', err.message || err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    fetchOrders();

    const channel = supabase
      .channel('orders_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
        fetchOrders();
      })
      .subscribe();

    return () => {
      if (supabase) supabase.removeChannel(channel);
    };
  }, []);

  const addOrder = async (order: Omit<Order, 'id' | 'created_at' | 'status'>) => {
    // Check pending orders limit (10)
    const { count, error: countError } = await supabase
      .from('orders')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending');

    if (countError) throw countError;
    if (count !== null && count >= 10) {
      throw new Error("We have reached our maximum capacity for today. Please try again later.");
    }

    const { data, error } = await supabase
      .from('orders')
      .insert([{ ...order, status: 'pending' }])
      .select();

    if (error) throw error;
    return data[0];
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', id);

    if (error) throw error;
  };

  const deleteOrder = async (id: string) => {
    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('id', id);

    if (error) throw error;
  };

  return {
    orders,
    isLoading,
    addOrder,
    updateOrderStatus,
    deleteOrder,
    refreshOrders: fetchOrders
  };
};
