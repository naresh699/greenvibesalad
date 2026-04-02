"use client";
import React, { useState, useEffect } from "react";
import { Navigation, MessageSquare, Star, CheckCircle2, Truck, Home as HomeIcon, Sparkles, Heart, RotateCcw } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store/useCartStore";
import { mockProducts, Product } from "@/lib/data/mockProducts";

interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
  items: string;
  isLive?: boolean;
}

export default function OrderHistoryPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isReorderPanelOpen, setIsReorderPanelOpen] = useState(false);
  const [reorderItems, setReorderItems] = useState<Order["items"]>("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [rating, setRating] = useState(0);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const { addItem, setIsOpen } = useCartStore();

  useEffect(() => {
    const ordersStr = localStorage.getItem('greenvibe_orders');
    if (ordersStr) {
      setOrders(JSON.parse(ordersStr));
    } else {
      setOrders([
        { id: "GV-8472", date: "Oct 24, 2026", total: 400, status: "Delivered", items: "Green Goddess Salad (1), Detox Green Juice (1)" },
        { id: "GV-8109", date: "Oct 20, 2026", total: 750, status: "Delivered", items: "Mediterranean Quinoa Bowl (1), Sweet Potato Harvest Bowl (1)" },
        { id: "GV-8591", date: "Today", total: 500, status: "Preparing", items: "Spicy Kale Caesar (1), Berry Glow Smoothie (1)", isLive: true }
      ]);
    }
  }, []);

  const handleOpenFeedback = (order: Order) => {
    setSelectedOrder(order);
    setRating(0);
    setFeedbackSubmitted(false);
    setIsFeedbackModalOpen(true);
  };

  const handleFeedbackSubmit = () => {
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setIsFeedbackModalOpen(false);
    }, 2500);
  };

  const handleReorder = (order: Order) => {
    setReorderItems(order.items);
    setIsReorderPanelOpen(true);
  };

  const addToCartFromReorder = () => {
    const productMap: Record<string, number> = {};
    
    reorderItems.split(", ").forEach(itemStr => {
      const match = itemStr.match(/^(.+?)\s*\((\d+)\)$/);
      if (match) {
        const name = match[1];
        const qty = parseInt(match[2]);
        const product = mockProducts.find(p => p.name === name);
        if (product) {
          for (let i = 0; i < qty; i++) {
            addItem(product);
          }
        }
      }
    });
    
    setIsReorderPanelOpen(false);
    setIsOpen(true);
  };

  const liveOrder = orders.find(o => o.isLive);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
       <div className="flex items-center justify-between">
         <div>
           <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Order History</h1>
           <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1 ml-1">Track active orders and reorder your favorites</p>
         </div>
       </div>

       {/* Active Live Order Tracking */}
       {liveOrder && (
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-[var(--color-green-vibe-primary)] relative overflow-hidden group"
         >
           <div className="absolute top-0 left-0 w-full h-1.5 bg-gray-50">
             <motion.div 
               animate={{ x: ["-100%", "100%"] }}
               transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
               className="h-full bg-[var(--color-green-vibe-primary)] w-1/2 shadow-[0_0_10px_var(--color-green-vibe-primary)]"
             ></motion.div>
           </div>
           <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
              <div>
                <span className="bg-green-100 text-green-800 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-green-200">Live Status</span>
                <h2 className="text-2xl font-black mt-3 text-gray-900 uppercase italic">Order #{liveOrder.id}</h2>
              </div>
              <button 
                onClick={() => setIsTrackingModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-[var(--color-green-vibe-dark)] text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-lg transform active:scale-95"
              >
                <Navigation className="w-4 h-4" /> Track on Map
              </button>
           </div>

           <div className="relative pt-4 pb-4">
              <div className="absolute left-0 top-1/2 -mt-1 w-full h-2 bg-gray-50 rounded-full"></div>
              <div className="absolute left-0 top-1/2 -mt-1 w-[45%] h-2 bg-[var(--color-green-vibe-primary)] rounded-full"></div>
              <div className="relative flex justify-between">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-green-vibe-primary)] text-white flex items-center justify-center font-bold relative z-10 shadow-lg ring-4 ring-white">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-black mt-3 text-[var(--color-green-vibe-dark)] uppercase tracking-tighter">Received</span>
                </div>
                <div className="flex flex-col items-center">
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-10 h-10 rounded-full bg-[var(--color-green-vibe-primary)] text-white flex items-center justify-center font-bold relative z-10 shadow-lg ring-4 ring-white"
                  >
                    🔪
                  </motion.div>
                  <span className="text-[10px] font-black mt-3 text-[var(--color-green-vibe-dark)] uppercase tracking-tighter">Preparing</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-50 text-gray-300 flex items-center justify-center font-bold relative z-10 border-4 border-white shadow-sm">
                    <Truck className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-black mt-3 text-gray-300 uppercase tracking-tighter">On Way</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-50 text-gray-300 flex items-center justify-center font-bold relative z-10 border-4 border-white shadow-sm">
                    <HomeIcon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-black mt-3 text-gray-300 uppercase tracking-tighter">Arrived</span>
                </div>
              </div>
           </div>
         </motion.div>
       )}

       {/* Past Orders */}
       <div className="space-y-6">
         <div className="flex items-center gap-4 mb-8">
           <h2 className="text-2xl font-black text-gray-900 tracking-tighter uppercase italic">Past Orders</h2>
           <div className="h-1 flex-1 bg-gray-100 rounded-full"></div>
         </div>
         
         {orders.filter(o => !o.isLive).length === 0 ? (
           <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100">
             <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
               <Heart className="w-8 h-8 text-gray-300" />
             </div>
             <h3 className="text-2xl font-black text-gray-900 uppercase italic mb-2">No Past Orders</h3>
             <p className="text-gray-400 font-medium mb-8">Your order history will appear here.</p>
             <button onClick={() => router.push('/menu')} className="px-8 py-3 bg-[var(--color-green-vibe-primary)] text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-green-600 transition-all">
               Browse Menu
             </button>
           </div>
         ) : (
           <div className="grid grid-cols-1 gap-6">
             {orders.filter(o => !o.isLive).map((order, idx) => (
               <motion.div 
                 key={order.id} 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: idx * 0.1 }}
                 className="bg-white p-8 rounded-[2rem] border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-8 hover:shadow-xl transition-all group"
               >
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="text-xl font-black text-gray-900 uppercase italic">#{order.id}</h3>
                      <span className="w-1.5 h-1.5 bg-gray-200 rounded-full"></span>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{order.date}</span>
                      <span className="bg-gray-50 text-gray-500 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest border border-gray-100">{order.status}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-500 mb-4 line-clamp-1">{order.items}</p>
                    <div className="flex items-center gap-6">
                      <span className="text-lg font-black text-gray-900 tracking-tight">₹{order.total}</span>
                      <button 
                        onClick={() => handleOpenFeedback(order)}
                        className="flex items-center gap-2 text-xs font-black text-[var(--color-green-vibe-primary)] uppercase tracking-widest hover:underline"
                      >
                        <MessageSquare className="w-4 h-4" /> Provide Feedback
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button 
                      onClick={() => {
                        const invoiceContent = `<!DOCTYPE html><html><head><title>Invoice - ${order.id}</title></head><body style="font-family: Arial, sans-serif; padding: 40px;"><h1>GREEN VIBE</h1><h2>Invoice: ${order.id}</h2><p>Date: ${order.date}</p><p>Items: ${order.items}</p><p>Total: ₹${order.total}</p></body></html>`;
                        const blob = new Blob([invoiceContent], { type: 'text/html' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `invoice-${order.id}.html`;
                        a.click();
                      }}
                      className="px-8 py-3 bg-white border-2 border-gray-100 rounded-full font-black text-[10px] text-gray-400 uppercase tracking-widest hover:border-gray-200 transition-all"
                    >
                      Download Invoice
                    </button>
                    <button 
                      onClick={() => handleReorder(order)}
                      className="px-8 py-3 bg-gray-900 text-white rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-lg transform active:scale-95 flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" /> Reorder
                    </button>
                  </div>
               </motion.div>
             ))}
           </div>
         )}
       </div>

       {/* Reorder Panel */}
       <AnimatePresence>
         {isReorderPanelOpen && (
           <>
             <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="fixed inset-0 bg-black/50 z-[998]"
               onClick={() => setIsReorderPanelOpen(false)}
             />
             <motion.div
               initial={{ x: "100%" }}
               animate={{ x: 0 }}
               exit={{ x: "100%" }}
               transition={{ type: "spring", damping: 25, stiffness: 200 }}
               className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white z-[999] shadow-2xl overflow-y-auto"
             >
               <div className="p-8">
                 <div className="flex items-center justify-between mb-8">
                   <h2 className="text-2xl font-black text-gray-900 uppercase italic">Quick Reorder</h2>
                   <button onClick={() => setIsReorderPanelOpen(false)} className="p-3 bg-gray-100 rounded-full text-gray-400 hover:bg-gray-200">
                     ✕
                   </button>
                 </div>

                 <div className="bg-gray-50 p-6 rounded-2xl mb-8">
                   <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">Items from Order</h3>
                   <div className="space-y-3">
                     {reorderItems.split(", ").map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-sm font-medium text-gray-700">
                         <CheckCircle2 className="w-4 h-4 text-green-500" />
                         {item}
                       </div>
                     ))}
                   </div>
                 </div>

                 <button 
                   onClick={addToCartFromReorder}
                   className="w-full py-5 bg-[var(--color-green-vibe-dark)] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl flex items-center justify-center gap-2"
                 >
                   Add All to Cart
                 </button>
               </div>
             </motion.div>
           </>
         )}
       </AnimatePresence>

       {/* Map Tracking Modal */}
       <Modal isOpen={isTrackingModalOpen} onClose={() => setIsTrackingModalOpen(false)}>
         <div className="flex flex-col h-[80vh]">
            <div className="relative flex-1 bg-gray-100 overflow-hidden rounded-t-[2.5rem]">
               <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center bg-white/90 backdrop-blur-md p-10 rounded-[3rem] border border-white shadow-2xl"
                  >
                    <Truck className="w-16 h-16 text-[var(--color-green-vibe-primary)] mx-auto mb-4 animate-bounce" />
                    <h3 className="text-2xl font-black text-gray-900 uppercase italic">Live Tracking</h3>
                    <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Courier: Amit Kumar • 🛵 4.9 ★</p>
                    <div className="mt-6 flex justify-center gap-8 text-left">
                      <div>
                        <p className="text-xs text-gray-400 uppercase">Distance</p>
                        <p className="text-lg font-black text-gray-900">2.4 km</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase">ETA</p>
                        <p className="text-lg font-black text-[var(--color-green-vibe-primary)]">12 mins</p>
                      </div>
                    </div>
                  </motion.div>
               </div>
            </div>
            <div className="p-8 md:p-12 bg-white">
               <div className="flex justify-between items-center mb-6">
                  <div>
                    <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-1">Estimated Arrival</h4>
                    <p className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">12:45 PM <span className="text-[var(--color-green-vibe-primary)]">(12 mins)</span></p>
                  </div>
                  <button className="bg-gray-50 p-4 rounded-full text-gray-400 hover:bg-gray-100 transition-all">
                    <HomeIcon className="w-6 h-6" />
                  </button>
               </div>
               <button onClick={() => setIsTrackingModalOpen(false)} className="w-full py-5 bg-[var(--color-green-vibe-dark)] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all">Close Tracker</button>
            </div>
         </div>
       </Modal>

       {/* Feedback Modal */}
       <Modal isOpen={isFeedbackModalOpen} onClose={() => setIsFeedbackModalOpen(false)}>
         <div className="p-10 md:p-16 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!feedbackSubmitted ? (
                <motion.div 
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div className="text-center">
                    <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic mb-2">Order Feedback</h2>
                    <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">How was your meal from Order #{selectedOrder?.id}?</p>
                  </div>

                  <div className="flex justify-center gap-4">
                    {[1,2,3,4,5].map(i => (
                      <button key={i} onClick={() => setRating(i)} className={`p-4 rounded-2xl transition-all transform hover:scale-110 active:scale-90 ${rating >= i ? 'bg-yellow-100 text-yellow-500' : 'bg-gray-50 text-gray-300 hover:bg-gray-100'}`}>
                        <Star className={`w-8 h-8 ${rating >= i ? 'fill-yellow-500' : ''}`} />
                      </button>
                    ))}
                  </div>

                  <div className="space-y-6">
                     <div className="space-y-2">
                        <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">What did you like?</label>
                        <div className="flex flex-wrap gap-2">
                          {["Taste", "Freshness", "Portion Size", "Packaging", "Speed"].map(tag => (
                            <button key={tag} className="px-4 py-2 rounded-full border-2 border-gray-100 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:border-[var(--color-green-vibe-primary)] hover:text-[var(--color-green-vibe-primary)] transition-all cursor-pointer">{tag}</button>
                          ))}
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Areas of improvement?</label>
                        <textarea 
                          placeholder="Tell us what we can do better..."
                          className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-6 text-sm focus:bg-white focus:border-[var(--color-green-vibe-primary)] outline-none transition-all resize-none h-32 font-medium"
                        />
                     </div>
                  </div>

                  <button 
                    onClick={handleFeedbackSubmit}
                    className="w-full py-5 bg-[var(--color-green-vibe-dark)] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl"
                  >
                    Submit Feedback
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <motion.div 
                    animate={{ rotate: [0, 10, -10, 10, 0] }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="w-24 h-24 bg-green-100 text-[var(--color-green-vibe-primary)] rounded-full flex items-center justify-center mx-auto mb-8"
                  >
                    <Heart className="w-12 h-12 fill-current" />
                  </motion.div>
                  <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic mb-4">Thanks for the Vibe!</h2>
                  <p className="text-gray-500 font-medium text-lg mb-8">Your feedback helps us grow stronger. Stay vibrant!</p>
                  <div className="flex justify-center gap-2">
                    <Sparkles className="text-yellow-400 w-5 h-5 animate-pulse" />
                    <Sparkles className="text-yellow-400 w-5 h-5 animate-bounce delay-75" />
                    <Sparkles className="text-yellow-400 w-5 h-5 animate-pulse delay-150" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
         </div>
       </Modal>
    </div>
  );
}