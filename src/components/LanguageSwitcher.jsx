"use client";

import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const current = i18n.language?.startsWith("en") ? "en" : "lt";

  const setLang = (lng) => i18n.changeLanguage(lng);

  return (
    <div className="lang-switch" role="group" aria-label="Language">
      <button
        className={current === "lt" ? "active" : ""}
        onClick={() => setLang("lt")}
        aria-pressed={current === "lt"}
      >
        LT
      </button>
      <span className="lang-divider">|</span>
      <button
        className={current === "en" ? "active" : ""}
        onClick={() => setLang("en")}
        aria-pressed={current === "en"}
      >
        EN
      </button>
    </div>
  );
}
