"use client";
import Link from "next/link";
import PaymentForm from "@/components/storefront/PaymentForm";
import Image from "next/image";
import { useCartStore } from "@/lib/store/useCartStore";
import { useEffect, useState } from "react";

export default function CartPage() {
  const { items, getSubtotal, removeItem, updateQuantity } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const subtotal = getSubtotal();
  const delivery = subtotal > 500 ? 0 : 50;
  const total = items.length > 0 ? subtotal + delivery : 0;

  return (
    <div className="min-h-screen pb-24 bg-[var(--color-earth-light)]">
      <main className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-green-vibe-dark)] mb-8 tracking-tight">Your Cart</h1>
          
          {items.length === 0 ? (
             <div className="bg-white p-12 text-center rounded-3xl border border-gray-100 shadow-sm">
               <h2 className="text-xl text-gray-500 font-semibold mb-4">Your cart is currently empty.</h2>
               <Link href="/menu" className="inline-block px-8 py-3 bg-[var(--color-green-vibe-dark)] text-white rounded-full font-bold">Browse Menu</Link>
             </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4 p-4 md:p-6 bg-white rounded-3xl shadow-sm border border-gray-100 items-center transition hover:shadow-md">
                  <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-100">
                    <Image src={item.product.imageUrl || ""} alt={item.product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{item.product.name}</h3>
                        <p className="text-gray-500 text-sm">{item.product.category}</p>
                      </div>
                      <button onClick={() => removeItem(item.product.id)} className="text-red-400 hover:text-red-600 transition text-sm font-medium cursor-pointer">Remove</button>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-bold text-lg text-[var(--color-green-vibe-primary)]">₹{item.product.price}</span>
                      <div className="flex items-center space-x-4 bg-gray-50 px-4 py-1.5 rounded-full border border-gray-200">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="text-gray-500 hover:text-black font-semibold cursor-pointer">-</button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="text-gray-500 hover:text-black font-semibold cursor-pointer">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {items.length > 0 && (
            <div className="mt-8 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
               <h3 className="font-bold text-[var(--color-green-vibe-dark)] mb-3">Dietary Instructions</h3>
               <textarea rows={3} placeholder="E.g., No onions, extra dressing, allergic to peanuts..." className="w-full text-sm p-4 border border-gray-200 rounded-xl focus:ring-[var(--color-green-vibe-primary)] focus:border-[var(--color-green-vibe-primary)] outline-none resize-none"></textarea>
            </div>
          )}
        </div>
        
        <div className="lg:col-span-5">
           <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 mb-8 sticky top-24">
              <h3 className="text-xl font-bold text-[var(--color-green-vibe-dark)] mb-6">Order Summary</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Subtotal ({items.length} items)</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Delivery fee</span>
                  <span>{delivery === 0 ? "Free" : `₹${delivery}`}</span>
                </div>
                <div className="flex justify-between font-extrabold text-2xl pt-6 border-t border-gray-100 text-[var(--color-green-vibe-dark)]">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
           </div>
           
           {items.length > 0 && <PaymentForm total={total} />}
        </div>
      </main>
    </div>
  );
}
