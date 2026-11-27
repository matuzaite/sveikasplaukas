"use client";

import { useTranslation } from "react-i18next";
import { FiMail, FiPhone, FiInstagram, FiFacebook } from "react-icons/fi";
import { FaWhatsapp, FaViber } from "react-icons/fa";

const PHONE_NUMBER = "+37065582546";
const PHONE_DISPLAY = "+370 655 82 546";
const EMAIL = "matuzaiteausteja@gmail.com";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="static-page static-page--contact">
      <h1>{t("pages.contact.title")}</h1>
      <p className="static-page__intro">{t("pages.contact.intro")}</p>

      <div className="contact-list">
        <a href={`mailto:${EMAIL}`} className="contact-list__item">
          <span className="contact-list__icon contact-list__icon--email">
            <FiMail size={22} />
          </span>
          <span className="contact-list__text">
            <span className="contact-list__label">{t("pages.contact.email")}</span>
            <span className="contact-list__value">{EMAIL}</span>
          </span>
        </a>

        <a href={`tel:${PHONE_NUMBER}`} className="contact-list__item">
          <span className="contact-list__icon contact-list__icon--phone">
            <FiPhone size={22} />
          </span>
          <span className="contact-list__text">
            <span className="contact-list__label">{t("pages.contact.call")}</span>
            <span className="contact-list__value">{PHONE_DISPLAY}</span>
          </span>
        </a>

        <a
          href={`https://wa.me/${PHONE_NUMBER.replace("+", "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-list__item"
        >
          <span className="contact-list__icon contact-list__icon--whatsapp">
            <FaWhatsapp size={22} />
          </span>
          <span className="contact-list__text">
            <span className="contact-list__label">{t("pages.contact.whatsapp")}</span>
            <span className="contact-list__value">{PHONE_DISPLAY}</span>
          </span>
        </a>

        <a
          href={`viber://chat?number=${encodeURIComponent(PHONE_NUMBER)}`}
          className="contact-list__item"
        >
          <span className="contact-list__icon contact-list__icon--viber">
            <FaViber size={22} />
          </span>
          <span className="contact-list__text">
            <span className="contact-list__label">{t("pages.contact.viber")}</span>
            <span className="contact-list__value">{PHONE_DISPLAY}</span>
          </span>
        </a>

        <a
          href="https://www.instagram.com/sveikasplaukas.lt/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-list__item"
        >
          <span className="contact-list__icon contact-list__icon--instagram">
            <FiInstagram size={22} />
          </span>
          <span className="contact-list__text">
            <span className="contact-list__label">Instagram</span>
            <span className="contact-list__value">@sveikasplaukas.lt</span>
          </span>
        </a>

        <a
          href="https://www.facebook.com/profile.php?id=61596739810757"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-list__item"
        >
          <span className="contact-list__icon contact-list__icon--facebook">
            <FiFacebook size={22} />
          </span>
          <span className="contact-list__text">
            <span className="contact-list__label">Facebook</span>
            <span className="contact-list__value">{t("pages.contact.viewProfile")}</span>
          </span>
        </a>
      </div>
    </div>
  );
}
