import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Green Vibe Salad | Fresh Healthy Food Delivery",
  description: "Chef-crafted, sustainably sourced salads and healthy meals. Order online for fresh delivery across Delhi NCR.",
  keywords: "salad, healthy food, vegan, organic, fresh delivery, green food",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Green Vibe",
  },
  icons: {
    icon: [
      { url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=32&q=80", sizes: "32x32", type: "image/png" },
      { url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=192&q=80", sizes: "192x192", type: "image/png" },
      { url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=512&q=80", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=180&q=80", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Green Vibe Salad | Fresh & Healthy",
    description: "Chef-crafted, sustainably sourced salads and healthy meals delivered fresh.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">        {children}
        {/* Floating Actions */}
        <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
          <a href="tel:+919899912259" title="Call Voice Agent" className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform">
             <span className="text-2xl">📞</span>
          </a>
          <a href="https://wa.me/919899912259?text=Hi%20GreenVibe!" target="_blank" rel="noreferrer" title="Chat on WhatsApp" className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform">
             <span className="text-3xl">💬</span>
          </a>
        </div>
      </body>
    </html>
  );
}
