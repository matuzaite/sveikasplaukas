"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FiRefreshCw } from "react-icons/fi";

export default function Returns() {
  const { t } = useTranslation();
  const conditions = t("pages.returns.conditions", { returnObjects: true });
  const process = t("pages.returns.process", { returnObjects: true });

  return (
    <div className="static-page">
      <FiRefreshCw className="static-page__icon" size={40} />
      <h1>{t("pages.returns.title")}</h1>
      <p className="static-page__intro">{t("pages.returns.intro")}</p>

      <h2>{t("pages.returns.conditionsTitle")}</h2>
      <ul className="static-page__list">
        {conditions.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      <h2>{t("pages.returns.processTitle")}</h2>
      <ol className="static-page__list static-page__list--numbered">
        {process.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ol>

      <h2>{t("pages.returns.contactTitle")}</h2>
      <Link href="/contact" className="btn btn--primary">
        {t("pages.returns.contact")}
      </Link>
    </div>
  );
}
