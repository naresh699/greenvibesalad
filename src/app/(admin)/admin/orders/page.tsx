"use client";
import React, { useState } from "react";
import { Clock, CheckCircle2, PlayCircle, MessageSquare, User, Package, ChevronRight } from "lucide-react";

export default function KitchenViewPage() {
  const [orders, setOrders] = useState([
    { id: "GV-8591", time: "10 mins ago", customer: "Priya Sharma", items: ["Spicy Kale Caesar (1)", "Berry Glow Smoothie (1)"], status: "Pending" },
    { id: "GV-8592", time: "2 mins ago", customer: "Rahul Verma", items: ["Green Goddess Salad (2)"], status: "Pending" },
    { id: "GV-8588", time: "25 mins ago", customer: "Anita Desai", items: ["Sweet Potato Harvest Bowl (1)"], status: "Preparing" },
  ]);

  const updateStatus = (id: string, newStatus: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "Pending": return { color: "orange", icon: <Clock className="w-4 h-4" />, next: "Preparing", nextLabel: "Start Preparing" };
      case "Preparing": return { color: "blue", icon: <PlayCircle className="w-4 h-4" />, next: "Completed", nextLabel: "Mark Done" };
      default: return { color: "green", icon: <CheckCircle2 className="w-4 h-4" />, next: null, nextLabel: "" };
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div>
           <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Kitchen View</h1>
           <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1 ml-1">Live order orchestration & fulfilment</p>
         </div>
         <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full border border-emerald-100">
           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
           <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Kitchen Live</span>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {["Pending", "Preparing", "Completed"].map(status => {
          const config = getStatusConfig(status);
          const filteredOrders = orders.filter(o => o.status === status);
          
          return (
            <div key={status} className="flex flex-col h-full">
               <div className="flex justify-between items-center mb-6 px-2">
                 <h2 className={`font-black uppercase italic tracking-tight flex items-center gap-2 text-${config.color}-600`}>
                    {config.icon} {status}
                 </h2>
                 <span className={`bg-${config.color}-50 text-${config.color}-600 text-[10px] font-black px-2.5 py-1 rounded-full border border-${config.color}-100`}>{filteredOrders.length}</span>
               </div>
               
               <div className="space-y-6 flex-1">
                 {filteredOrders.length === 0 ? (
                   <div className="h-32 border-2 border-dashed border-gray-100 rounded-[2rem] flex items-center justify-center">
                      <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">No {status} Orders</span>
                   </div>
                 ) : (
                   filteredOrders.map(order => (
                     <div key={order.id} className={`bg-white p-6 rounded-[2rem] border-2 shadow-sm transition-all hover:shadow-md ${status === 'Pending' ? 'border-orange-50' : status === 'Preparing' ? 'border-blue-50' : 'border-gray-50 opacity-60'}`}>
                       <div className="flex justify-between items-start mb-4">
                         <div>
                           <h3 className="text-lg font-black text-gray-900 uppercase italic">#{order.id}</h3>
                           <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{order.time}</p>
                         </div>
                         <button className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-[var(--color-green-vibe-primary)] transition-colors">
                           <MessageSquare className="w-4 h-4" />
                         </button>
                       </div>

                       <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-gray-50 rounded-xl">
                          <User className="w-3 h-3 text-gray-400" />
                          <span className="text-[10px] font-black text-gray-600 uppercase tracking-tight truncate">{order.customer}</span>
                       </div>

                       <ul className="space-y-2 mb-6">
                         {order.items.map((item, i) => (
                           <li key={i} className="flex items-center gap-2 text-xs font-bold text-gray-500">
                             <Package className="w-3 h-3 text-[var(--color-green-vibe-primary)]" />
                             {item}
                           </li>
                         ))}
                       </ul>

                       {config.next && (
                         <button 
                           onClick={() => updateStatus(order.id, config.next!)}
                           className={`w-full py-3 bg-${config.color}-500 text-white font-black uppercase text-[10px] tracking-widest rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-${config.color}-500/20`}
                         >
                           {config.nextLabel} <ChevronRight className="w-3 h-3" />
                         </button>
                       )}
                     </div>
                   ))
                 )}
               </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}
