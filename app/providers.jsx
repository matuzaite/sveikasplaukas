"use client";

import { useEffect } from "react";
import i18n from "@/i18n";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import RouteTransition from "@/components/RouteTransition";

export default function Providers({ children }) {
  // i18n is initialised at "lt" to match SSR; apply the saved language (if any)
  // after mount to avoid a hydration mismatch.
  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem("lang");
    } catch {
      /* ignore */
    }
    if (saved && saved !== i18n.language) {
      i18n.changeLanguage(saved);
    }
  }, []);

  return (
    <CartProvider>
      <Navbar />
      <RouteTransition>{children}</RouteTransition>
      <Footer />
      <CookieConsent />
    </CartProvider>
  );
}
