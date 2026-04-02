"use client";
import { mockProducts } from "@/lib/data/mockProducts";
import { useCartStore } from "@/lib/store/useCartStore";
import ProductCard from "@/components/storefront/ProductCard";
import { ArrowRight, Star, Leaf, TrendingUp, ShoppingCart, User, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface User {
  name: string;
  email: string;
  points?: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const { addItem, items } = useCartStore();
  const [user, setUser] = useState<User | null>(null);
  const [showPoints, setShowPoints] = useState(false);
  const recommended = mockProducts.slice(0, 3);
  const lastOrderProduct = mockProducts[0];

  useEffect(() => {
    const userStr = localStorage.getItem('greenvibe_current_user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    } else {
      router.push('/login');
    }
  }, [router]);

  const handleOrderAgain = () => {
    addItem(lastOrderProduct);
  };

  const handleCheckout = () => {
    router.push('/checkout');
  };

  if (!user) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Welcome back, {user.name.split(' ')[0]}!</h1>
          <p className="text-gray-500 font-bold uppercase text-xs tracking-widest mt-1 ml-1">Your healthy streak: 12 days 🔥</p>
        </div>
        <div className="flex items-center gap-3">
          {items.length > 0 && (
            <button 
              onClick={handleCheckout}
              className="flex items-center gap-2 bg-[var(--color-green-vibe-dark)] text-white px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-lg"
            >
              <ShoppingCart className="w-5 h-5" />
              Checkout ({items.length})
            </button>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Loyalty Card - Show/Hide */}
        <div className="md:col-span-2 bg-gradient-to-br from-[var(--color-green-vibe-dark)] to-emerald-900 p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden group">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
          
          <button 
            onClick={() => setShowPoints(!showPoints)}
            className="absolute top-4 right-4 flex items-center gap-2 text-white/70 hover:text-white text-xs font-black uppercase tracking-widest"
          >
            {showPoints ? 'Hide' : 'Show'} Points
            {showPoints ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
                <Leaf className="w-6 h-6 text-green-300" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-green-200">Gold Tier Member</span>
            </div>
            
              {showPoints ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h2 className="text-5xl font-black tracking-tighter italic">{user.points || 1250}</h2>
                <p className="text-green-100 font-bold uppercase text-[10px] tracking-widest mb-4">Green Points available to redeem</p>
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="bg-white/10 rounded-xl p-4 text-center">
                    <p className="text-2xl font-black">{Math.floor((user.points || 1250) / 100)}</p>
                    <p className="text-[10px] text-green-200 uppercase">Rewards</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 text-center">
                    <p className="text-2xl font-black">{Math.floor((user.points || 1250) / 50)}</p>
                    <p className="text-[10px] text-green-200 uppercase">Free Meals</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 text-center">
                    <p className="text-2xl font-black">₹{(user.points || 1250) * 0.25}</p>
                    <p className="text-[10px] text-green-200 uppercase">Value</p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <>
                <h2 className="text-5xl font-black mb-2 tracking-tighter italic">{user.points || 1250}</h2>
                <p className="text-green-100 font-bold uppercase text-[10px] tracking-widest mb-8">Green Points available to redeem</p>
              </>
            )}
            
            <div className="flex items-center gap-4">
              <button className="bg-white text-[var(--color-green-vibe-dark)] px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-green-50 transition-all">Redeem Now</button>
              <button className="text-white/70 hover:text-white transition-colors text-xs font-black uppercase tracking-widest">How it works</button>
            </div>
          </div>
        </div>

        {/* Last Order Tracking */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-xl transition-all duration-500">
          <div>
            <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest mb-4">Last Order Status</p>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight mb-1 uppercase italic">Delivered</h3>
            <p className="text-gray-400 text-xs font-bold">Order #GV-8472 • Yesterday</p>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-50">
             <button 
               onClick={handleOrderAgain}
               className="w-full py-4 bg-gray-50 text-gray-900 font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-[var(--color-green-vibe-primary)] hover:text-white transition-all transform active:scale-95 flex items-center justify-center gap-2"
             >
               Order Again <ArrowRight className="w-4 h-4" />
             </button>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-black text-gray-900 tracking-tighter uppercase italic">Recommended For You</h2>
            <div className="h-1 w-20 bg-[var(--color-green-vibe-primary)] rounded-full"></div>
          </div>
          <Link href="/menu" className="text-xs font-black text-[var(--color-green-vibe-primary)] uppercase tracking-widest hover:underline">View All Menu</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommended.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Health Stats */}
      <div className="bg-emerald-50/50 p-8 rounded-[2.5rem] border border-emerald-100 flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <span className="text-xs font-black uppercase tracking-widest text-emerald-700">Health Impact</span>
          </div>
          <h3 className="text-2xl font-black text-gray-900 tracking-tight mb-4 uppercase italic">You&apos;ve saved 4kg of CO2</h3>
          <p className="text-emerald-800/70 font-medium text-sm leading-relaxed">By choosing Green Vibe&apos;s plant-based options, you&apos;ve made a real difference for yourself and the planet this month.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
          <div className="bg-white p-4 rounded-2xl border border-emerald-100 text-center shadow-sm">
            <span className="block text-2xl font-black text-emerald-600">85%</span>
            <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Clean Eating</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-emerald-100 text-center shadow-sm">
            <span className="block text-2xl font-black text-emerald-600">12</span>
            <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Green Meals</span>
          </div>
        </div>
      </div>
    </div>
  )
}