import { ShoppingBag, Users, CheckCircle2, AlertCircle, Clock, TrendingUp, Package, Star, Receipt, Truck, Wallet, BarChart3 } from "lucide-react";

export const ADMIN_STATS = [
  { label: "Monthly Revenue", value: "Rs. 428,500", trend: "+14.2%", icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
  { label: "Total Expenses", value: "Rs. 182,400", trend: "+8.1%", icon: Receipt, color: "text-red-600", bg: "bg-red-50" },
  { label: "Est. Net Profit", value: "Rs. 246,100", trend: "+18.5%", icon: Wallet, color: "text-[#B89B72]", bg: "bg-amber-50" },
  { label: "Active Orders", value: "24", trend: "+4", icon: ShoppingBag, color: "text-blue-600", bg: "bg-blue-50" },
];

export const RECENT_ACTIVITY = [
  { id: 1, type: "order", title: "New Bespoke Commission", desc: "Zainab Ahmed placed a 3-tier Wedding Cake order.", time: "12 mins ago", icon: Star, color: "text-purple-600", bg: "bg-purple-50" },
  { id: 2, type: "expense", title: "Ingredient Purchase", desc: "Rs. 12,500 paid for 20kg Belgian Chocolate.", time: "45 mins ago", icon: Receipt, color: "text-red-600", bg: "bg-red-50" },
  { id: 3, type: "delivery", title: "Order Ready", desc: "ORD-7281 (Noir Mousse) is ready for pickup.", time: "1 hour ago", icon: Package, color: "text-[#B89B72]", bg: "bg-amber-50" },
  { id: 4, type: "supplier", title: "Supplier Delivery", desc: "Premium Dairy Co. delivered weekly stock.", time: "3 hours ago", icon: Truck, color: "text-blue-600", bg: "bg-blue-50" },
];

export const ORDER_LEDGER = [
  { id: "ORD-7285", customer: "Amna Khan", item: "Noir Absolute Mousse", total: 850, status: "pending", date: "May 08, 2026", payment: "Unpaid" },
  { id: "ORD-7284", customer: "Zainab Ahmed", item: "Custom Wedding Cake (3-Tier)", total: 45000, status: "baking", date: "May 08, 2026", payment: "Partial" },
  { id: "ORD-7283", customer: "Haris Malik", item: "Assorted Baklava (2kg)", total: 3700, status: "ready", date: "May 07, 2026", payment: "Paid" },
  { id: "ORD-7282", customer: "Sara Ali", item: "Lotus Biscoff Dream", total: 3500, status: "delivered", date: "May 07, 2026", payment: "Paid" },
  { id: "ORD-7281", customer: "Omar Farooq", item: "Signature Saffron Dome", total: 1200, status: "delivered", date: "May 06, 2026", payment: "Paid" },
];

export const EXPENSES_LEDGER = [
  { id: "EXP-9001", category: "Ingredients", item: "Belgian Noir Chocolate (20kg)", amount: 24500, date: "May 08, 2026", supplier: "Global Flavors" },
  { id: "EXP-9002", category: "Packaging", item: "Custom Gold-Foil Boxes (500pcs)", amount: 15000, date: "May 07, 2026", supplier: "EcoPack Hub" },
  { id: "EXP-9003", category: "Delivery", item: "Monthly Fuel & Maintenance", amount: 8200, date: "May 05, 2026", supplier: "Internal" },
  { id: "EXP-9004", category: "Utilities", item: "Electricity & Gas Bill", amount: 42000, date: "May 01, 2026", supplier: "Utility Dept" },
];

export const SUPPLIERS_DATA = [
  { id: "SUP-101", name: "Global Flavors Ltd.", contact: "+92 300 1234567", items: "Chocolate, Saffron, Vanilla", status: "active", outstanding: 0 },
  { id: "SUP-102", name: "EcoPack Hub", contact: "+92 321 7654321", items: "Boxes, Ribbons, Cake Boards", status: "active", outstanding: 12500 },
  { id: "SUP-103", name: "Premium Dairy Co.", contact: "+92 311 9876543", items: "Cream, Butter, Milk", status: "active", outstanding: 5400 },
];

export const PRODUCT_PERFORMANCE = [
  { name: "Noir Mousse Sphere", category: "Pastries", sales: 142, revenue: 134900, growth: "+12%" },
  { name: "Saffron Dream Dome", category: "Pastries", sales: 98, revenue: 88200, growth: "+5%" },
  { name: "Royal Wedding Cake", category: "Cakes", sales: 4, revenue: 180000, growth: "+20%" },
  { name: "Pistachio Baklava", category: "Arabian", sales: 210, revenue: 77700, growth: "+8%" },
];

export const REVENUE_DATA = [
  { day: "Mon", value: 4500 },
  { day: "Tue", value: 5200 },
  { day: "Wed", value: 4800 },
  { day: "Thu", value: 6100 },
  { day: "Fri", value: 5900 },
  { day: "Sat", value: 8500 },
  { day: "Sun", value: 7200 },
];
