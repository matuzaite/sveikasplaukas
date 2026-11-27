"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { FiArrowLeft, FiShoppingCart, FiStar, FiCheck } from "react-icons/fi";
import { getProductBySlug, getCategory, products } from "../data/products";
import { localized, formatPrice } from "../utils";
import { useCart } from "../context/CartContext";
import ProductImage from "../components/ProductImage";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "lt";
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="detail detail--missing">
        <p>404</p>
        <Link href="/shop" className="btn btn--primary">
          <FiArrowLeft /> {t("product.back")}
        </Link>
      </div>
    );
  }

  const category = getCategory(product.categoryId);
  const related = products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="detail">
      <Link href="/shop" className="detail__back">
        <FiArrowLeft /> {t("product.back")}
      </Link>

      <div className="detail__main">
        <div className="detail__media">
          {product.badge && (
            <span className="product-card__badge">{localized(product.badge, lang)}</span>
          )}
          <ProductImage product={product} />
        </div>

        <div className="detail__info">
          <span className="detail__brand">{product.brand}</span>
          <h1 className="detail__name">{localized(product.name, lang)}</h1>
          <div className="detail__meta">
            <span className="product-card__rating">
              <FiStar size={16} /> {product.rating.toFixed(1)}
            </span>
            <span className="detail__stock">
              <FiCheck size={16} /> {t("product.inStock")}
            </span>
          </div>
          <div className="detail__price">{formatPrice(product.price)}</div>

          <p className="detail__desc">{localized(product.description, lang)}</p>

          <ul className="detail__specs">
            <li>
              <span>{t("product.brand")}</span>
              <strong>{product.brand}</strong>
            </li>
            <li>
              <span>{t("product.volume")}</span>
              <strong>{product.volume}</strong>
            </li>
            <li>
              <span>{t("product.category")}</span>
              <strong>{localized(category?.name, lang)}</strong>
            </li>
          </ul>

          <div className="detail__actions">
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="-">
                −
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="+">
                +
              </button>
            </div>
            <button className="btn btn--primary btn--lg" onClick={handleAdd}>
              {added ? (
                <>
                  <FiCheck /> {t("product.added")}
                </>
              ) : (
                <>
                  <FiShoppingCart /> {t("product.addToCart")}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <h2 className="section__title">{t("product.related")}</h2>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
