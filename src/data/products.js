// Catalog data for the hair-products shop.
// Each product has bilingual (lt/en) name + description so the whole
// catalog translates with the language switch. To use a real photo for a
// product, set its `image` field to an imported asset or URL — the
// generated placeholder is only used when `image` is null.

import shampooCream from "../assets/products/shampoo-cream.jpg";
import shampooFans from "../assets/products/shampoo-fans.jpg";
import shampooBlack from "../assets/products/shampoo-black.jpg";
import shampooDark from "../assets/products/shampoo-dark.jpg";
import duoShelf from "../assets/products/duo-shelf.jpg";
import duoCream from "../assets/products/duo-cream.jpg";
import duoHands from "../assets/products/duo-hands.jpg";
import pumpTray from "../assets/products/pump-tray.jpg";
import pumpLinen from "../assets/products/pump-linen.jpg";
import pumpWhite from "../assets/products/pump-white.jpg";
import oilAmber from "../assets/products/oil-amber.jpg";
import oilApothecary from "../assets/products/oil-apothecary.jpg";
import bottleGreen from "../assets/products/bottle-green.jpg";
import bottlesColor from "../assets/products/bottles-color.jpg";

export const categories = [
  { id: "shampoo", name: { lt: "Šampūnai", en: "Shampoos" }, color: "#c9a27d" },
  { id: "conditioner", name: { lt: "Kondicionieriai", en: "Conditioners" }, color: "#8fb3a7" },
  { id: "mask", name: { lt: "Kaukės ir priežiūra", en: "Masks & Treatments" }, color: "#b98ca8" },
  { id: "oil", name: { lt: "Aliejai ir serumai", en: "Oils & Serums" }, color: "#d1a24a" },
  { id: "styling", name: { lt: "Formavimo priemonės", en: "Styling" }, color: "#7d9bc9" },
  { id: "color", name: { lt: "Plaukų dažai", en: "Hair Color" }, color: "#c97d7d" },
];

export const brands = [
  "Lumière",
  "Botanica",
  "Keratin Pro",
  "Silk & Co",
  "Naturelle",
  "Argan Gold",
];

export const products = [
  {
    id: 1,
    slug: "lumiere-repair-shampoo",
    categoryId: "shampoo",
    brand: "Lumière",
    name: { lt: "Atkuriamasis šampūnas", en: "Repair Shampoo" },
    description: {
      lt: "Giliai maitinantis šampūnas pažeistiems plaukams su keratinu ir argano aliejumi.",
      en: "Deeply nourishing shampoo for damaged hair with keratin and argan oil.",
    },
    price: 14.9,
    volume: "300 ml",
    rating: 4.6,
    badge: { lt: "Bestseleris", en: "Bestseller" },
    image: null,
  },
  {
    id: 2,
    slug: "botanica-volume-shampoo",
    categoryId: "shampoo",
    brand: "Botanica",
    name: { lt: "Apimties suteikiantis šampūnas", en: "Volumizing Shampoo" },
    description: {
      lt: "Suteikia plaukams apimties ir lengvumo, tinka ploniems plaukams.",
      en: "Adds volume and lightness, ideal for fine hair.",
    },
    price: 11.5,
    volume: "250 ml",
    rating: 4.3,
    badge: null,
    image: null,
  },
  {
    id: 3,
    slug: "naturelle-sensitive-shampoo",
    categoryId: "shampoo",
    brand: "Naturelle",
    name: { lt: "Švelnus šampūnas jautriai galvos odai", en: "Gentle Shampoo for Sensitive Scalp" },
    description: {
      lt: "Be sulfatų, raminantis aloe vera ir ramunėlių ekstraktas.",
      en: "Sulfate-free, soothing aloe vera and chamomile extract.",
    },
    price: 13.2,
    volume: "300 ml",
    rating: 4.7,
    badge: { lt: "Naujiena", en: "New" },
    image: null,
  },
  {
    id: 4,
    slug: "silk-co-smoothing-conditioner",
    categoryId: "conditioner",
    brand: "Silk & Co",
    name: { lt: "Glotninantis kondicionierius", en: "Smoothing Conditioner" },
    description: {
      lt: "Suvaldo pūkuotumą ir palengvina plaukų iššukavimą.",
      en: "Tames frizz and makes detangling effortless.",
    },
    price: 12.9,
    volume: "250 ml",
    rating: 4.5,
    badge: null,
    image: null,
  },
  {
    id: 5,
    slug: "lumiere-color-conditioner",
    categoryId: "conditioner",
    brand: "Lumière",
    name: { lt: "Kondicionierius dažytiems plaukams", en: "Conditioner for Colored Hair" },
    description: {
      lt: "Apsaugo spalvą ir suteikia blizgesio dažytiems plaukams.",
      en: "Protects color and adds shine to colored hair.",
    },
    price: 15.4,
    volume: "250 ml",
    rating: 4.4,
    badge: null,
    image: null,
  },
  {
    id: 6,
    slug: "keratin-pro-deep-mask",
    categoryId: "mask",
    brand: "Keratin Pro",
    name: { lt: "Intensyvi keratino kaukė", en: "Intensive Keratin Mask" },
    description: {
      lt: "Atkuria struktūrą ir stiprina pažeistus, trapius plaukus.",
      en: "Restores structure and strengthens damaged, brittle hair.",
    },
    price: 19.9,
    volume: "200 ml",
    rating: 4.8,
    badge: { lt: "Bestseleris", en: "Bestseller" },
    image: null,
  },
  {
    id: 7,
    slug: "botanica-hydration-mask",
    categoryId: "mask",
    brand: "Botanica",
    name: { lt: "Drėkinamoji kaukė", en: "Hydration Mask" },
    description: {
      lt: "Sodri kaukė sausiems plaukams su kokoso ir sviesto medžio aliejumi.",
      en: "Rich mask for dry hair with coconut and shea butter.",
    },
    price: 17.5,
    volume: "200 ml",
    rating: 4.6,
    badge: null,
    image: null,
  },
  {
    id: 8,
    slug: "argan-gold-hair-oil",
    categoryId: "oil",
    brand: "Argan Gold",
    name: { lt: "Argano plaukų aliejus", en: "Argan Hair Oil" },
    description: {
      lt: "Lengvas aliejus, suteikiantis blizgesio ir maitinantis plaukų galiukus.",
      en: "Lightweight oil that adds shine and nourishes hair ends.",
    },
    price: 22.0,
    volume: "100 ml",
    rating: 4.9,
    badge: { lt: "Bestseleris", en: "Bestseller" },
    image: null,
  },
  {
    id: 9,
    slug: "naturelle-repair-serum",
    categoryId: "oil",
    brand: "Naturelle",
    name: { lt: "Atkuriamasis serumas", en: "Repair Serum" },
    description: {
      lt: "Koncentruotas serumas skeltiems galiukams ir pažeistiems plaukams.",
      en: "Concentrated serum for split ends and damaged hair.",
    },
    price: 18.3,
    volume: "50 ml",
    rating: 4.5,
    badge: { lt: "Naujiena", en: "New" },
    image: null,
  },
  {
    id: 10,
    slug: "silk-co-heat-protect-spray",
    categoryId: "styling",
    brand: "Silk & Co",
    name: { lt: "Apsauginis purškiklis nuo karščio", en: "Heat Protection Spray" },
    description: {
      lt: "Apsaugo plaukus iki 230°C formuojant plaukų džiovintuvu ar žnyplėmis.",
      en: "Protects hair up to 230°C when blow-drying or straightening.",
    },
    price: 13.9,
    volume: "150 ml",
    rating: 4.4,
    badge: null,
    image: null,
  },
  {
    id: 11,
    slug: "lumiere-styling-mousse",
    categoryId: "styling",
    brand: "Lumière",
    name: { lt: "Formavimo putos", en: "Styling Mousse" },
    description: {
      lt: "Suteikia tvirtą fiksaciją ir apimtį be lipnumo.",
      en: "Provides strong hold and volume without stickiness.",
    },
    price: 10.9,
    volume: "200 ml",
    rating: 4.2,
    badge: null,
    image: null,
  },
  {
    id: 12,
    slug: "botanica-sea-salt-spray",
    categoryId: "styling",
    brand: "Botanica",
    name: { lt: "Jūros druskos purškiklis", en: "Sea Salt Spray" },
    description: {
      lt: "Sukuria natūralų paplūdimio efektą ir tekstūrą.",
      en: "Creates a natural beachy texture and matte finish.",
    },
    price: 12.4,
    volume: "150 ml",
    rating: 4.1,
    badge: null,
    image: null,
  },
  {
    id: 13,
    slug: "keratin-pro-color-chestnut",
    categoryId: "color",
    brand: "Keratin Pro",
    name: { lt: "Plaukų dažai – Kaštoninė", en: "Hair Color – Chestnut" },
    description: {
      lt: "Ilgai išliekantys dažai su keratinu, padengiantys žilus plaukus.",
      en: "Long-lasting color with keratin, full gray coverage.",
    },
    price: 9.9,
    volume: "1 vnt.",
    rating: 4.3,
    badge: null,
    image: null,
  },
  {
    id: 14,
    slug: "keratin-pro-color-blonde",
    categoryId: "color",
    brand: "Keratin Pro",
    name: { lt: "Plaukų dažai – Šviesi blondinė", en: "Hair Color – Light Blonde" },
    description: {
      lt: "Skaistinantys dažai be amoniako, su maitinančiais aliejais.",
      en: "Brightening ammonia-free color with nourishing oils.",
    },
    price: 9.9,
    volume: "1 vnt.",
    rating: 4.0,
    badge: null,
    image: null,
  },
  {
    id: 15,
    slug: "naturelle-color-black",
    categoryId: "color",
    brand: "Naturelle",
    name: { lt: "Plaukų dažai – Juoda", en: "Hair Color – Black" },
    description: {
      lt: "Sodri, intensyvi spalva su augaliniais ekstraktais.",
      en: "Rich, intense color with botanical extracts.",
    },
    price: 10.5,
    volume: "1 vnt.",
    rating: 4.4,
    badge: { lt: "Naujiena", en: "New" },
    image: null,
  },
  {
    id: 16,
    slug: "argan-gold-leave-in",
    categoryId: "oil",
    brand: "Argan Gold",
    name: { lt: "Nenuplaunamas purškiklis", en: "Leave-in Spray" },
    description: {
      lt: "Dvifazis purškiklis, palengvinantis iššukavimą ir drėkinantis.",
      en: "Two-phase spray that detangles and hydrates.",
    },
    price: 16.8,
    volume: "150 ml",
    rating: 4.6,
    badge: null,
    image: null,
  },
  {
    id: 17,
    slug: "silk-co-daily-shampoo",
    categoryId: "shampoo",
    brand: "Silk & Co",
    name: { lt: "Kasdienis šampūnas", en: "Daily Shampoo" },
    description: {
      lt: "Švelnus kasdienis šampūnas visų tipų plaukams.",
      en: "Gentle everyday shampoo for all hair types.",
    },
    price: 9.5,
    volume: "400 ml",
    rating: 4.2,
    badge: null,
    image: null,
  },
  {
    id: 18,
    slug: "keratin-pro-strength-conditioner",
    categoryId: "conditioner",
    brand: "Keratin Pro",
    name: { lt: "Stiprinantis kondicionierius", en: "Strengthening Conditioner" },
    description: {
      lt: "Mažina plaukų slinkimą ir stiprina nuo šaknų iki galiukų.",
      en: "Reduces breakage and strengthens from root to tip.",
    },
    price: 14.2,
    volume: "250 ml",
    rating: 4.5,
    badge: { lt: "Bestseleris", en: "Bestseller" },
    image: null,
  },
];

// Real product photos (Unsplash), mapped by slug. A few are reused across
// visually similar items. To replace any image, swap the import above.
const productImages = {
  "lumiere-repair-shampoo": shampooCream,
  "botanica-volume-shampoo": shampooFans,
  "naturelle-sensitive-shampoo": shampooBlack,
  "silk-co-daily-shampoo": shampooDark,
  "silk-co-smoothing-conditioner": duoShelf,
  "lumiere-color-conditioner": duoCream,
  "keratin-pro-strength-conditioner": duoHands,
  "keratin-pro-deep-mask": pumpTray,
  "botanica-hydration-mask": pumpLinen,
  "argan-gold-hair-oil": oilAmber,
  "naturelle-repair-serum": oilApothecary,
  "argan-gold-leave-in": pumpWhite,
  "silk-co-heat-protect-spray": bottleGreen,
  "lumiere-styling-mousse": bottlesColor,
  "botanica-sea-salt-spray": pumpWhite,
  "keratin-pro-color-chestnut": shampooDark,
  "keratin-pro-color-blonde": shampooCream,
  "naturelle-color-black": shampooBlack,
};

products.forEach((p) => {
  if (productImages[p.slug]) p.image = productImages[p.slug];
});

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);
export const getCategory = (id) => categories.find((c) => c.id === id);
export const priceBounds = () => {
  const prices = products.map((p) => p.price);
  return { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) };
};
