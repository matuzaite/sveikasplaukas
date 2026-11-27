"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FiTruck } from "react-icons/fi";

export default function Shipping() {
  const { t } = useTranslation();
  const methods = t("pages.shipping.methods", { returnObjects: true });

  return (
    <div className="static-page">
      <FiTruck className="static-page__icon" size={40} />
      <h1>{t("pages.shipping.title")}</h1>
      <p className="static-page__intro">{t("pages.shipping.intro")}</p>

      <h2>{t("pages.shipping.methodsTitle")}</h2>
      <div className="static-page__table">
        {methods.map((m) => (
          <div className="static-page__row" key={m.name}>
            <span className="static-page__row-name">{m.name}</span>
            <span className="static-page__row-time">{m.time}</span>
            <span className="static-page__row-price">{m.price}</span>
          </div>
        ))}
      </div>
      <p className="static-page__note">{t("pages.shipping.freeNote")}</p>

      <h2>{t("pages.shipping.trackingTitle")}</h2>
      <p>{t("pages.shipping.tracking")}</p>

      <h2>{t("pages.shipping.questionsTitle")}</h2>
      <Link href="/contact" className="btn btn--primary">
        {t("pages.shipping.questions")}
      </Link>
    </div>
  );
}
