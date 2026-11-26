import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { products, priceBounds } from "../data/products";
import { localized } from "../utils";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";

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
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [filters, setFilters] = useState(() => makeInitial(categoryParam));

  // Keep in sync when navigating from a category tile on the home page.
  useEffect(() => {
    if (categoryParam) {
      setFilters((f) => ({ ...f, categories: [categoryParam] }));
    }
  }, [categoryParam]);

  const clear = () => {
    setFilters(makeInitial(null));
    setSearchParams({});
  };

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
          <label className="shop__sort">
            {t("shop.sort")}:
            <select
              value={filters.sort}
              onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
            >
              <option value="featured">{t("shop.sortFeatured")}</option>
              <option value="priceAsc">{t("shop.sortPriceAsc")}</option>
              <option value="priceDesc">{t("shop.sortPriceDesc")}</option>
              <option value="rating">{t("shop.sortRating")}</option>
            </select>
          </label>
        </div>
      </div>

      <div className="shop__layout">
        <Filters filters={filters} setFilters={setFilters} bounds={bounds} onClear={clear} />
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
