import Link from "next/link";
import React from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">
      <aside className="w-full md:w-72 bg-[var(--color-earth-dark)] text-white flex flex-col">
        <div className="p-6 border-b border-gray-800 flex items-center justify-between md:block">
           <Link href="/admin" className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
             🌿 Green Vibe <span className="text-[10px] uppercase font-bold bg-gray-800 px-2 py-1 rounded">Admin</span>
           </Link>
        </div>
         <nav className="flex-1 p-4 flex flex-row overflow-x-auto md:flex-col space-x-2 md:space-x-0 md:space-y-2">
            <Link href="/admin" className="px-4 py-3 rounded-xl hover:bg-gray-800 font-medium transition whitespace-nowrap">📊 Analytics Overview</Link>
            <Link href="/admin/orders" className="px-4 py-3 rounded-xl hover:bg-gray-800 font-medium transition whitespace-nowrap">🍳 Kitchen View</Link>
            <Link href="/admin/menu" className="px-4 py-3 rounded-xl hover:bg-gray-800 font-medium transition whitespace-nowrap">🥗 Catalog Manager</Link>
            <Link href="/admin/articles" className="px-4 py-3 rounded-xl hover:bg-gray-800 font-medium transition whitespace-nowrap">📝 Articles & Blog</Link>
            <Link href="/admin/users" className="px-4 py-3 rounded-xl hover:bg-gray-800 font-medium transition whitespace-nowrap">👥 Customer Directory</Link>
            <Link href="/admin/promotions" className="px-4 py-3 rounded-xl hover:bg-gray-800 font-medium transition whitespace-nowrap">🎟 Promotions/Coupons</Link>
         </nav>
        <div className="p-4 border-t border-gray-800 hidden md:block">
            <div className="flex items-center gap-3 px-4 py-3 mb-4 rounded-xl bg-gray-800">
              <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">A</div>
              <div>
                <p className="text-sm font-bold">Admin</p>
                <p className="text-xs text-gray-400">admin@greenvibe.com</p>
              </div>
            </div>
            <Link href="/" className="block px-4 py-3 rounded-xl hover:bg-red-900/50 font-semibold text-red-400 transition text-center">Log Out</Link>
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-10 overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
