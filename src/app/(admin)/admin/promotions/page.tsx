"use client";
import React, { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Search, Filter, Tag, Percent, Calendar, Copy, CheckCircle2 } from "lucide-react";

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

export default function PromotionsPage() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState<Promotion | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedCode, setCopiedCode] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const promotionsStr = localStorage.getItem('greenvibe_promotions');
    if (promotionsStr) {
      setPromotions(JSON.parse(promotionsStr));
    } else {
      setPromotions([
        { id: "p_1", code: "FRESH20", description: "20% off on first order", discountType: "percentage", discountValue: 20, minOrder: 300, maxUses: 1000, usedCount: 234, validFrom: "2026-01-01", validUntil: "2026-12-31", isActive: true },
        { id: "p_2", code: "HEALTH50", description: "₹50 flat discount", discountType: "fixed", discountValue: 50, minOrder: 400, maxUses: 500, usedCount: 156, validFrom: "2026-01-01", validUntil: "2026-06-30", isActive: true },
        { id: "p_3", code: "VIBE100", description: "₹100 off on orders above ₹800", discountType: "fixed", discountValue: 100, minOrder: 800, maxUses: 200, usedCount: 45, validFrom: "2026-03-01", validUntil: "2026-04-30", isActive: false },
      ]);
    }
    setIsLoaded(true);
  }, []);

  const savePromotions = (newPromotions: Promotion[]) => {
    setPromotions(newPromotions);
    localStorage.setItem('greenvibe_promotions', JSON.stringify(newPromotions));
  };

  const toggleActive = (id: string) => {
    const updated = promotions.map(p => p.id === id ? { ...p, isActive: !p.isActive } : p);
    savePromotions(updated);
  };

  const handleOpenAdd = () => {
    setEditingPromotion({
      id: "p_" + Date.now(),
      code: "",
      description: "",
      discountType: "percentage",
      discountValue: 10,
      minOrder: 0,
      maxUses: 100,
      usedCount: 0,
      validFrom: new Date().toISOString().split('T')[0],
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      isActive: true
    });
    setIsDrawerOpen(true);
  };

  const handleOpenEdit = (promotion: Promotion) => {
    setEditingPromotion({ ...promotion });
    setIsDrawerOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this promotion?")) {
      const updated = promotions.filter(p => p.id !== id);
      savePromotions(updated);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPromotion) return;
    
    const exists = promotions.find(p => p.id === editingPromotion.id);
    let updated: Promotion[];
    if (exists) {
      updated = promotions.map(p => p.id === editingPromotion.id ? editingPromotion : p);
    } else {
      updated = [...promotions, editingPromotion];
    }
    savePromotions(updated);
    setIsDrawerOpen(false);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2000);
  };

  const filteredPromotions = promotions.filter(p => 
    p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isLoaded) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div>
           <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Promotions & Coupons</h1>
           <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1 ml-1">Manage discount codes and promotional offers</p>
         </div>
         <button 
           onClick={handleOpenAdd}
           className="px-8 py-3 bg-gray-900 text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-lg flex items-center gap-2 transform active:scale-95"
         >
           <Plus className="w-4 h-4" /> Create New Offer
         </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
         <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by code or description..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 text-sm font-medium focus:ring-2 focus:ring-green-100 transition-all" 
            />
         </div>
      </div>

      {filteredPromotions.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Tag className="w-8 h-8 text-gray-300" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 uppercase italic mb-2">No Promotions Yet</h3>
          <p className="text-gray-400 font-medium mb-8">Create your first promotional offer.</p>
          <button onClick={handleOpenAdd} className="px-8 py-3 bg-[var(--color-green-vibe-primary)] text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-green-600 transition-all">
            Create Offer
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPromotions.map(promo => (
            <div key={promo.id} className={`bg-white p-8 rounded-[2.5rem] border transition-all hover:shadow-xl ${promo.isActive ? 'border-gray-100' : 'border-gray-200 opacity-60'}`}>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${promo.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                    <Percent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900 uppercase italic tracking-tight">{promo.code}</h3>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{promo.discountType === 'percentage' ? `${promo.discountValue}% OFF` : `₹${promo.discountValue} FLAT`}</p>
                  </div>
                </div>
                <button 
                  onClick={() => toggleActive(promo.id)}
                  className={`w-12 h-7 rounded-full transition-all ${promo.isActive ? 'bg-green-500' : 'bg-gray-200'}`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${promo.isActive ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              <p className="text-gray-500 font-medium text-sm mb-4">{promo.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded">Min: ₹{promo.minOrder}</span>
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded">Used: {promo.usedCount}/{promo.maxUses}</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
                <Calendar className="w-3 h-3" />
                {promo.validFrom} - {promo.validUntil}
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-50">
                <button 
                  onClick={() => copyCode(promo.code)}
                  className="flex-1 py-2 bg-gray-50 text-gray-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-100 transition-all flex items-center justify-center gap-1"
                >
                  {copiedCode === promo.code ? <CheckCircle2 className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedCode === promo.code ? 'Copied!' : 'Copy'}
                </button>
                <button 
                  onClick={() => handleOpenEdit(promo)}
                  className="p-2.5 rounded-xl bg-gray-50 text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-all"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDelete(promo.id)}
                  className="p-2.5 rounded-xl bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Drawer for Add/Edit */}
      {isDrawerOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 z-[998]" onClick={() => setIsDrawerOpen(false)} />
          <div className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white z-[999] shadow-2xl overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-gray-900 uppercase italic">
                  {editingPromotion?.code ? "Edit Offer" : "Create New Offer"}
                </h2>
                <button onClick={() => setIsDrawerOpen(false)} className="p-3 bg-gray-100 rounded-full text-gray-400 hover:bg-gray-200">✕</button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Coupon Code</label>
                  <input 
                    type="text" 
                    value={editingPromotion?.code || ""}
                    onChange={e => setEditingPromotion({...editingPromotion!, code: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '')})}
                    required
                    placeholder="e.g., SUMMER25"
                    className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-bold outline-none transition-all" 
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Description</label>
                  <input 
                    type="text" 
                    value={editingPromotion?.description || ""}
                    onChange={e => setEditingPromotion({...editingPromotion!, description: e.target.value})}
                    required
                    placeholder="Describe the offer..."
                    className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium outline-none transition-all" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Discount Type</label>
                    <select 
                      value={editingPromotion?.discountType || "percentage"}
                      onChange={e => setEditingPromotion({...editingPromotion!, discountType: e.target.value as "percentage" | "fixed"})}
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium outline-none cursor-pointer"
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed Amount (₹)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Discount Value</label>
                    <input 
                      type="number" 
                      value={editingPromotion?.discountValue || 0}
                      onChange={e => setEditingPromotion({...editingPromotion!, discountValue: parseInt(e.target.value)})}
                      required
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium outline-none transition-all" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Min Order (₹)</label>
                    <input 
                      type="number" 
                      value={editingPromotion?.minOrder || 0}
                      onChange={e => setEditingPromotion({...editingPromotion!, minOrder: parseInt(e.target.value)})}
                      required
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium outline-none transition-all" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Max Uses</label>
                    <input 
                      type="number" 
                      value={editingPromotion?.maxUses || 0}
                      onChange={e => setEditingPromotion({...editingPromotion!, maxUses: parseInt(e.target.value)})}
                      required
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium outline-none transition-all" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Valid From</label>
                    <input 
                      type="date" 
                      value={editingPromotion?.validFrom || ""}
                      onChange={e => setEditingPromotion({...editingPromotion!, validFrom: e.target.value})}
                      required
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium outline-none transition-all" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Valid Until</label>
                    <input 
                      type="date" 
                      value={editingPromotion?.validUntil || ""}
                      onChange={e => setEditingPromotion({...editingPromotion!, validUntil: e.target.value})}
                      required
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium outline-none transition-all" 
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-5 rounded-2xl border-2 border-gray-100 font-black uppercase tracking-widest text-gray-400 hover:bg-gray-50 transition-all">Cancel</button>
                  <button type="submit" className="flex-[2] py-5 rounded-2xl bg-[var(--color-green-vibe-dark)] text-white font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl">
                    {editingPromotion?.code ? "Update Offer" : "Create Offer"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}