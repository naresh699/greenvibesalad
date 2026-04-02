"use client";
import { useState } from "react";
import { CreditCard, Smartphone, Wallet, Banknote, Trash2, CheckCircle2, Plus } from "lucide-react";
import Modal from "@/components/ui/Modal";

export default function PaymentsPage() {
  const [methods, setMethods] = useState([
    { id: 1, type: "UPI", label: "phonepe@ybl", isDefault: true, icon: <Smartphone className="w-6 h-6" /> },
    { id: 2, type: "Card", label: "Visa ending in 4829", isDefault: false, icon: <CreditCard className="w-6 h-6" /> }
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newMethodType, setNewMethodType] = useState<string>("UPI");
  const [newLabel, setNewLabel] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if(newLabel) {
       const icon = newMethodType === "UPI" ? <Smartphone className="w-6 h-6" /> : 
                    newMethodType === "Card" ? <CreditCard className="w-6 h-6" /> :
                    newMethodType === "Monthly" ? <Wallet className="w-6 h-6" /> : <Banknote className="w-6 h-6" />;
       
       setMethods([...methods, { 
         id: Date.now(), 
         type: newMethodType, 
         label: newLabel, 
         isDefault: false,
         icon
       }]);
       setIsAdding(false);
       setNewLabel("");
    }
  };

  const makeDefault = (id: number) => {
    setMethods(prev => prev.map(m => ({ ...m, isDefault: m.id === id })));
  };

  const deleteMethod = (id: number) => {
    if (confirm("Are you sure you want to delete this payment method?")) {
      setMethods(prev => prev.filter(m => m.id !== id));
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div>
           <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Payment Methods</h1>
           <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1 ml-1">Setup your default payment option</p>
         </div>
         <button onClick={() => setIsAdding(true)} className="px-8 py-3 bg-[var(--color-green-vibe-dark)] text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-lg flex items-center gap-2 transform active:scale-95">
           <Plus className="w-4 h-4" /> Add New Method
         </button>
      </div>

       <div className="grid grid-cols-1 gap-6">
         {methods.map(method => (
           <div key={method.id} className={`bg-white p-8 rounded-[2rem] flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all ${method.isDefault ? 'ring-4 ring-[var(--color-green-vibe-primary-light)] border-2 border-[var(--color-green-vibe-primary)]' : 'border border-gray-100 hover:shadow-xl shadow-sm'}`}>
             <div className="flex items-center gap-6">
               <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${method.isDefault ? 'bg-[var(--color-green-vibe-primary)] text-white' : 'bg-gray-50 text-gray-400'}`}>
                 {method.icon}
               </div>
               <div>
                 <div className="flex items-center gap-3 mb-1">
                   <h3 className="text-xl font-black text-gray-900 uppercase italic tracking-tight">{method.type}</h3>
                   {method.isDefault && (
                     <span className="bg-green-100 text-green-700 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest border border-green-200">Primary</span>
                   )}
                 </div>
                 <p className="text-sm font-bold text-gray-400 font-mono">{method.label}</p>
               </div>
             </div>
             <div className="flex items-center gap-4">
               {!method.isDefault && (
                 <button onClick={() => makeDefault(method.id)} className="px-6 py-2 rounded-full border-2 border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:border-[var(--color-green-vibe-primary)] hover:text-[var(--color-green-vibe-primary)] transition-all">
                   Set Default
                 </button>
               )}
               <button onClick={() => deleteMethod(method.id)} className="p-3 rounded-full bg-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-sm active:scale-90">
                 <Trash2 className="w-5 h-5" />
               </button>
             </div>
           </div>
         ))}
       </div>

       {/* Quick Tips */}
       <div className="bg-blue-50/50 p-8 rounded-[2rem] border border-blue-100">
          <h4 className="text-sm font-black text-blue-900 uppercase tracking-widest mb-2 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Secure Payments
          </h4>
          <p className="text-blue-800/70 text-sm font-medium leading-relaxed">Your payment information is encrypted and stored securely. We support all major UPI providers, credit/debit cards, and corporate top-up plans.</p>
       </div>

       {/* Add Method Modal */}
       <Modal isOpen={isAdding} onClose={() => setIsAdding(false)}>
         <div className="p-10 md:p-16">
            <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic mb-8">Add Payment Method</h2>
            
            <form onSubmit={handleAdd} className="space-y-8">
               <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Select Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { id: 'UPI', label: 'UPI', icon: <Smartphone className="w-5 h-5" /> },
                      { id: 'Card', label: 'Card', icon: <CreditCard className="w-5 h-5" /> },
                      { id: 'Cash', label: 'Cash', icon: <Banknote className="w-5 h-5" /> },
                      { id: 'Monthly', label: 'Monthly', icon: <Wallet className="w-5 h-5" /> }
                    ].map(type => (
                      <button 
                        key={type.id} 
                        type="button"
                        onClick={() => setNewMethodType(type.id)}
                        className={`p-6 rounded-2xl flex flex-col items-center gap-3 transition-all border-2 ${newMethodType === type.id ? 'border-[var(--color-green-vibe-primary)] bg-[var(--color-green-vibe-primary-light)] text-[var(--color-green-vibe-dark)] shadow-md' : 'border-gray-50 bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
                      >
                        {type.icon}
                        <span className="text-[10px] font-black uppercase tracking-widest">{type.label}</span>
                      </button>
                    ))}
                  </div>
               </div>

               <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
                    {newMethodType === 'UPI' ? 'UPI ID (VPA)' : newMethodType === 'Card' ? 'Card Number' : 'Reference Label'}
                  </label>
                  <input 
                    type="text" 
                    value={newLabel} 
                    onChange={e => setNewLabel(e.target.value)} 
                    required 
                    placeholder={newMethodType === 'UPI' ? 'example@upi' : 'xxxx xxxx xxxx xxxx'} 
                    className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium transition-all outline-none"
                  />
               </div>

               <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsAdding(false)} className="flex-1 py-5 rounded-2xl border-2 border-gray-100 font-black uppercase tracking-widest text-gray-400 hover:bg-gray-50 transition-all">Cancel</button>
                  <button type="submit" className="flex-[2] py-5 rounded-2xl bg-[var(--color-green-vibe-dark)] text-white font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl">Save Method</button>
               </div>
            </form>
         </div>
       </Modal>
    </div>
  )
}
