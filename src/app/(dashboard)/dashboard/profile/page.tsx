"use client";
import React, { useState } from "react";
import { User, Mail, Phone, Trash2, AlertTriangle, CheckCircle2, Edit2 } from "lucide-react";
import Modal from "@/components/ui/Modal";

export default function ProfilePage() {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john@email.com",
    phone: "+91 98999 12259",
    dob: "1992-05-15",
    gender: "Male",
    dietaryInstructions: "No nuts, dressing on the side. Vegan preference."
  });

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setIsEditing(false);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  const handleDeleteRequest = () => {
    alert("Request submitted to admin. Your account and data will be deleted within 24 hours.");
    setIsDeleteModalOpen(false);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Profile Settings</h1>
          <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1 ml-1">Manage your personal information and account data</p>
        </div>
        {isSuccess && (
          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-100 animate-in zoom-in-95">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-xs font-black uppercase tracking-widest">Changes Saved!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-black text-gray-900 uppercase italic">Personal Information</h2>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-600 rounded-full text-xs font-black uppercase tracking-widest hover:bg-gray-100 transition-all"
              >
                {isEditing ? 'Cancel' : <><Edit2 className="w-3 h-3" /> Edit</>}
              </button>
            </div>
            
            {isEditing ? (
              <form onSubmit={handleUpdate} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 pl-14 text-sm font-medium transition-all outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 pl-14 text-sm font-medium transition-all outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 pl-14 text-sm font-medium transition-all outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Date of Birth</label>
                    <input
                      type="date"
                      value={formData.dob}
                      onChange={e => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Gender</label>
                    <select
                      value={formData.gender}
                      onChange={e => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium transition-all outline-none appearance-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Dietary/Allergic Instructions</label>
                    <textarea
                      rows={3}
                      value={formData.dietaryInstructions}
                      onChange={e => setFormData({ ...formData, dietaryInstructions: e.target.value })}
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium transition-all outline-none"
                      placeholder="Enter any allergies or dietary preferences..."
                    />
                  </div>
                </div>

                <button type="submit" className="w-full py-5 bg-[var(--color-green-vibe-dark)] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl">Save Changes</button>
              </form>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                  <p className="text-lg font-semibold text-gray-900">{formData.name}</p>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                  <p className="text-lg font-semibold text-gray-900">{formData.email}</p>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Phone Number</label>
                  <p className="text-lg font-semibold text-gray-900">{formData.phone}</p>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Date of Birth</label>
                  <p className="text-lg font-semibold text-gray-900">{formData.dob}</p>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Gender</label>
                  <p className="text-lg font-semibold text-gray-900">{formData.gender}</p>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Dietary/Allergic Instructions</label>
                  <p className="text-lg font-semibold text-gray-900">{formData.dietaryInstructions || 'Not specified'}</p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-red-50 p-8 md:p-12 rounded-[2.5rem] border border-red-100 space-y-6">
            <div>
              <h3 className="text-2xl font-black text-red-900 tracking-tighter uppercase italic mb-2">Danger Zone</h3>
              <p className="text-red-800/60 font-medium text-sm leading-relaxed">Once you delete your account, there is no going back. All your order history, points, and saved addresses will be permanently removed.</p>
            </div>
            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="flex items-center gap-2 px-8 py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg"
            >
              <Trash2 className="w-4 h-4" /> Delete Account
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-[#2d8a4e] to-[#1a3826] p-8 rounded-[2.5rem] shadow-xl text-white">
            <h4 className="text-lg font-black uppercase italic mb-4">Membership</h4>
            <p className="text-white/80 text-sm font-medium mb-6">You are a Gold Tier member since Oct 2025.</p>
            <button className="w-full py-3 bg-white/20 hover:bg-white/30 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all">View Benefits</button>
          </div>
        </div>
      </div>

      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)}>
        <div className="p-10 md:p-16 text-center">
          <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <AlertTriangle className="w-10 h-10" />
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic mb-4">Delete Account?</h2>
          <p className="text-gray-500 font-medium mb-10 max-w-sm mx-auto">This will permanently delete all your data including order history and saved payments. Recreating an account will start fresh.</p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 py-5 rounded-2xl bg-gray-50 text-gray-400 font-black uppercase tracking-widest hover:bg-gray-100 transition-all">Keep Account</button>
            <button onClick={handleDeleteRequest} className="flex-1 py-5 rounded-2xl bg-red-600 text-white font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl">Yes, Delete All</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
