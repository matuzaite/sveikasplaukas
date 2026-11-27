"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { FiCheckCircle } from "react-icons/fi";

export default function Confirmation() {
  const { t } = useTranslation();
  const router = useRouter();
  const [order, setOrder] = useState(null);

  // The order details are handed off from checkout via sessionStorage. Read
  // them once on mount; if there's nothing, send the visitor home.
  useEffect(() => {
    let data = null;
    try {
      const raw = sessionStorage.getItem("lastOrder");
      if (raw) {
        data = JSON.parse(raw);
        sessionStorage.removeItem("lastOrder");
      }
    } catch {
      /* ignore */
    }
    if (data?.orderNumber) {
      setOrder(data);
    } else {
      router.replace("/");
    }
  }, [router]);

  if (!order) return null;

  return (
    <div className="confirmation">
      <FiCheckCircle className="confirmation__icon" size={64} />
      <h1>{t("confirmation.title")}</h1>
      <p className="confirmation__subtitle">{t("confirmation.subtitle")}</p>

      <div className="confirmation__box">
        <span>{t("confirmation.orderNumber")}</span>
        <strong>{order.orderNumber}</strong>
      </div>

      {order.email && (
        <p className="confirmation__email">
          {t("confirmation.emailInfo")} <strong>{order.email}</strong>
        </p>
      )}

      <Link href="/shop" className="btn btn--primary btn--lg">
        {t("confirmation.continue")}
      </Link>
    </div>
  );
}
