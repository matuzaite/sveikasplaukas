"use client";

import { useTranslation } from "react-i18next";
import { FiShield } from "react-icons/fi";
import { SELLER } from "../data/seller";

export default function Privacy() {
  const { t } = useTranslation();
  const list = (key) => t(key, { returnObjects: true });

  return (
    <div className="static-page">
      <FiShield className="static-page__icon" size={40} />
      <h1>{t("pages.privacy.title")}</h1>
      <p className="static-page__intro">{t("pages.privacy.intro")}</p>

      <h2>{t("pages.privacy.controllerTitle")}</h2>
      <p>
        {SELLER.name}, {t("pages.terms.sellerCode").toLowerCase()} {SELLER.code},{" "}
        {SELLER.address}.
        <br />
        {t("pages.terms.sellerEmail")}:{" "}
        <a href={`mailto:${SELLER.email}`}>{SELLER.email}</a>
      </p>

      <h2>{t("pages.privacy.dataTitle")}</h2>
      <ul className="static-page__list">
        {list("pages.privacy.data").map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <h2>{t("pages.privacy.purposesTitle")}</h2>
      <ul className="static-page__list">
        {list("pages.privacy.purposes").map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      <h2>{t("pages.privacy.retentionTitle")}</h2>
      <p>{t("pages.privacy.retention")}</p>

      <h2>{t("pages.privacy.recipientsTitle")}</h2>
      <p>{t("pages.privacy.recipients")}</p>

      <h2>{t("pages.privacy.rightsTitle")}</h2>
      <ul className="static-page__list">
        {list("pages.privacy.rights").map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <p>{t("pages.privacy.rightsNote")}</p>

      <h2>{t("pages.privacy.cookiesTitle")}</h2>
      <p>{t("pages.privacy.cookies")}</p>

      <h2>{t("pages.privacy.newsletterTitle")}</h2>
      <p>{t("pages.privacy.newsletter")}</p>
    </div>
  );
}
