"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, User, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = "Valid email is required";
    if (formData.message.length < 10) newErrors.message = "Message must be at least 10 characters";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Log mock data
    console.log("Form Submitted:", formData);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen py-24 bg-gray-50/30 flex items-center justify-center font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 md:p-20 rounded-[3rem] shadow-2xl border border-gray-100 text-center max-w-2xl mx-auto"
        >
          <div className="w-24 h-24 bg-green-100 text-[var(--color-green-vibe-primary)] rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase italic mb-4">Message Sent!</h1>
          <p className="text-gray-500 text-lg font-medium mb-10">Thanks for reaching out, <span className="text-[var(--color-green-vibe-dark)] font-black">{formData.name}</span>. Our team will get back to you within 24 hours.</p>
          <div className="bg-gray-50 p-6 rounded-2xl text-left border border-gray-100 mb-10">
             <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Submission Mock Data:</p>
             <pre className="text-xs font-mono text-gray-600 overflow-x-auto">
               {JSON.stringify(formData, null, 2)}
             </pre>
          </div>
          <button 
            onClick={() => setIsSuccess(false)}
            className="w-full py-5 bg-[var(--color-green-vibe-dark)] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl"
          >
            Send Another Message
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 bg-gray-50/30 font-sans">
      <main className="max-w-7xl mx-auto px-6">
        <div className="bg-white p-10 md:p-20 rounded-[3rem] shadow-sm border border-gray-100 relative overflow-hidden">
          {/* Background visuals */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-green-vibe-primary-light)] rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-30"></div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-12"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-[var(--color-green-vibe-primary)] rounded-full mb-6">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-xs font-black uppercase tracking-widest">Contact Us</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-[var(--color-green-vibe-dark)] tracking-tighter uppercase italic mb-6 leading-[0.9]">
                  Let&apos;s <br /><span className="text-[var(--color-green-vibe-primary)]">Connect</span>
                </h1>
                <p className="text-gray-500 text-lg font-medium leading-relaxed max-w-md">Have a question about our menu, delivery, or sustainability? Our squad is here to help.</p>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-[var(--color-green-vibe-primary)] group-hover:text-white transition-all shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-400 mb-1">Our Base</h3>
                    <p className="font-black text-gray-900 uppercase italic tracking-tight">Vasant Kunj, New Delhi</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-[var(--color-green-vibe-primary)] group-hover:text-white transition-all shadow-sm">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-400 mb-1">Direct Line</h3>
                    <a href="tel:+919899912259" className="font-black text-gray-900 hover:text-[var(--color-green-vibe-primary)] uppercase italic tracking-tight transition-colors">+91 98999 12259</a>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-[var(--color-green-vibe-primary)] group-hover:text-white transition-all shadow-sm">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-400 mb-1">Email Support</h3>
                    <a href="mailto:hello@greenvibesalad.com" className="font-black text-gray-900 hover:text-[var(--color-green-vibe-primary)] uppercase italic tracking-tight transition-colors">hello@greenvibesalad.com</a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <form onSubmit={handleSubmit} className="bg-gray-50/50 p-8 md:p-12 rounded-[3rem] border border-gray-100 space-y-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className={`w-full bg-white border-2 rounded-2xl p-5 pl-14 text-sm font-medium transition-all outline-none ${errors.name ? 'border-red-500' : 'border-transparent focus:border-[var(--color-green-vibe-primary)]'}`} 
                      placeholder="John Doe"
                    />
                  </div>
                  {errors.name && <p className="text-[10px] font-black text-red-500 uppercase ml-1">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className={`w-full bg-white border-2 rounded-2xl p-5 pl-14 text-sm font-medium transition-all outline-none ${errors.email ? 'border-red-500' : 'border-transparent focus:border-[var(--color-green-vibe-primary)]'}`} 
                      placeholder="hello@example.com"
                    />
                  </div>
                  {errors.email && <p className="text-[10px] font-black text-red-500 uppercase ml-1">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Subject</label>
                  <select 
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-white border-2 border-transparent focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium outline-none transition-all cursor-pointer"
                  >
                    <option>General Inquiry</option>
                    <option>Bulk Order</option>
                    <option>Feedback</option>
                    <option>Career</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Message</label>
                  <textarea 
                    rows={4} 
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className={`w-full bg-white border-2 rounded-2xl p-5 text-sm font-medium outline-none transition-all resize-none ${errors.message ? 'border-red-500' : 'border-transparent focus:border-[var(--color-green-vibe-primary)]'}`} 
                    placeholder="Tell us what&apos;s on your mind..."
                  ></textarea>
                  {errors.message && <p className="text-[10px] font-black text-red-500 uppercase ml-1">{errors.message}</p>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-5 bg-[var(--color-green-vibe-dark)] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl shadow-[var(--color-green-vibe-primary-light)] transform active:scale-95 disabled:opacity-70 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <><Send className="w-5 h-5" /> Send Message</>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
