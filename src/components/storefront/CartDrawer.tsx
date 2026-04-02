"use client";
import { useCartStore } from "@/lib/store/useCartStore";
import { X, Minus, Plus, ShoppingBag, Ticket, Trash2, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Promotion {
  id: string;
  code: string;
  description: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrder: number;
  maxUses: number;
  usedCount: number;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
}

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, getSubtotal } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<Promotion | null>(null);
  const [promoError, setPromoError] = useState("");
  const router = useRouter();

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const savedPromo = localStorage.getItem('greenvibe_applied_promo');
    if (savedPromo) {
      setAppliedPromo(JSON.parse(savedPromo));
    }
  }, [isOpen]);

  if (!mounted) return null;

  const subtotal = getSubtotal();
  const promoDiscount = appliedPromo 
    ? appliedPromo.discountType === 'percentage' 
      ? subtotal * (appliedPromo.discountValue / 100)
      : appliedPromo.discountValue
    : 0;
  const delivery = subtotal - promoDiscount > 500 ? 0 : 50;
  const total = subtotal + delivery - promoDiscount;

  const applyPromo = () => {
    setPromoError("");
    const promotionsStr = localStorage.getItem('greenvibe_promotions');
    const promotions: Promotion[] = promotionsStr ? JSON.parse(promotionsStr) : [];
    
    const promo = promotions.find(p => 
      p.code === promoCode.toUpperCase() && 
      p.isActive &&
      new Date(p.validFrom) <= new Date() &&
      new Date(p.validUntil) >= new Date() &&
      p.usedCount < p.maxUses
    );

    if (!promo) {
      setPromoError("Invalid or expired promo code");
      return;
    }

    if (subtotal < promo.minOrder) {
      setPromoError(`Minimum order ₹${promo.minOrder} required`);
      return;
    }

    setAppliedPromo(promo);
    localStorage.setItem('greenvibe_applied_promo', JSON.stringify(promo));
    setPromoCode("");
  };

  const removePromo = () => {
    setAppliedPromo(null);
    localStorage.removeItem('greenvibe_applied_promo');
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[998] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white z-[999] shadow-2xl transform transition-transform duration-500 ease-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tighter uppercase italic flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-[var(--color-green-vibe-primary)]" /> My Basket
            </h2>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">{itemCount} items selected</p>
          </div>
          <button 
            onClick={() => setIsOpen(false)} 
            className="p-3 bg-gray-50 rounded-full text-gray-400 hover:bg-gray-100 transition-all active:scale-90"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 hide-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-10 h-10 text-gray-200" />
              </div>
              <h3 className="text-xl font-black text-gray-900 uppercase italic mb-2 tracking-tight">Your basket is empty</h3>
              <p className="text-sm text-gray-400 font-medium max-w-[200px] mx-auto mb-8">Looks like you haven&apos;t added any fresh vibes yet.</p>
              <button 
                onClick={() => setIsOpen(false)}
                className="px-10 py-4 bg-[var(--color-green-vibe-dark)] text-white rounded-full font-black uppercase text-xs tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-lg"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-6 p-2 group">
                  <div className="relative w-24 h-24 rounded-3xl overflow-hidden shadow-md flex-shrink-0 border border-gray-50">
                    <Image src={item.product.imageUrl} alt={item.product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col py-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-black text-sm text-gray-900 uppercase italic tracking-tight leading-tight">{item.product.name}</h4>
                      <button 
                        onClick={() => removeItem(item.product.id)} 
                        className="text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-auto">{item.product.category}</p>
                    
                    <div className="flex justify-between items-center mt-4">
                      <span className="font-black text-gray-900 text-lg tracking-tight">₹{item.product.price}</span>
                      <div className="flex items-center gap-4 bg-gray-50 rounded-full px-3 py-1.5 border border-gray-100">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)} 
                          className="p-1 hover:bg-white rounded-full text-gray-400 hover:text-gray-900 transition-all shadow-sm"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-black text-gray-900 w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)} 
                          className="p-1 hover:bg-white rounded-full text-gray-400 hover:text-gray-900 transition-all shadow-sm"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-100 p-8 bg-white space-y-6">
            <div className="space-y-4">
              {appliedPromo ? (
                <div className="flex items-center justify-between bg-green-50 rounded-2xl p-4 border border-green-200">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-xs font-black text-green-700 uppercase tracking-widest">{appliedPromo.code}</p>
                      <p className="text-[10px] text-green-600">{appliedPromo.description}</p>
                    </div>
                  </div>
                  <button onClick={removePromo} className="text-green-600 hover:text-green-800">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-4 border border-gray-100 group focus-within:border-[var(--color-green-vibe-primary)] transition-all">
                  <Ticket className="w-5 h-5 text-gray-400 group-focus-within:text-[var(--color-green-vibe-primary)]" />
                  <input 
                    type="text" 
                    placeholder="ENTER PROMO CODE" 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    className="flex-1 bg-transparent text-xs font-black tracking-widest outline-none border-none p-0 placeholder:text-gray-300" 
                  />
                  <button onClick={applyPromo} className="text-[10px] font-black text-[var(--color-green-vibe-primary)] uppercase tracking-widest hover:underline">Apply</button>
                </div>
              )}
              {promoError && <p className="text-xs text-red-500 font-medium">{promoError}</p>}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-xs font-black uppercase tracking-widest">Subtotal</span>
                <span className="font-bold">₹{subtotal}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between items-center text-green-600">
                  <span className="text-xs font-black uppercase tracking-widest">Discount</span>
                  <span className="font-bold">-₹{promoDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-xs font-black uppercase tracking-widest">Delivery Fee</span>
                <span className="font-bold text-green-500">{subtotal - promoDiscount > 500 ? 'FREE' : '₹50'}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-gray-50">
                <span className="text-lg font-black text-gray-900 uppercase italic tracking-tighter">Total Amount</span>
                <span className="text-3xl font-black text-gray-900 tracking-tighter">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={() => {
                setIsOpen(false);
                router.push('/checkout');
              }}
              className="w-full py-5 bg-[var(--color-green-vibe-dark)] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl shadow-[var(--color-green-vibe-primary-light)] transform active:scale-95"
            >
              Secure Checkout
            </button>
          </div>
        )}
      </div>
      
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
