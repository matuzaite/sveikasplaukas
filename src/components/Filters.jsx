"use client";

import { useTranslation } from "react-i18next";
import { categories, brands } from "../data/products";
import { localized } from "../utils";

export default function Filters({ filters, setFilters, bounds, onClear, open = false, id }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "lt";

  const toggleArray = (key, value) => {
    setFilters((f) => {
      const set = new Set(f[key]);
      set.has(value) ? set.delete(value) : set.add(value);
      return { ...f, [key]: [...set] };
    });
  };

  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  return (
    <aside id={id} className={`filters ${open ? "filters--open" : ""}`}>
      <div className="filters__group filters__group--search">
        <label className="filters__label" htmlFor="search">
          {t("shop.search")}
        </label>
        <input
          id="search"
          type="search"
          className="filters__search"
          placeholder={t("shop.searchPlaceholder")}
          value={filters.search}
          onChange={(e) => update("search", e.target.value)}
        />
      </div>

      <div className="filters__group">
        <h3 className="filters__title">{t("shop.categories")}</h3>
        {categories.map((c) => (
          <label key={c.id} className="filters__check">
            <input
              type="checkbox"
              checked={filters.categories.includes(c.id)}
              onChange={() => toggleArray("categories", c.id)}
            />
            <span className="filters__swatch" style={{ background: c.color }} />
            {localized(c.name, lang)}
          </label>
        ))}
      </div>

      <div className="filters__group">
        <h3 className="filters__title">{t("shop.brands")}</h3>
        {brands.map((b) => (
          <label key={b} className="filters__check">
            <input
              type="checkbox"
              checked={filters.brands.includes(b)}
              onChange={() => toggleArray("brands", b)}
            />
            {b}
          </label>
        ))}
      </div>

      <div className="filters__group">
        <h3 className="filters__title">{t("shop.priceRange")}</h3>
        <div className="filters__price">
          <input
            type="number"
            min={bounds.min}
            max={filters.maxPrice}
            value={filters.minPrice}
            onChange={(e) => update("minPrice", Number(e.target.value))}
            aria-label="min"
          />
          <span>–</span>
          <input
            type="number"
            min={filters.minPrice}
            max={bounds.max}
            value={filters.maxPrice}
            onChange={(e) => update("maxPrice", Number(e.target.value))}
            aria-label="max"
          />
          <span className="filters__currency">€</span>
        </div>
        <input
          type="range"
          min={bounds.min}
          max={bounds.max}
          value={filters.maxPrice}
          onChange={(e) => update("maxPrice", Number(e.target.value))}
          className="filters__slider"
        />
      </div>

      <button className="btn btn--outline btn--block" onClick={onClear}>
        {t("shop.clear")}
      </button>
    </aside>
  );
}
