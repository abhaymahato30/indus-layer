
function VariantSelector({
  variants,
  selectedVariant,
  onSelect,
  currency = "INR",
  requiresQuotations = false,
}) {
  if (variants.length === 0) {
    return null;
  }

  function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(price);
  }

  return (
    <div className="mt-8">

      <h2 className="text-lg font-bold">
        Select Variant
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Choose the configuration that suits your requirements.
      </p>

      <div
        role="group"
        aria-label="Product variants"
        className="mt-5 space-y-3"
      >
        {variants.map((variant) => {
          const isSelected =
            selectedVariant?.documentId === variant.documentId;

          const attributes = [
            variant.material,
            variant.size,
            variant.color,
            variant.finish,
          ].filter(Boolean);

          return (
            <button
              key={variant.documentId}
              type="button"
              onClick={() => onSelect(variant.documentId)}
              aria-pressed={isSelected}
              className={`w-full rounded-xl border-2 p-4 text-left transition ${
                isSelected
                  ? "border-black bg-gray-50"
                  : "border-black/10 bg-white hover:border-black/40"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">

                <div className="flex min-w-0 items-center gap-3">

                  {/* Selection Indicator */}
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? "border-black"
                        : "border-gray-300"
                    }`}
                  >
                    {isSelected && (
                      <span className="h-3 w-3 rounded-full bg-black" />
                    )}
                  </span>

                  {/* Variant Details */}
                  <div className="min-w-0">
                    <p className="break-words text-sm font-bold">
                      {variant.sku}
                    </p>

                    {attributes.length > 0 && (
                      <p className="mt-1 text-xs capitalize text-gray-500">
                        {attributes.join(" · ")}
                      </p>
                    )}
                  </div>
                </div>

                {/* Variant Price */}
                <span className="text-sm font-semibold">
                  {requiresQuotations
                    ? "Price on Request"
                    : variant.price != null
                      ? formatPrice(variant.price)
                      : "Price unavailable"}
                </span>

              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Variant Specifications */}
      {selectedVariant && (
        <div className="mt-6 rounded-xl border border-black/10 bg-gray-50 p-5">

          <h3 className="mb-4 text-sm font-bold">
            Selected Configuration
          </h3>

          <dl className="space-y-3">
            {[
              ["SKU", selectedVariant.sku],
              ["Material", selectedVariant.material],
              ["Size", selectedVariant.size],
              ["Color", selectedVariant.color],
              ["Finish", selectedVariant.finish],
            ]
              .filter(([, value]) => Boolean(value))
              .map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 text-sm"
                >
                  <dt className="text-gray-500">
                    {label}
                  </dt>

                  <dd className="break-words text-right font-medium">
                    {value}
                  </dd>
                </div>
              ))}
          </dl>

        </div>
      )}

    </div>
  );
}

export default VariantSelector;
