"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('greenvibe_current_user');
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-[var(--color-earth-light)] flex flex-col md:flex-row font-sans">
      <aside className="w-full md:w-64 bg-white border-r border-gray-100 flex flex-col shadow-sm">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between md:block">
           <Link href="/" className="text-2xl font-extrabold tracking-tight text-[var(--color-green-vibe-dark)]">Green Vibe</Link>
        </div>
        <nav className="flex-1 p-4 flex flex-row overflow-x-auto md:flex-col space-x-2 md:space-x-0 md:space-y-2">
           <Link href="/dashboard" className="px-4 py-3 rounded-xl hover:bg-[#f0fdf4] font-semibold text-gray-700 hover:text-[var(--color-green-vibe-dark)] transition whitespace-nowrap">Dashboard</Link>
           <Link href="/dashboard/orders" className="px-4 py-3 rounded-xl hover:bg-[#f0fdf4] font-semibold text-gray-700 hover:text-[var(--color-green-vibe-dark)] transition whitespace-nowrap">Order History</Link>
           <Link href="/dashboard/addresses" className="px-4 py-3 rounded-xl hover:bg-[#f0fdf4] font-semibold text-gray-700 hover:text-[var(--color-green-vibe-dark)] transition whitespace-nowrap">Saved Addresses</Link>
           <Link href="/dashboard/payments" className="px-4 py-3 rounded-xl hover:bg-[#f0fdf4] font-semibold text-gray-700 hover:text-[var(--color-green-vibe-dark)] transition whitespace-nowrap">Payment Methods</Link>
           <Link href="/dashboard/profile" className="px-4 py-3 rounded-xl hover:bg-[#f0fdf4] font-semibold text-gray-700 hover:text-[var(--color-green-vibe-dark)] transition whitespace-nowrap">Profile Settings</Link>
        </nav>
        <div className="p-4 border-t border-gray-100 hidden md:block">
            <button 
              onClick={handleLogout} 
              className="block w-full text-left px-4 py-3 rounded-xl hover:bg-red-50 font-semibold text-red-600 transition"
            >
              Log Out
            </button>
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-12 overflow-y-auto w-full">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}