"use client";
import React, { useState } from "react";

export default function PaymentForm({ total }: { total: number }) {
  const [method, setMethod] = useState("upi");
  const [status, setStatus] = useState("idle"); // idle, processing, success

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("processing");
    // Dummy validation to simulate Razorpay/PhonePe transaction
    setTimeout(() => {
      setStatus("success");
    }, 2000);
  };

  if (status === "success") {
    return (
      <div className="bg-green-50 p-6 md:p-8 rounded-3xl border border-green-200 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-3xl shadow-sm">✓</div>
        <h3 className="text-2xl font-bold text-green-900 mb-2">Payment Successful!</h3>
        <p className="text-green-700">Your order has been placed successfully. You will receive a WhatsApp update on your order status shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handlePayment} className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
      <h3 className="text-xl font-bold text-[var(--color-green-vibe-dark)] mb-6">Select Payment Method</h3>
      <div className="space-y-4 mb-8">
        <label className={`block border p-4 rounded-xl cursor-pointer transition ${method === 'upi' ? 'border-[var(--color-green-vibe-primary)] bg-[#f0fdf4]' : 'border-gray-200 hover:border-gray-300'}`}>
          <div className="flex items-center">
            <input type="radio" value="upi" checked={method === "upi"} onChange={(e)=>setMethod(e.target.value)} className="mr-3 w-4 h-4 text-[var(--color-green-vibe-primary)] focus:ring-[var(--color-green-vibe-primary)]" />
            <span className="font-semibold text-gray-800">PhonePe / UPI / GPay</span>
          </div>
        </label>
        <label className={`block border p-4 rounded-xl cursor-pointer transition ${method === 'card' ? 'border-[var(--color-green-vibe-primary)] bg-[#f0fdf4]' : 'border-gray-200 hover:border-gray-300'}`}>
          <div className="flex items-center">
            <input type="radio" value="card" checked={method === "card"} onChange={(e)=>setMethod(e.target.value)} className="mr-3 w-4 h-4 text-[var(--color-green-vibe-primary)] focus:ring-[var(--color-green-vibe-primary)]" />
            <span className="font-semibold text-gray-800">Credit / Debit Card (Razorpay)</span>
          </div>
        </label>
      </div>
      <button 
        disabled={status === "processing"} 
        className="w-full py-4 bg-[var(--color-green-vibe-dark)] text-white rounded-full font-bold text-lg hover:bg-[var(--color-green-vibe-primary)] shadow-lg hover:shadow-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "processing" ? "Processing Securely..." : `Pay ₹${total}`}
      </button>
    </form>
  )
}
