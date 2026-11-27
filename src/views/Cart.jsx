"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { FiTrash2, FiArrowRight } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { localized, formatPrice } from "../utils";
import ProductImage from "../components/ProductImage";

export default function Cart() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "lt";
  const router = useRouter();
  const { items, subtotal, shipping, total, setQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart cart--empty">
        <h1>{t("cart.title")}</h1>
        <p>{t("cart.empty")}</p>
        <Link href="/shop" className="btn btn--primary">
          {t("cart.continue")}
        </Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <h1>{t("cart.title")}</h1>
      <div className="cart__layout">
        <ul className="cart__items">
          {items.map((item) => (
            <li key={item.id} className="cart__row">
              <Link href={`/product/${item.slug}`} className="cart__thumb">
                <ProductImage product={item} />
              </Link>
              <div className="cart__details">
                <span className="cart__brand">{item.brand}</span>
                <Link href={`/product/${item.slug}`} className="cart__name">
                  {localized(item.name, lang)}
                </Link>
                <span className="cart__unit">{formatPrice(item.price)}</span>
              </div>
              <div className="qty qty--sm">
                <button
                  onClick={() => setQuantity(item.id, item.quantity - 1)}
                  aria-label="-"
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => setQuantity(item.id, item.quantity + 1)}
                  aria-label="+"
                >
                  +
                </button>
              </div>
              <span className="cart__line-total">
                {formatPrice(item.price * item.quantity)}
              </span>
              <button
                className="cart__remove"
                onClick={() => removeItem(item.id)}
                aria-label={t("cart.remove")}
              >
                <FiTrash2 size={18} />
              </button>
            </li>
          ))}
        </ul>

        <aside className="cart__summary">
          <h2>{t("checkout.orderSummary")}</h2>
          <div className="cart__summary-row">
            <span>{t("cart.subtotal")}</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="cart__summary-row">
            <span>{t("cart.shipping")}</span>
            <span>{shipping === 0 ? t("cart.freeShipping") : formatPrice(shipping)}</span>
          </div>
          <div className="cart__summary-row cart__summary-row--total">
            <span>{t("cart.grandTotal")}</span>
            <span>{formatPrice(total)}</span>
          </div>
          <button
            className="btn btn--primary btn--block btn--lg"
            onClick={() => router.push("/checkout")}
          >
            {t("cart.checkout")} <FiArrowRight />
          </button>
          <Link href="/shop" className="cart__continue">
            {t("cart.continue")}
          </Link>
        </aside>
      </div>
    </div>
  );
}
