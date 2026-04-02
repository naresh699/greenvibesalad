"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { TrendingUp, Users, ShoppingCart, DollarSign, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";

interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  newCustomers: number;
  avgOrderValue: number;
}

interface Product {
  name: string;
  qty: number;
  revenue: number;
  image: string;
}

export default function AnalyticsPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalRevenue: 0,
    totalOrders: 0,
    newCustomers: 0,
    avgOrderValue: 0
  });
  const [revenueData, setRevenueData] = useState<{day: string; rev: number; orders: number}[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const ordersStr = localStorage.getItem('greenvibe_orders');
    const usersStr = localStorage.getItem('greenvibe_users');
    const productsStr = localStorage.getItem('greenvibe_products');
    
    const orders = ordersStr ? JSON.parse(ordersStr) : [];
    const users = usersStr ? JSON.parse(usersStr) : [];
    
    const totalRevenue = orders.reduce((sum: number, o: any) => sum + (o.total || 0), 0);
    const totalOrders = orders.length;
    const newCustomers = users.length;
    const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
    
    setStats({
      totalRevenue,
      totalOrders,
      newCustomers,
      avgOrderValue
    });

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const weekData = days.map((day, i) => ({
      day,
      rev: Math.floor(Math.random() * 20000) + 5000,
      orders: Math.floor(Math.random() * 80) + 20
    }));
    setRevenueData(weekData);

    const products = productsStr ? JSON.parse(productsStr) : [
      { name: "Green Goddess Salad", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80" },
      { name: "Harvest Bowl", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80" },
      { name: "Detox Green", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80" },
      { name: "Berry Glow", image: "https://images.unsplash.com/photo-1553530666-ba11a7ddc085?q=80" }
    ];
    
    const bestSellerData = products.slice(0, 4).map((p: any) => ({
      name: p.name,
      qty: Math.floor(Math.random() * 100) + 50,
      revenue: Math.floor(Math.random() * 30000) + 10000,
      image: p.imageUrl || p.image
    }));
    setBestSellers(bestSellerData);
    
    setIsLoaded(true);
  }, []);

  const maxRev = Math.max(...revenueData.map(d => d.rev), 1);

  if (!isLoaded) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div>
           <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Analytics Overview</h1>
           <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1 ml-1">Real-time performance metrics</p>
         </div>
         <div className="flex items-center gap-3">
           <select className="bg-white border-2 border-gray-100 text-gray-700 text-xs font-black uppercase tracking-widest rounded-xl focus:ring-0 focus:border-[var(--color-green-vibe-primary)] block p-3 px-5 transition-all outline-none cursor-pointer">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>This Quarter</option>
           </select>
           <button className="p-3 bg-white border-2 border-gray-100 rounded-xl hover:bg-gray-50 transition-all text-gray-400">
             <Clock className="w-5 h-5" />
           </button>
         </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Revenue", val: `₹${stats.totalRevenue.toLocaleString()}`, change: "+12.5%", up: true, icon: <DollarSign className="w-5 h-5" />, color: "bg-emerald-500" },
          { label: "Total Orders", val: stats.totalOrders.toString(), change: "+8.2%", up: true, icon: <ShoppingCart className="w-5 h-5" />, color: "bg-blue-500" },
          { label: "New Customers", val: stats.newCustomers.toString(), change: "+18.4%", up: true, icon: <Users className="w-5 h-5" />, color: "bg-violet-500" },
          { label: "Avg. Order Value", val: `₹${stats.avgOrderValue}`, change: "-2.1%", up: false, icon: <TrendingUp className="w-5 h-5" />, color: "bg-amber-500" },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
            <div className="flex items-center justify-between mb-6">
              <div className={`w-12 h-12 ${kpi.color} text-white rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform`}>
                {kpi.icon}
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${kpi.up ? 'text-emerald-500' : 'text-red-500'}`}>
                {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {kpi.change}
              </div>
            </div>
            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">{kpi.label}</p>
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">{kpi.val}</h2>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col min-h-[450px]">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-black text-gray-900 uppercase italic tracking-tight">Revenue Over Time</h3>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 bg-[var(--color-green-vibe-primary)] rounded-full"></div>
                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Revenue</span>
               </div>
            </div>
          </div>
          
          <div className="flex-1 flex items-end justify-between gap-4 md:gap-8 px-2 pb-2">
             {revenueData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                  <div className="w-full relative">
                    <div 
                      className="w-full bg-gray-50 rounded-2xl group-hover:bg-gray-100 transition-colors relative overflow-hidden" 
                      style={{ height: `200px` }}
                    >
                      <div 
                        className="absolute bottom-0 left-0 w-full bg-[var(--color-green-vibe-primary)] rounded-2xl transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(34,197,94,0.3)] group-hover:brightness-110"
                        style={{ height: `${(d.rev / maxRev) * 100}%` }}
                      >
                        <div className="absolute top-2 left-0 w-full text-center text-[10px] font-black text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          ₹{d.rev/1000}k
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{d.day}</span>
                </div>
             ))}
          </div>
        </div>
        
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
          <h3 className="text-xl font-black text-gray-900 uppercase italic tracking-tight mb-8">Best Sellers</h3>
          <div className="space-y-8">
            {bestSellers.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 group">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden shadow-md flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-black text-gray-900 uppercase italic tracking-tight truncate text-sm">{item.name}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.qty} sales</p>
                </div>
                <div className="text-right">
                   <p className="font-black text-[var(--color-green-vibe-primary)] text-sm">₹{item.revenue.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-10 py-4 bg-gray-50 text-gray-400 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-100 hover:text-gray-900 transition-all">View Full Catalog Report</button>
        </div>
      </div>
    </div>
  );
}