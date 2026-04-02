"use client";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function Drawer({ isOpen, onClose, title, children }: DrawerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!mounted) return null;

  return createPortal(
    <>
      <div 
        className={`fixed inset-0 z-[110] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div 
        className={`fixed top-0 right-0 z-[120] h-full w-full max-w-2xl bg-white shadow-2xl transition-transform duration-500 ease-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-2xl font-black text-gray-900 tracking-tighter uppercase italic">{title}</h2>
          <button 
            onClick={onClose}
            className="p-2.5 bg-gray-50 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-all active:scale-90"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="h-[calc(100%-88px)] overflow-y-auto p-8 md:p-12 prose max-w-none">
          {children}
        </div>
      </div>
    </>,
    document.body
  );
}
