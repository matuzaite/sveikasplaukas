// =====================================================================
// Cookie consent store. Only essential cookies are used until the visitor
// explicitly agrees. Analytics / marketing scripts must gate themselves on
// hasConsent("analytics") / hasConsent("marketing") before loading.
// =====================================================================
const KEY = "cookie-consent";

// Read the saved consent object, or null if the visitor hasn't chosen yet.
export function getConsent() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Persist a choice and notify listeners (same-tab) so scripts can react.
export function setConsent({ analytics = false, marketing = false }) {
  const value = { analytics, marketing, date: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* ignore */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("consentchange", { detail: value }));
  }
  return value;
}

// Has the visitor granted consent for a given category?
export function hasConsent(category) {
  const c = getConsent();
  return Boolean(c && c[category]);
}
