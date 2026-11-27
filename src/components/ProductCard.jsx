"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FiShoppingCart, FiStar } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { localized, formatPrice } from "../utils";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "lt";
  const { addItem } = useCart();

  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`} className="product-card__media">
        {product.badge && (
          <span className="product-card__badge">{localized(product.badge, lang)}</span>
        )}
        <ProductImage product={product} />
      </Link>
      <div className="product-card__body">
        <span className="product-card__brand">{product.brand}</span>
        <Link href={`/product/${product.slug}`} className="product-card__name">
          {localized(product.name, lang)}
        </Link>
        <div className="product-card__meta">
          <span className="product-card__rating">
            <FiStar size={14} /> {product.rating.toFixed(1)}
          </span>
          <span className="product-card__volume">{product.volume}</span>
        </div>
        <div className="product-card__footer">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          <button
            className="btn btn--icon"
            onClick={() => addItem(product, 1)}
            aria-label={t("product.addToCart")}
          >
            <FiShoppingCart size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
