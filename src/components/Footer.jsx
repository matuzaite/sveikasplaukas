import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__cols">
        <div className="footer__col">
          <img src="/logo-dark.svg" alt={t("brand")} className="footer__logo" />
          <p>{t("home.heroSubtitle")}</p>
        </div>
        <div className="footer__col">
          <h4>{t("footer.shop")}</h4>
          <Link to="/shop">{t("nav.shop")}</Link>
          <Link to="/cart">{t("nav.cart")}</Link>
        </div>
        <div className="footer__col">
          <h4>{t("footer.info")}</h4>
          <span>{t("footer.shipping")}</span>
          <span>{t("footer.returns")}</span>
          <span>{t("footer.contact")}</span>
        </div>
      </div>
      <div className="footer__bottom">
        © {year} {t("brand")}. {t("footer.rights")}
      </div>
    </footer>
  );
}
