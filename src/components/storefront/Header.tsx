"use client";
import Link from "next/link";
import { User, Calendar, Menu as MenuIcon, ShoppingBag, MapPin, ChevronDown, Navigation, Clock, CheckCircle2, X } from "lucide-react";
import { useCartStore } from "@/lib/store/useCartStore";
import { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const { items, setIsOpen } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState("Select Location");
  const [scheduledTime, setScheduledTime] = useState<string | null>(null);
  const [isLocating, setIsSubmittingLocation] = useState(false);
  const [postalCode, setPostalCode] = useState("");
  const [isPostalCodeSubmitted, setIsPostalCodeSubmitted] = useState(false);
  const [fetchedLocationName, setFetchedLocationName] = useState("");
  const [isScheduleSubmitted, setIsScheduleSubmitted] = useState(false);
  const [user, setUser] = useState<{name: string; email: string} | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    setMounted(true);
    const userStr = localStorage.getItem('greenvibe_current_user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  const handleShareLocation = () => {
    setIsSubmittingLocation(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(() => {
        // Mock reverse geocoding
        setDeliveryLocation("Vasant Kunj, DL");
        setIsSubmittingLocation(false);
        setTimeout(() => setIsAddressModalOpen(false), 800);
      }, () => {
        alert("Location access denied. Please select manually.");
        setIsSubmittingLocation(false);
      });
    }
  };

  const postalCodes = ["110070 (Vasant Kunj)", "110021 (Chanakyapuri)", "122002 (DLF Phase 2)", "110048 (Greater Kailash)"];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm font-sans">
      <div className="bg-[var(--color-green-vibe-dark)] text-white text-[10px] md:text-xs font-bold py-2 text-center uppercase tracking-widest overflow-hidden relative">
          <motion.div 
            animate={{ x: ["100%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            className="whitespace-nowrap"
          >
           Free delivery on all orders above ₹500 across India 🌿 • Eat Clean, Live Vibrant • Fresh Organic Salads Delivered in 30 Mins 🥗
         </motion.div>
      </div>
      <div className="px-4 md:px-6 h-20 flex items-center justify-between">
        
        {/* Left Links */}
        <div className="hidden lg:flex items-center space-x-8 text-sm font-black text-gray-700 uppercase tracking-tight">
          <Link href="/menu" className="hover:text-[var(--color-green-vibe-primary)] transition">Our Menu</Link>
          <Link href="/articles" className="hover:text-[var(--color-green-vibe-primary)] transition">Articles</Link>
          <Link href="/about" className="hover:text-[var(--color-green-vibe-primary)] transition">About Us</Link>
          <Link href="/contact" className="hover:text-[var(--color-green-vibe-primary)] transition">Contact</Link>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden flex items-center">
          <button 
            onClick={() => setIsMobileMenuOpen(true)} 
            className="text-gray-700 p-2"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Center Logo */}
        <div className="flex-1 lg:flex-none text-center">
          <Link href="/" className="text-2xl md:text-4xl font-black tracking-tighter text-[var(--color-green-vibe-dark)] italic">
            GREEN VIBE
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-3 md:space-x-6">
          <button 
            onClick={() => setIsAddressModalOpen(true)}
            className="hidden md:flex items-center gap-1.5 text-xs font-black text-gray-700 hover:text-[var(--color-green-vibe-primary)] transition uppercase tracking-wider"
          >
            <MapPin className="w-4 h-4 text-[var(--color-green-vibe-primary)]" /> 
            <span>Deliver to <span className="underline decoration-2 underline-offset-4 decoration-[var(--color-green-vibe-primary)]">{deliveryLocation}</span></span>
            <ChevronDown className="w-3 h-3" />
          </button>

          <button 
            onClick={() => setIsScheduleModalOpen(true)}
            className={`hidden md:flex items-center gap-2 px-5 py-2.5 border-2 rounded-full text-xs font-black uppercase tracking-widest transition-all shadow-sm ${scheduledTime ? 'bg-green-50 border-green-200 text-green-700' : 'bg-yellow-50 text-yellow-800 border-yellow-100 hover:bg-yellow-100'}`}
          >
             {scheduledTime ? <CheckCircle2 className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
             {scheduledTime ? `Set: ${scheduledTime}` : 'Schedule'}
          </button>

          <Link 
            href={user ? "/dashboard" : "/login"}
            className="text-gray-700 hover:text-[var(--color-green-vibe-primary)] transition p-2 bg-gray-50 rounded-full flex items-center gap-2"
          >
            <User className="w-5 h-5" />
            {user && <span className="text-xs font-bold uppercase">{user.name.split(' ')[0]}</span>}
          </Link>
          
          <button 
            onClick={() => setIsOpen(true)}
            className="group flex items-center gap-2 bg-[var(--color-green-vibe-dark)] text-white px-5 py-2.5 rounded-full font-black shadow-lg hover:bg-[var(--color-green-vibe-primary)] transition-all transform hover:scale-105 active:scale-95"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {mounted && items.length > 0 && (
                <span className="absolute -top-3 -right-3 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-[var(--color-green-vibe-dark)] group-hover:border-[var(--color-green-vibe-primary)] transition-colors">
                  {itemCount}
                </span>
              )}
            </div>
            <span className="text-xs uppercase tracking-widest hidden sm:inline">Cart</span>
          </button>
        </div>
      </div>

      {/* Address Selection Drawer */}
      <>
        <div 
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[998] transition-opacity duration-500 ${isAddressModalOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          onClick={() => setIsAddressModalOpen(false)}
        />
        <div 
          className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white z-[999] shadow-2xl transform transition-transform duration-500 ease-out flex flex-col overflow-y-auto ${isAddressModalOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="p-8 md:p-10 text-center relative flex-1">
            <button onClick={() => setIsAddressModalOpen(false)} className="absolute top-6 right-6 p-2 bg-gray-50 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="w-20 h-20 bg-green-50 text-[var(--color-green-vibe-primary)] rounded-3xl flex items-center justify-center mx-auto mb-8 rotate-3 mt-8">
              <MapPin className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-4 uppercase italic tracking-tighter">Delivery Zone</h2>
            <p className="text-gray-500 mb-10 font-medium text-sm">Select your delivery zone or share your live location for the fastest delivery.</p>
            
            <div className="max-w-md mx-auto space-y-6">
              <button 
                onClick={handleShareLocation}
                disabled={isLocating}
                className="w-full flex items-center justify-center gap-3 bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-black transition-all shadow-md disabled:opacity-70 group"
              >
                {isLocating ? (
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <><Navigation className="w-5 h-5 group-hover:animate-pulse" /> Share Live Location</>
                )}
              </button>

              <div className="flex items-center gap-4 py-2">
                 <div className="h-[1px] flex-1 bg-gray-100"></div>
                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">OR ENTER POSTAL CODE</span>
                 <div className="h-[1px] flex-1 bg-gray-100"></div>
              </div>

              {!isPostalCodeSubmitted ? (
                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Enter Pincode (e.g. 110070)"
                    maxLength={6}
                    value={postalCode}
                    className="w-full bg-gray-50 border-2 border-gray-200 focus:border-[var(--color-green-vibe-primary)] focus:bg-white rounded-xl p-4 text-center text-lg font-bold outline-none transition-all"
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^0-9]/g, '');
                      setPostalCode(val);
                    }}
                  />
                  <button 
                    disabled={postalCode.length !== 6}
                    onClick={() => {
                      setIsPostalCodeSubmitted(true);
                      setFetchedLocationName(`Vasant Kunj, ${postalCode}`); // mock fetch result
                    }}
                    className="w-full bg-[var(--color-green-vibe-primary)] text-white py-4 rounded-xl font-bold hover:bg-green-600 transition-all shadow-md disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none uppercase tracking-widest"
                  >
                    Submit
                  </button>
                </div>
              ) : (
                <div className="bg-green-50 border-2 border-[var(--color-green-vibe-primary)] p-6 rounded-2xl animate-in fade-in zoom-in duration-300">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3">
                     <CheckCircle2 className="w-6 h-6 text-[var(--color-green-vibe-primary)]" />
                  </div>
                  <h3 className="font-black text-gray-900 mb-1 text-lg">Location Found</h3>
                  <p className="text-gray-600 font-medium text-sm mb-6 pb-6 border-b border-green-200">{fetchedLocationName}</p>
                  
                  <button 
                    onClick={() => {
                      setDeliveryLocation(fetchedLocationName);
                      setIsAddressModalOpen(false);
                      setTimeout(() => {
                        setIsPostalCodeSubmitted(false);
                        setPostalCode("");
                      }, 500); // reset after drawer closes
                    }}
                    className="w-full bg-[var(--color-green-vibe-dark)] text-white py-4 rounded-xl font-bold hover:bg-black transition-all shadow-md uppercase tracking-widest"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </>

      {/* Schedule Order Drawer */}
      <>
        <div 
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[998] transition-opacity duration-500 ${isScheduleModalOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          onClick={() => setIsScheduleModalOpen(false)}
        />
        <div 
          className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white z-[999] shadow-2xl transform transition-transform duration-500 ease-out flex flex-col overflow-y-auto ${isScheduleModalOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          {isScheduleSubmitted ? (
            <div className="p-10 flex flex-col items-center justify-center h-full text-center bg-white animate-in slide-in-from-right duration-300">
               <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
                 <CheckCircle2 className="w-12 h-12 text-[var(--color-green-vibe-primary)]" />
               </div>
               <h2 className="text-3xl font-black text-gray-900 mb-4 uppercase italic tracking-tighter">Thanks!</h2>
               <p className="text-gray-500 font-medium mb-10">Your order will be prepared and delivered at {scheduledTime}.</p>
               <button 
                 onClick={() => {
                   setIsScheduleModalOpen(false);
                   setTimeout(() => setIsScheduleSubmitted(false), 500);
                 }}
                 className="w-full bg-[var(--color-green-vibe-dark)] text-white py-4 rounded-xl font-bold tracking-widest uppercase hover:bg-black transition-all shadow-xl"
               >
                 Close
               </button>
            </div>
          ) : (
            <div className="p-8 md:p-10 flex-1">
              <div className="flex items-center justify-between mb-8 mt-4">
                <h2 className="text-2xl font-black tracking-tighter italic uppercase text-[var(--color-green-vibe-dark)]">Schedule order</h2>
                <button onClick={() => setIsScheduleModalOpen(false)} className="p-2 bg-gray-50 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              
              <div className="mb-8">
                <h3 className="text-sm text-gray-500 mb-4 font-bold uppercase tracking-widest">Select date</h3>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
                  {["Today", "Tomorrow, Apr 3", "Apr 4, Thu", "Apr 5, Fri"].map((date, idx) => (
                    <button 
                      key={idx}
                      className={`flex-shrink-0 px-5 py-3 border rounded-xl text-sm font-bold transition-all snap-start ${idx === 0 ? 'border-[var(--color-green-vibe-primary)] bg-green-50/50 text-[#1a3826] border-2 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <h3 className="text-sm text-gray-500 mb-4 font-bold uppercase tracking-widest">Select time</h3>
                <div className="border border-gray-200 rounded-2xl overflow-hidden max-h-[300px] overflow-y-auto scrollbar-hide shadow-inner">
                  {["07:00 AM - 07:30 AM", "07:30 AM - 08:00 AM", "08:00 AM - 08:30 AM", "08:30 AM - 09:00 AM", "09:00 AM - 09:30 AM", "09:30 AM - 10:00 AM"].map((time, idx) => (
                    <label key={idx} className={`flex items-center justify-between p-5 cursor-pointer transition-colors ${idx !== 5 ? 'border-b border-gray-100' : ''} ${scheduledTime === time ? 'bg-green-50/30' : 'hover:bg-gray-50'}`}>
                      <span className={`text-sm font-bold ${scheduledTime === time ? 'text-[#1a3826]' : 'text-gray-600'}`}>{time}</span>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${scheduledTime === time ? 'border-[var(--color-green-vibe-primary)] bg-green-50' : 'border-gray-300'}`}>
                        {scheduledTime === time && <div className="w-3 h-3 rounded-full bg-[var(--color-green-vibe-primary)] shadow-sm" />}
                      </div>
                      <input 
                        type="radio" 
                        name="schedule_time" 
                        className="hidden" 
                        checked={scheduledTime === time}
                        onChange={() => setScheduledTime(time)}
                      />
                    </label>
                  ))}
                </div>
              </div>

              <button 
                disabled={!scheduledTime}
                onClick={() => setIsScheduleSubmitted(true)}
                className="w-full bg-[var(--color-green-vibe-primary)] text-white py-5 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-green-600 transition-all shadow-xl disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none"
              >
                Order for later
              </button>
            </div>
          )}
        </div>
      </>

      {/* Mobile Menu Slide Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[998]"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-72 bg-white z-[999] shadow-2xl overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <span className="text-xl font-black italic text-[var(--color-green-vibe-dark)]">GREEN VIBE</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-500">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="p-4 space-y-2">
                <Link 
                  href="/" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-green-50 font-bold text-gray-700"
                >
                  Home
                </Link>
                <Link 
                  href="/menu" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-green-50 font-bold text-gray-700"
                >
                  Our Menu
                </Link>
                <Link 
                  href="/articles" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-green-50 font-bold text-gray-700"
                >
                  Articles
                </Link>
                <Link 
                  href="/about" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-green-50 font-bold text-gray-700"
                >
                  About Us
                </Link>
                <Link 
                  href="/contact" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-green-50 font-bold text-gray-700"
                >
                  Contact
                </Link>
                <Link 
                  href="/bulk-order" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-green-50 font-bold text-gray-700"
                >
                  Bulk Orders
                </Link>
                <div className="pt-4 border-t border-gray-100 mt-4">
                  {user ? (
                    <Link 
                      href="/dashboard" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-xl hover:bg-green-50 font-bold text-gray-700"
                    >
                      My Account ({user.name})
                    </Link>
                  ) : (
                    <Link 
                      href="/login" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-xl bg-[var(--color-green-vibe-dark)] text-white font-bold text-center"
                    >
                      Sign In
                    </Link>
                  )}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
