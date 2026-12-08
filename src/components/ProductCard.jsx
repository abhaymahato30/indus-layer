
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Package } from "lucide-react";

function ProductCard({ product }) {
  const [imageFailed, setImageFailed] = useState(false);

  const image = product.images?.[0];

  const imageUrl =
    image?.formats?.small?.url || image?.url;

  const activeVariants =
    product.product_variants?.filter(
      (variant) => variant.isActive
    ) || [];

  const price = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: product.currency || "INR",
    maximumFractionDigits: 2,
  }).format(product.price);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white text-black transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10">

      {/* Product Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">

        {imageUrl && !imageFailed ? (
          <img
            src={imageUrl}
            alt={image?.alternativeText || product.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-gray-400">
            <Package size={48} strokeWidth={1} />
            <span className="text-xs">
              Image unavailable
            </span>
          </div>
        )}

        {product.requiresQuotations && (
          <span className="absolute left-4 top-4 rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white">
            Quote Required
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {product.category?.name && (
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500">
            {product.category.name}
          </p>
        )}

        <h3 className="text-xl font-bold tracking-tight">
          {product.name}
        </h3>

        {product.sku && (
          <p className="mt-2 text-xs text-gray-500">
            SKU: {product.sku}
          </p>
        )}

        {product.shortDescription && (
          <p className="mt-4 line-clamp-2 text-sm leading-6 text-gray-600">
            {product.shortDescription}
          </p>
        )}

        {/* Price and Variants */}
        <div className="mt-auto pt-6">

          {product.requiresQuotations ? (
            <p className="text-lg font-bold">
              Request a Quote
            </p>
          ) : (
            <p className="text-2xl font-bold">
              {price}
            </p>
          )}

          {activeVariants.length > 0 && (
            <p className="mt-2 text-xs text-gray-500">
              {activeVariants.length} active{" "}
              {activeVariants.length === 1
                ? "variant"
                : "variants"}
            </p>
          )}

          {/* Product Action */}
          <Link
            to={`/products/${product.slug}`}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-black px-5 py-3.5 text-sm font-bold text-white transition hover:bg-gray-800"
          >
            View Product
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

        </div>
      </div>
    </article>
  );
}

export default ProductCard;
