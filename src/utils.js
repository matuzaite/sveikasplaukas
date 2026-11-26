// Localise a {lt, en} field to the current language, falling back to LT.
export function localized(field, lang) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return field[lang] || field.lt || field.en || "";
}

// Format a number as a EUR price string, e.g. 14.9 -> "14,90 €" (LT style).
export function formatPrice(value) {
  return `${value.toFixed(2).replace(".", ",")} €`;
}
