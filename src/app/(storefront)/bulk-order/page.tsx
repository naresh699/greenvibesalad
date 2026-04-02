"use client";
import { useState } from "react";
import { ArrowRight, Utensils, Users, Calendar, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function BulkOrderPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-[var(--color-green-vibe-dark)] text-white py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1920&q=80"
            alt="Bulk order healthy food spread"
            fill
            className="object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-green-vibe-dark)] via-[var(--color-green-vibe-dark)]/90 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-6">
            Go Big on <span className="text-[var(--color-green-vibe-primary)]">Greens</span>
          </h1>
          <p className="text-xl md:text-2xl text-green-100 font-medium max-w-2xl mx-auto">
            Corporate events, parties, or team lunches? We deliver fresh, organic health bowls anywhere, anytime.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center border-b border-gray-100 pb-20 mb-20">
          <div className="order-2 md:order-1 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
             <Image 
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
              alt="Bulk Order Salads" 
              fill
              className="object-cover"
            />
          </div>
          <div className="order-1 md:order-2 space-y-10">
            <div>
              <h2 className="text-4xl font-black text-gray-900 uppercase italic tracking-tighter mb-4">Why Green Vibe for events?</h2>
              <p className="text-gray-500 text-lg">We make group eating deliciously healthy. No more heavy, greasy event food. Energize your team with our premium bowls.</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-green-50 text-[var(--color-green-vibe-primary)] flex items-center justify-center shrink-0">
                  <Utensils className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Customizable Menus</h3>
                  <p className="text-gray-500">Vegan, keto, high-protein? We cater to every dietary requirement with personalized bowls.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Any Group Size</h3>
                  <p className="text-gray-500">From 10 to 500+ people, our kitchen is equipped to handle orders of scale without compromising quality.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-yellow-50 text-yellow-500 flex items-center justify-center shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Flexible Scheduling</h3>
                  <p className="text-gray-500">Set it and forget it. Schedule your delivery days or weeks in advance for zero stress on event day.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="max-w-3xl mx-auto bg-gray-50 rounded-[3rem] p-8 md:p-16 shadow-lg border border-gray-100">
           {isSubmitted ? (
             <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="text-center py-10"
             >
               <div className="w-24 h-24 bg-green-100 text-[var(--color-green-vibe-primary)] rounded-full flex items-center justify-center mx-auto mb-6">
                 <CheckCircle2 className="w-12 h-12" />
               </div>
               <h3 className="text-4xl font-black text-gray-900 uppercase italic tracking-tighter mb-4">Request Received!</h3>
               <p className="text-gray-500 text-lg mb-8">Our catering manager will get back to you within 2-3 hours with a custom quote.</p>
               <button 
                 onClick={() => setIsSubmitted(false)}
                 className="px-8 py-3 bg-white border-2 border-gray-200 rounded-full font-bold text-gray-600 hover:bg-gray-50 transition-colors"
               >
                 Submit Another Inquiry
               </button>
             </motion.div>
           ) : (
             <>
               <div className="text-center mb-10">
                 <h2 className="text-3xl font-black text-gray-900 uppercase italic tracking-tighter mb-3">Get a Custom Quote</h2>
                 <p className="text-gray-500">Please fill out the details below and we will contact you shortly.</p>
               </div>
               <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="grid md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Full Name</label>
                     <input required type="text" className="w-full bg-white border border-gray-200 rounded-xl p-4 font-medium focus:border-[var(--color-green-vibe-primary)] focus:ring-2 focus:ring-[var(--color-green-vibe-primary-light)] outline-none transition-all" placeholder="John Doe" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Company Name</label>
                     <input type="text" className="w-full bg-white border border-gray-200 rounded-xl p-4 font-medium focus:border-[var(--color-green-vibe-primary)] focus:ring-2 focus:ring-[var(--color-green-vibe-primary-light)] outline-none transition-all" placeholder="Acme Inc (Optional)" />
                   </div>
                 </div>

                 <div className="grid md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email Address</label>
                     <input required type="email" className="w-full bg-white border border-gray-200 rounded-xl p-4 font-medium focus:border-[var(--color-green-vibe-primary)] focus:ring-2 focus:ring-[var(--color-green-vibe-primary-light)] outline-none transition-all" placeholder="john@example.com" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Phone Number</label>
                     <input required type="tel" className="w-full bg-white border border-gray-200 rounded-xl p-4 font-medium focus:border-[var(--color-green-vibe-primary)] focus:ring-2 focus:ring-[var(--color-green-vibe-primary-light)] outline-none transition-all" placeholder="+91 XXXXX XXXXX" />
                   </div>
                 </div>

                 <div className="grid md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Event Date</label>
                     <input required type="date" className="w-full bg-white border border-gray-200 rounded-xl p-4 font-medium text-gray-500 focus:border-[var(--color-green-vibe-primary)] focus:ring-2 focus:ring-[var(--color-green-vibe-primary-light)] outline-none transition-all" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Estimated Headcount</label>
                     <select required className="w-full bg-white border border-gray-200 rounded-xl p-4 font-medium text-gray-500 focus:border-[var(--color-green-vibe-primary)] focus:ring-2 focus:ring-[var(--color-green-vibe-primary-light)] outline-none transition-all">
                        <option value="">Select range</option>
                        <option value="10-20">10 - 20 people</option>
                        <option value="21-50">21 - 50 people</option>
                        <option value="51-100">51 - 100 people</option>
                        <option value="100+">100+ people</option>
                     </select>
                   </div>
                 </div>

                 <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Additional Requirements</label>
                     <textarea rows={4} className="w-full bg-white border border-gray-200 rounded-xl p-4 font-medium focus:border-[var(--color-green-vibe-primary)] focus:ring-2 focus:ring-[var(--color-green-vibe-primary-light)] outline-none transition-all" placeholder="Any dietary restrictions or specific location details?"></textarea>
                 </div>

                 <button type="submit" className="w-full bg-[var(--color-green-vibe-dark)] text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl flex justify-center items-center gap-2 group mt-8">
                   Submit Inquiry
                   <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                 </button>
               </form>
             </>
           )}
        </div>
      </div>
    </div>
  );
}
