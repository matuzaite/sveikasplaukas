"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { getConsent, setConsent } from "../utils/consent";

export default function CookieConsent() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show the banner only until the visitor has made a choice.
    if (getConsent() === null) setVisible(true);
  }, []);

  if (!visible) return null;

  const choose = (opts) => {
    setConsent(opts);
    setVisible(false);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label={t("cookies.title")}>
      <div className="cookie-banner__inner">
        <div className="cookie-banner__text">
          <strong>{t("cookies.title")}</strong>
          <p>
            {t("cookies.text")}{" "}
            <Link href="/privacy">{t("cookies.more")}</Link>
          </p>
        </div>
        <div className="cookie-banner__actions">
          <button
            className="btn btn--ghost"
            onClick={() => choose({ analytics: false, marketing: false })}
          >
            {t("cookies.reject")}
          </button>
          <button
            className="btn btn--primary"
            onClick={() => choose({ analytics: true, marketing: true })}
          >
            {t("cookies.accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
