"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { FiSliders } from "react-icons/fi";
import { TbArrowsSort } from "react-icons/tb";
import { products, priceBounds } from "../data/products";
import { localized } from "../utils";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";
import SortSelect from "../components/SortSelect";

const bounds = priceBounds();

const makeInitial = (categoryParam) => ({
  search: "",
  categories: categoryParam ? [categoryParam] : [],
  brands: [],
  minPrice: bounds.min,
  maxPrice: bounds.max,
  sort: "featured",
});

export default function Shop() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "lt";
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoryParam = searchParams.get("category");

  const [filters, setFilters] = useState(() => makeInitial(categoryParam));
  // On mobile the filter panel is collapsed until the filter icon is tapped.
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Keep in sync when navigating from a category tile on the home page.
  useEffect(() => {
    if (categoryParam) {
      setFilters((f) => ({ ...f, categories: [categoryParam] }));
    }
  }, [categoryParam]);

  const clear = () => {
    setFilters(makeInitial(null));
    router.replace("/shop");
  };

  const sortControl = (
    <SortSelect
      value={filters.sort}
      onChange={(sort) => setFilters((f) => ({ ...f, sort }))}
      options={[
        { value: "featured", label: t("shop.sortFeatured") },
        { value: "priceAsc", label: t("shop.sortPriceAsc") },
        { value: "priceDesc", label: t("shop.sortPriceDesc") },
        { value: "rating", label: t("shop.sortRating") },
      ]}
    />
  );

  const visible = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    let list = products.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.categoryId))
        return false;
      if (filters.brands.length && !filters.brands.includes(p.brand)) return false;
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
      if (q) {
        const haystack = `${localized(p.name, lang)} ${p.brand} ${localized(
          p.description,
          lang
        )}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    switch (filters.sort) {
      case "priceAsc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "priceDesc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
  }, [filters, lang]);

  return (
    <div className="shop">
      <div className="shop__header">
        <h1>{t("shop.title")}</h1>
        <div className="shop__toolbar">
          <span className="shop__count">
            {t("shop.results", { count: visible.length })}
          </span>
          <div className="shop__sort shop__sort--desktop">
            <span>{t("shop.sort")}:</span>
            {sortControl}
          </div>
        </div>
      </div>

      {/* Mobile-only controls: search stays visible; filter toggle + sort below */}
      <div className="shop__mobilebar">
        <input
          type="search"
          className="shop__search"
          placeholder={t("shop.searchPlaceholder")}
          value={filters.search}
          onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
          aria-label={t("shop.search")}
        />
        <div className="shop__mobilecontrols">
          <button
            type="button"
            className="shop__mobilebtn"
            onClick={() => setFiltersOpen((o) => !o)}
            aria-expanded={filtersOpen}
            aria-controls="shop-filters"
          >
            <FiSliders size={18} />
            {t("shop.filters")}
          </button>
          <div className="shop__mobilesort">
            <TbArrowsSort size={18} />
            {sortControl}
          </div>
        </div>
      </div>

      <div className="shop__layout">
        <Filters
          id="shop-filters"
          open={filtersOpen}
          filters={filters}
          setFilters={setFilters}
          bounds={bounds}
          onClear={clear}
        />
        <div className="shop__results">
          {visible.length === 0 ? (
            <p className="shop__empty">{t("shop.empty")}</p>
          ) : (
            <div className="product-grid">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
