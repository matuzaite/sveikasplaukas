import { Link, Navigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiCheckCircle } from "react-icons/fi";

export default function Confirmation() {
  const { t } = useTranslation();
  const { state } = useLocation();

  if (!state?.orderNumber) return <Navigate to="/" replace />;

  return (
    <div className="confirmation">
      <FiCheckCircle className="confirmation__icon" size={64} />
      <h1>{t("confirmation.title")}</h1>
      <p className="confirmation__subtitle">{t("confirmation.subtitle")}</p>

      <div className="confirmation__box">
        <span>{t("confirmation.orderNumber")}</span>
        <strong>{state.orderNumber}</strong>
      </div>

      {state.email && (
        <p className="confirmation__email">
          {t("confirmation.emailInfo")} <strong>{state.email}</strong>
        </p>
      )}

      <Link to="/shop" className="btn btn--primary btn--lg">
        {t("confirmation.continue")}
      </Link>
    </div>
  );
}
