"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { t } = useTranslation();
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const close = () => setOpen(false);
  const navClass = (href) =>
    pathname === href ? "active" : "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <Link href="/" className="navbar__brand" onClick={close}>
          <img src="/logo-dark.svg" alt={t("brand")} className="navbar__logo" />
        </Link>

        <nav className={`navbar__links ${open ? "navbar__links--open" : ""}`}>
          <Link href="/" className={navClass("/")} onClick={close}>
            {t("nav.home")}
          </Link>
          <Link href="/shop" className={navClass("/shop")} onClick={close}>
            {t("nav.shop")}
          </Link>
          <Link href="/contact" className={navClass("/contact")} onClick={close}>
            {t("nav.contact")}
          </Link>
        </nav>

        <div className="navbar__actions">
          <LanguageSwitcher />
          <Link href="/cart" className="navbar__cart" aria-label={t("nav.cart")}>
            <FiShoppingCart size={22} />
            {count > 0 && <span className="navbar__cart-badge">{count}</span>}
          </Link>
          <button
            className="navbar__toggle"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
