import { getCategory } from "../data/products";

// A self-contained generated product visual. If a product provides a real
// `image` (imported asset or URL) it is used instead of the SVG placeholder.
// This keeps the shop fully offline while leaving a one-field path to real
// photos later.
export default function ProductImage({ product, className = "" }) {
  const category = getCategory(product.categoryId);
  const color = category?.color || "#c9a27d";

  if (product.image) {
    return (
      <img
        src={product.image}
        alt={product.name?.lt || product.slug}
        className={`product-image ${className}`}
        loading="lazy"
      />
    );
  }

  const initials = product.brand
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <svg
      className={`product-image ${className}`}
      viewBox="0 0 300 300"
      role="img"
      aria-label={product.name?.lt || product.slug}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${product.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0.40" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#bg-${product.id})`} />
      {/* Stylised bottle */}
      <g transform="translate(150 160)">
        <rect x="-38" y="-70" width="76" height="150" rx="14" fill="#fff" opacity="0.92" />
        <rect x="-38" y="-10" width="76" height="90" rx="14" fill={color} opacity="0.85" />
        <rect x="-16" y="-92" width="32" height="26" rx="6" fill={color} />
        <rect x="-20" y="-98" width="40" height="10" rx="5" fill={color} opacity="0.7" />
        <text
          x="0"
          y="40"
          textAnchor="middle"
          fontFamily="sans-serif"
          fontSize="26"
          fontWeight="700"
          fill="#fff"
        >
          {initials}
        </text>
      </g>
    </svg>
  );
}
