"use client";

import { useTranslation } from "react-i18next";
import { FiFileText } from "react-icons/fi";
import { SELLER } from "../data/seller";

export default function Details() {
  const { t } = useTranslation();

  return (
    <div className="static-page">
      <FiFileText className="static-page__icon" size={40} />
      <h1>{t("pages.details.title")}</h1>
      <p className="static-page__intro">{t("pages.details.intro")}</p>

      <div className="seller-card">
        <div className="seller-card__row">
          <span>{t("pages.terms.sellerName")}</span>
          <strong>{SELLER.name}</strong>
        </div>
        <div className="seller-card__row">
          <span>{t("pages.terms.sellerCode")}</span>
          <strong>{SELLER.code}</strong>
        </div>
        <div className="seller-card__row">
          <span>{t("pages.terms.sellerAddress")}</span>
          <strong>{SELLER.address}</strong>
        </div>
        {SELLER.vat && (
          <div className="seller-card__row">
            <span>{t("pages.terms.sellerVat")}</span>
            <strong>{SELLER.vat}</strong>
          </div>
        )}
        <div className="seller-card__row">
          <span>{t("pages.terms.sellerEmail")}</span>
          <strong>
            <a href={`mailto:${SELLER.email}`}>{SELLER.email}</a>
          </strong>
        </div>
        <div className="seller-card__row">
          <span>{t("pages.terms.sellerPhone")}</span>
          <strong>
            <a href={`tel:${SELLER.phone}`}>{SELLER.phoneDisplay}</a>
          </strong>
        </div>
      </div>
    </div>
  );
}
