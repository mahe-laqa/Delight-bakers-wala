import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useOrders, Order } from "@/hooks/useOrders";
import { 
  ShoppingBag, 
  Clock, 
  Calendar, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  XCircle, 
  MoreVertical,
  ExternalLink,
  MessageSquare,
  FileText,
  Search
} from "lucide-react";
import { cn, formatPrice, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export const OrdersModule = () => {
  const { orders, isLoading, updateOrderStatus, deleteOrder } = useOrders();
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === "all" || order.status === filter;
    const matchesSearch = order.customer_name.toLowerCase().includes(search.toLowerCase()) || 
                         order.id.includes(search);
    return matchesFilter && matchesSearch;
  });

  const sendWhatsAppInvoice = (order: Order) => {
    const cleanImageLink = (url: string) => {
      if (!url) return "No Image";
      if (url.startsWith("data:image")) return "[View on Portal]";
      return url;
    };

    const itemDetails = order.items
      .map(item => 
        `🛍️ *${item.name.toUpperCase()}*
   ├─ ⚖️ Qty: ${item.quantity}
   ├─ 💰 Price: ${formatPrice(item.price * item.quantity)}
   └─ 🖼️ Photo: ${cleanImageLink(item.images[0])}`
      )
      .join("\n\n");

    const message = `
*BAKE DELIGHT ATELIER*
---------------------------
🖼️ *PREVIEW:* ${cleanImageLink(order.items[0]?.images[0])}
---------------------------

*OFFICIAL INVOICE*
Order ID: #${order.id.slice(0, 8).toUpperCase()}
Status: ${order.status.toUpperCase()}

*CUSTOMER INFO*
Name: ${order.customer_name}
Phone: ${order.phone}

*DELIVERY DETAILS*
Date: ${formatDate(order.delivery_date)}
Slot: ${order.delivery_slot}
Address: ${order.address}
${order.notes ? `\n*NOTE:* "${order.notes}"` : ""}

*ORDER SUMMARY*
${itemDetails}

---------------------------
*TOTAL PAYABLE: ${formatPrice(order.total_amount)}*
---------------------------

Handcrafted with precision for your special moments.
    `.trim();

    window.open(`https://wa.me/${order.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="bg-white p-8 rounded-[2rem] border border-[#EAE2D8] h-full overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold uppercase tracking-tight">Order Management Hub</h3>
          <p className="text-[8px] text-[#B89B72] font-black uppercase tracking-[0.4em] mt-0.5">Live Production Stream</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-[#FDFBF9] px-4 py-2 rounded-xl border border-[#EAE2D8] group">
            <Search size={14} className="text-[#2D221F]/40" />
            <input 
              placeholder="Search Orders..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent border-none outline-none text-[10px] font-bold text-[#2D221F] w-48" 
            />
          </div>
          <div className="flex bg-[#F9F6F2] p-1 rounded-xl border border-[#EAE2D8]/30">
            {['all', 'pending', 'accepted', 'delivered'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all",
                  filter === f ? "bg-white text-[#B89B72] shadow-sm" : "text-[#2D221F]/40 hover:text-[#B89B72]"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto scrollbar-hide">
        {isLoading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-[#B89B72] border-t-transparent rounded-full animate-spin" /></div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="mx-auto text-[#EAE2D8] mb-4" size={48} />
            <p className="text-[10px] font-bold text-[#2D221F]/40 uppercase tracking-widest">No orders found in this stream</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {filteredOrders.map((order) => (
              <motion.div 
                layout
                key={order.id}
                className="p-6 rounded-[2rem] border border-[#EAE2D8] bg-[#FDFBF9] group hover:bg-white hover:shadow-luxury transition-all duration-500"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-4 flex-grow">
                    <div className="flex items-center space-x-3">
                      <div className={cn(
                        "w-2 h-2 rounded-full animate-pulse",
                        order.status === 'pending' ? "bg-orange-500" : 
                        order.status === 'accepted' ? "bg-blue-500" : "bg-green-500"
                      )} />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2D221F]">Order #{order.id.slice(0, 8)}</span>
                      <span className="text-[8px] font-bold text-[#4A403D]/40 uppercase tracking-widest">• {formatDate(order.created_at)}</span>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-[#B89B72] uppercase tracking-widest">Customer</p>
                        <p className="text-[11px] font-bold text-[#2D221F]">{order.customer_name}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-[#B89B72] uppercase tracking-widest">Delivery Schedule</p>
                        <p className="text-[11px] font-bold text-[#2D221F] flex items-center"><Calendar size={10} className="mr-1.5" /> {formatDate(order.delivery_date)}</p>
                        <p className="text-[9px] font-bold text-[#2D221F]/40 flex items-center"><Clock size={10} className="mr-1.5" /> {order.delivery_slot}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-[#B89B72] uppercase tracking-widest">Valuation</p>
                        <p className="text-[11px] font-bold text-[#2D221F]">{formatPrice(order.total_amount)}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-[#B89B72] uppercase tracking-widest">Contact Node</p>
                        <p className="text-[11px] font-bold text-[#2D221F] flex items-center"><Phone size={10} className="mr-1.5" /> {order.phone}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 shrink-0">
                    <button 
                      onClick={() => sendWhatsAppInvoice(order)}
                      className="p-3 bg-white border border-[#EAE2D8] rounded-2xl text-[#2D221F] hover:bg-[#1A1614] hover:text-white transition-all shadow-sm flex items-center space-x-2"
                    >
                      <MessageSquare size={14} />
                      <span className="text-[8px] font-black uppercase tracking-widest">Send Invoice</span>
                    </button>
                    
                    {order.status === 'pending' && (
                      <>
                        <button 
                          onClick={() => updateOrderStatus(order.id, 'accepted')}
                          className="p-3 bg-green-50 text-green-600 rounded-2xl border border-green-100 hover:bg-green-600 hover:text-white transition-all"
                        >
                          <CheckCircle2 size={16} />
                        </button>
                        <button 
                          onClick={() => updateOrderStatus(order.id, 'rejected')}
                          className="p-3 bg-red-50 text-red-500 rounded-2xl border border-red-100 hover:bg-red-500 hover:text-white transition-all"
                        >
                          <XCircle size={16} />
                        </button>
                      </>
                    )}
                    
                    {order.status === 'accepted' && (
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'delivered')}
                        className="px-6 py-3 bg-[#1A1614] text-white rounded-2xl text-[8px] font-black uppercase tracking-widest hover:bg-[#B89B72] transition-all shadow-lg"
                      >
                        Mark Delivered
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[#EAE2D8]/50 grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-3">
                      <p className="text-[8px] font-black text-[#B89B72] uppercase tracking-widest">Order Details</p>
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between bg-white p-3 rounded-xl border border-[#EAE2D8]/30">
                            <div className="flex items-center space-x-3">
                              <img src={item.images[0]} className="w-8 h-8 rounded-lg object-cover" />
                              <div>
                                <p className="text-[9px] font-bold text-[#2D221F]">{item.name} <span className="text-[#B89B72]">x{item.quantity}</span></p>
                                <p className="text-[7px] text-[#2D221F]/40 font-bold uppercase">{item.selectedFlavor || "Signature"}</p>
                              </div>
                            </div>
                            <p className="text-[9px] font-bold">{formatPrice(item.price * item.quantity)}</p>
                          </div>
                        ))}
                      </div>
                   </div>
                   <div className="space-y-3">
                      <p className="text-[8px] font-black text-[#B89B72] uppercase tracking-widest">Delivery Note & Address</p>
                      <div className="bg-white p-4 rounded-xl border border-[#EAE2D8]/30 space-y-2">
                         <p className="text-[10px] font-medium text-[#2D221F] flex items-start"><MapPin size={12} className="mr-2 text-[#B89B72] shrink-0" /> {order.address}</p>
                         {order.notes && <p className="text-[9px] italic text-[#2D221F]/50 mt-2 border-t border-[#F9F6F2] pt-2">Notes: {order.notes}</p>}
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
