"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FiTruck, FiCheckCircle, FiMessageCircle, FiArrowRight } from "react-icons/fi";
import { categories, products } from "../data/products";
import { localized } from "../utils";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "lt";
  const featured = products.filter((p) => p.badge).slice(0, 4);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__content">
          <h1>{t("home.heroTitle")}</h1>
          <p>{t("home.heroSubtitle")}</p>
          <Link href="/shop" className="btn btn--primary btn--lg">
            {t("home.shopNow")} <FiArrowRight />
          </Link>
        </div>
      </section>

      <section className="perks">
        <div className="perk">
          <FiTruck size={26} />
          <span>{t("home.perkFreeShipping")}</span>
        </div>
        <div className="perk">
          <FiCheckCircle size={26} />
          <span>{t("home.perkAuthentic")}</span>
        </div>
        <div className="perk">
          <FiMessageCircle size={26} />
          <span>{t("home.perkSupport")}</span>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">{t("home.categoriesTitle")}</h2>
        <div className="category-grid">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/shop?category=${c.id}`}
              className="category-tile"
              style={{ "--cat-color": c.color }}
            >
              <span className="category-tile__name">{localized(c.name, lang)}</span>
              <FiArrowRight />
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">{t("home.featuredTitle")}</h2>
        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
