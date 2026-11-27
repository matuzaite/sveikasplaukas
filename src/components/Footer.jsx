"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FiInstagram, FiFacebook } from "react-icons/fi";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Hidden gradient def used by the Instagram icon's hover state */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id="footerInstagramGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#feda75" />
            <stop offset="25%" stopColor="#fa7e1e" />
            <stop offset="50%" stopColor="#d62976" />
            <stop offset="75%" stopColor="#962fbf" />
            <stop offset="100%" stopColor="#4f5bd5" />
          </linearGradient>
        </defs>
      </svg>
      <div className="footer__cols">
        <div className="footer__col">
          <img src="/logo-footer.svg" alt={t("brand")} className="footer__logo" />
        </div>
        <div className="footer__col">
          <h4>{t("footer.shop")}</h4>
          <Link href="/shop">{t("nav.shop")}</Link>
          <Link href="/cart">{t("nav.cart")}</Link>
        </div>
        <div className="footer__col">
          <h4>{t("footer.info")}</h4>
          <Link href="/shipping">{t("footer.shipping")}</Link>
          <Link href="/returns">{t("footer.returns")}</Link>
          <Link href="/terms">{t("footer.terms")}</Link>
          <Link href="/privacy">{t("footer.privacy")}</Link>
          <Link href="/rekvizitai">{t("footer.details")}</Link>
          <Link href="/contact">{t("footer.contact")}</Link>
        </div>
        <div className="footer__col">
          <h4>{t("footer.followUs")}</h4>
          <div className="footer__socials">
            <a
              href="https://www.instagram.com/sveikasplaukas.lt/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social footer__social--instagram"
              aria-label="Instagram"
            >
              <FiInstagram size={20} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61596739810757"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social footer__social--facebook"
              aria-label="Facebook"
            >
              <FiFacebook size={20} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        © {year} {t("brand")}. {t("footer.rights")}
      </div>
    </footer>
  );
}
