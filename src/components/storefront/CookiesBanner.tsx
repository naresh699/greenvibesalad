"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookiesBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) setShow(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "true");
    setShow(false);
  };

  const handleDecline = () => {
    sessionStorage.setItem("cookie_consent", "false");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[1000] bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] p-6 md:p-8 animate-in slide-in-from-bottom-5 duration-700 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex-1 text-sm text-gray-600">
          <h3 className="text-lg font-bold text-[var(--color-green-vibe-dark)] mb-2">We respect your privacy</h3>
          <p className="leading-relaxed">
            We use cookies and similar technologies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies according to our <Link href="/privacy" className="text-[var(--color-green-vibe-primary)] hover:underline font-semibold">Privacy Policy</Link> and <Link href="/cookies" className="text-[var(--color-green-vibe-primary)] hover:underline font-semibold">Cookie Policy</Link>.
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
          <button 
            onClick={handleDecline} 
            className="flex-1 md:flex-none px-6 py-3 border border-gray-300 text-gray-700 rounded-full font-bold hover:bg-gray-50 transition cursor-pointer"
          >
            Decline Essential
          </button>
          <button 
            onClick={handleAccept} 
            className="flex-1 md:flex-none px-8 py-3 bg-[var(--color-green-vibe-dark)] text-white rounded-full font-bold hover:bg-[var(--color-green-vibe-primary)] shadow-md transition cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
