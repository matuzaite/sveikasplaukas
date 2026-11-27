"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FiFileText } from "react-icons/fi";
import { SELLER } from "../data/seller";

export default function Terms() {
  const { t } = useTranslation();
  const list = (key) => t(key, { returnObjects: true });

  return (
    <div className="static-page">
      <FiFileText className="static-page__icon" size={40} />
      <h1>{t("pages.terms.title")}</h1>
      <p className="static-page__intro">{t("pages.terms.intro")}</p>

      <h2>{t("pages.terms.sellerTitle")}</h2>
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

      <h2>{t("pages.terms.pricesTitle")}</h2>
      <p>{t("pages.terms.prices")}</p>

      <h2>{t("pages.terms.orderingTitle")}</h2>
      <p>{t("pages.terms.ordering")}</p>

      <h2>{t("pages.terms.paymentTitle")}</h2>
      <p>{t("pages.terms.payment")}</p>

      <h2>{t("pages.terms.deliveryTitle")}</h2>
      <p>
        {t("pages.terms.delivery")}{" "}
        <Link href="/shipping">{t("pages.terms.deliveryLink")}</Link>.
      </p>

      <h2>{t("pages.terms.withdrawalTitle")}</h2>
      <p>{t("pages.terms.withdrawal")}</p>
      <p className="static-page__note static-page__note--strong">
        {t("pages.terms.hygiene")}
      </p>
      <p>
        {t("pages.terms.withdrawalForm")}{" "}
        <a href="https://www.vvtat.lt" target="_blank" rel="noopener noreferrer">
          vvtat.lt
        </a>
        . {t("pages.terms.returnsLinkIntro")}{" "}
        <Link href="/returns">{t("pages.terms.returnsLink")}</Link>.
      </p>

      <h2>{t("pages.terms.guaranteeTitle")}</h2>
      <p>{t("pages.terms.guarantee")}</p>

      <h2>{t("pages.terms.complaintsTitle")}</h2>
      <p>{t("pages.terms.complaints")}</p>
      <ul className="static-page__list">
        {list("pages.terms.disputeBodies").map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <h2>{t("pages.terms.formTitle")}</h2>
      <p className="static-page__note">{t("pages.terms.formNote")}</p>
      <div className="withdrawal-form">
        {list("pages.terms.formLines").map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}
