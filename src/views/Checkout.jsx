"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import { localized, formatPrice } from "../utils";

const FIELDS = [
  { name: "firstName", group: "contact", half: true },
  { name: "lastName", group: "contact", half: true },
  { name: "email", group: "contact", type: "email" },
  { name: "phone", group: "contact", type: "tel" },
  { name: "address", group: "shipping" },
  { name: "city", group: "shipping", half: true },
  { name: "postalCode", group: "shipping", half: true },
  { name: "country", group: "shipping" },
];

export default function Checkout() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "lt";
  const router = useRouter();
  const { items, subtotal, shipping, total, clear } = useCart();

  const [values, setValues] = useState(
    Object.fromEntries(FIELDS.map((f) => [f.name, ""]))
  );
  const [errors, setErrors] = useState({});

  // Redirect to the shop if the cart is empty (e.g. after placing an order).
  useEffect(() => {
    if (items.length === 0) router.replace("/shop");
  }, [items.length, router]);

  if (items.length === 0) return null;

  const validate = () => {
    const errs = {};
    FIELDS.forEach((f) => {
      if (!values[f.name].trim()) errs[f.name] = t("checkout.required");
    });
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errs.email = t("checkout.invalidEmail");
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const orderNumber = "LT-" + Math.floor(100000 + Math.random() * 900000);
    const email = values.email;
    // App Router can't pass navigation state, so hand the order off via
    // sessionStorage for the confirmation page to read once.
    try {
      sessionStorage.setItem("lastOrder", JSON.stringify({ orderNumber, email }));
    } catch {
      /* ignore */
    }
    clear();
    router.replace("/confirmation");
  };

  const field = (f) => (
    <div className={`form-field ${f.half ? "form-field--half" : ""}`} key={f.name}>
      <label htmlFor={f.name}>{t(`checkout.${f.name}`)}</label>
      <input
        id={f.name}
        type={f.type || "text"}
        value={values[f.name]}
        onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
        className={errors[f.name] ? "invalid" : ""}
      />
      {errors[f.name] && <span className="form-error">{errors[f.name]}</span>}
    </div>
  );

  return (
    <div className="checkout">
      <h1>{t("checkout.title")}</h1>
      <div className="checkout__layout">
        <form className="checkout__form" onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>{t("checkout.contact")}</legend>
            <div className="form-grid">
              {FIELDS.filter((f) => f.group === "contact").map(field)}
            </div>
          </fieldset>

          <fieldset>
            <legend>{t("checkout.shipping")}</legend>
            <div className="form-grid">
              {FIELDS.filter((f) => f.group === "shipping").map(field)}
            </div>
          </fieldset>

          <fieldset>
            <legend>{t("checkout.payment")}</legend>
            <p className="checkout__note">{t("checkout.paymentNote")}</p>
          </fieldset>

          <button type="submit" className="btn btn--primary btn--block btn--lg">
            {t("checkout.placeOrder")} · {formatPrice(total)}
          </button>
        </form>

        <aside className="checkout__summary">
          <h2>{t("checkout.orderSummary")}</h2>
          <ul className="checkout__items">
            {items.map((item) => (
              <li key={item.id}>
                <span className="checkout__qty">{item.quantity}×</span>
                <span className="checkout__item-name">{localized(item.name, lang)}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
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
        </aside>
      </div>
    </div>
  );
}
