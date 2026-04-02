"use client";
import { useState, useEffect } from "react";
import { MapPin, Home as HomeIcon, Briefcase, Trash2, Plus, Edit2, CheckCircle2 } from "lucide-react";
import Modal from "@/components/ui/Modal";

interface Address {
  id: string;
  type: "Home" | "Office" | "Other";
  address: string;
  isDefault: boolean;
}

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
}

export default function SavedAddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newAddr, setNewAddr] = useState({ type: "Home" as "Home" | "Office" | "Other", address: "" });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const userStr = localStorage.getItem('greenvibe_current_user');
    if (userStr) {
      const user: User = JSON.parse(userStr);
      setAddresses(user.addresses || []);
    }
    setIsLoaded(true);
  }, []);

  const saveToStorage = (newAddresses: Address[]) => {
    const userStr = localStorage.getItem('greenvibe_current_user');
    if (userStr) {
      const user: User = JSON.parse(userStr);
      user.addresses = newAddresses;
      localStorage.setItem('greenvibe_current_user', JSON.stringify(user));
    }
    
    const usersStr = localStorage.getItem('greenvibe_users');
    if (usersStr) {
      const users: User[] = JSON.parse(usersStr);
      const userIdx = users.findIndex(u => u.email === (userStr ? JSON.parse(userStr).email : ''));
      if (userIdx >= 0) {
        users[userIdx].addresses = newAddresses;
        localStorage.setItem('greenvibe_users', JSON.stringify(users));
      }
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAddr.address) {
      const newAddress: Address = {
        id: "addr_" + Date.now(),
        type: newAddr.type,
        address: newAddr.address,
        isDefault: addresses.length === 0
      };
      const updated = [...addresses, newAddress];
      setAddresses(updated);
      saveToStorage(updated);
      setIsAdding(false);
      setNewAddr({ type: "Home", address: "" });
    }
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId && newAddr.address) {
      const updated = addresses.map(a => 
        a.id === editingId ? { ...a, type: newAddr.type, address: newAddr.address } : a
      );
      setAddresses(updated);
      saveToStorage(updated);
      setEditingId(null);
      setNewAddr({ type: "Home", address: "" });
    }
  };

  const makeDefault = (id: string) => {
    const updated = addresses.map(a => ({ ...a, isDefault: a.id === id }));
    setAddresses(updated);
    saveToStorage(updated);
  };

  const deleteAddr = (id: string) => {
    if (confirm("Are you sure you want to delete this address?")) {
      const updated = addresses.filter(a => a.id !== id);
      setAddresses(updated);
      saveToStorage(updated);
    }
  };

  const openEdit = (addr: Address) => {
    setEditingId(addr.id);
    setNewAddr({ type: addr.type as "Home" | "Office" | "Other", address: addr.address });
    setIsAdding(true);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "Home": return <HomeIcon className="w-6 h-6" />;
      case "Office": return <Briefcase className="w-6 h-6" />;
      default: return <MapPin className="w-6 h-6" />;
    }
  };

  if (!isLoaded) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div>
           <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Saved Addresses</h1>
           <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1 ml-1">Manage your delivery locations</p>
         </div>
         <button 
           onClick={() => { setEditingId(null); setNewAddr({ type: "Home", address: "" }); setIsAdding(true); }} 
           className="px-8 py-3 bg-[var(--color-green-vibe-dark)] text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-lg flex items-center gap-2 transform active:scale-95"
         >
           <Plus className="w-4 h-4" /> Add New Address
         </button>
      </div>

      {addresses.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin className="w-8 h-8 text-gray-300" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 uppercase italic mb-2">No Addresses Yet</h3>
          <p className="text-gray-400 font-medium mb-8">Add your first delivery address to get started.</p>
          <button 
            onClick={() => setIsAdding(true)}
            className="px-8 py-3 bg-[var(--color-green-vibe-primary)] text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-green-600 transition-all"
          >
            Add Address
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addresses.map(addr => (
            <div key={addr.id} className={`bg-white p-8 rounded-[2.5rem] relative transition-all ${addr.isDefault ? 'ring-4 ring-green-100 border-2 border-[var(--color-green-vibe-primary)] shadow-xl' : 'border border-gray-100 hover:shadow-xl shadow-sm'}`}>
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${addr.isDefault ? 'bg-[var(--color-green-vibe-primary)] text-white' : 'bg-gray-50 text-gray-400'}`}>
                  {getIcon(addr.type)}
                </div>
                <div>
                  <h3 className="text-xl font-black text-gray-900 uppercase italic tracking-tight">{addr.type}</h3>
                  {addr.isDefault && (
                    <span className="bg-green-100 text-green-700 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest border border-green-200 flex items-center gap-1 mt-1 w-fit">
                      <CheckCircle2 className="w-3 h-3" /> Default Delivery
                    </span>
                  )}
                </div>
              </div>
              
              <p className="text-gray-500 font-medium text-sm leading-relaxed mb-8">{addr.address}</p>
              
              <div className="flex gap-4 items-center pt-6 border-t border-gray-50">
                <button onClick={() => openEdit(addr)} className="p-3 rounded-full bg-gray-50 text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-all">
                  <Edit2 className="w-5 h-5" />
                </button>
                {!addr.isDefault && (
                  <button onClick={() => makeDefault(addr.id)} className="text-[10px] font-black uppercase tracking-widest text-[var(--color-green-vibe-primary)] hover:underline transition-all">Set as Default</button>
                )}
                <button onClick={() => deleteAddr(addr.id)} className="ml-auto p-3 rounded-full bg-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-sm active:scale-90">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={isAdding} onClose={() => { setIsAdding(false); setEditingId(null); }}>
        <div className="p-10 md:p-16">
           <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic mb-8">
             {editingId ? "Edit Address" : "Add New Address"}
           </h2>
           
           <form onSubmit={editingId ? handleEdit : handleAdd} className="space-y-8">
              <div className="space-y-3">
                 <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Label Type</label>
                 <div className="grid grid-cols-3 gap-4">
                   {[
                     { id: 'Home', label: 'Home', icon: <HomeIcon className="w-5 h-5" /> },
                     { id: 'Office', label: 'Office', icon: <Briefcase className="w-5 h-5" /> },
                     { id: 'Other', label: 'Other', icon: <MapPin className="w-5 h-5" /> }
                   ].map(type => (
                     <button 
                       key={type.id} 
                       type="button"
                       onClick={() => setNewAddr({...newAddr, type: type.id as any})}
                       className={`p-6 rounded-2xl flex flex-col items-center gap-3 transition-all border-2 ${newAddr.type === type.id ? 'border-[var(--color-green-vibe-primary)] bg-green-50 text-[var(--color-green-vibe-dark)] shadow-md' : 'border-gray-50 bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
                     >
                       {type.icon}
                       <span className="text-[10px] font-black uppercase tracking-widest">{type.label}</span>
                     </button>
                   ))}
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Complete Address</label>
                 <textarea 
                   value={newAddr.address} 
                   onChange={e => setNewAddr({...newAddr, address: e.target.value})} 
                   required 
                   placeholder="Flat/House No., Building, Street, Area, City, Pincode" 
                   className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-6 text-sm font-medium transition-all outline-none resize-none h-32"
                 />
              </div>

              <div className="flex gap-4 pt-4">
                 <button type="button" onClick={() => { setIsAdding(false); setEditingId(null); }} className="flex-1 py-5 rounded-2xl border-2 border-gray-100 font-black uppercase tracking-widest text-gray-400 hover:bg-gray-50 transition-all">Cancel</button>
                 <button type="submit" className="flex-[2] py-5 rounded-2xl bg-[var(--color-green-vibe-dark)] text-white font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl">
                   {editingId ? "Update Address" : "Save Address"}
                 </button>
              </div>
           </form>
        </div>
      </Modal>
    </div>
  )
}