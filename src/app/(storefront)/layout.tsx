import React from "react";
import Header from "@/components/storefront/Header";
import Footer from "@/components/storefront/Footer";
import CartDrawer from "@/components/storefront/CartDrawer";
import CookiesBanner from "@/components/storefront/CookiesBanner";
import LeafAnimation from "@/components/ui/LeafAnimation";

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LeafAnimation />
      <Header />
      <CartDrawer />
      <div className="min-h-screen bg-[var(--color-earth-light)] content-wrap">
        {children}
      </div>
      <Footer />
      <CookiesBanner />
    </>
  );
}
