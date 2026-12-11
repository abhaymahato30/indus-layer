import { useState } from "react";
import {
  Package,
  CheckCircle,
  AlertCircle,
  Trash2,
} from "lucide-react";

import QuantitySelector from "./QuantitySelector";

function CartItem({
  item,
  currency = "INR",
  disabled = false,
  onUpdate,
  onRemove,
}) {
  const {
    product,
    variant,
    quantity,
    unitPrice,
    lineTotal,
    isAvailable,
    unavailableReason,
  } = item;

  const [draftQuantity, setDraftQuantity] = useState(quantity);

  const productName =
    product?.name || "Unavailable product";

  const sku = variant?.sku || product?.sku;

  const specifications = [
    { label: "Material", value: variant?.material },
    { label: "Size", value: variant?.size },
    { label: "Color", value: variant?.color },
    { label: "Finish", value: variant?.finish },
  ].filter((specification) => specification.value);

  function formatPrice(price) {
    if (typeof price !== "number" || !Number.isFinite(price)) {
      return "—";
    }

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: product?.currency || currency,
      maximumFractionDigits: 2,
    }).format(price);
  }

  return (
    <article className="p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row">

        {/* Product Image */}
        <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-gray-50">
          <Package size={36} className="text-gray-400" />
        </div>

        {/* Product Details */}
        <div className="min-w-0 flex-1">

          <h3 className="text-lg font-bold leading-snug">
            {productName}
          </h3>

          {sku && (
            <p className="mt-2 break-all text-xs text-gray-500">
              SKU: {sku}
            </p>
          )}

          {specifications.length > 0 && (
            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {specifications.map((specification) => (
                <div
                  key={specification.label}
                  className="text-xs"
                >
                  <dt className="inline text-gray-500">
                    {specification.label}:{" "}
                  </dt>

                  <dd className="inline font-medium">
                    {specification.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* Availability */}
          {isAvailable ? (
            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-green-700">
              <CheckCircle size={15} />
              Available
            </div>
          ) : (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-xs font-medium text-red-700"
            >
              <AlertCircle size={16} className="shrink-0" />

              <span>
                {unavailableReason ||
                  "This item is currently unavailable."}
              </span>
            </div>
          )}

          {/* Unit Price */}
          <div className="mt-5">
            <p className="text-xs text-gray-500">
              Unit Price
            </p>

            <p className="mt-1 text-sm font-semibold">
              {formatPrice(unitPrice)}
            </p>
          </div>

          {/* Quantity */}
          <div className="mt-5">
            <QuantitySelector
              quantity={draftQuantity}
              onChange={setDraftQuantity}
              min={1}
              max={100}
              disabled={disabled}
            />

            {draftQuantity !== quantity && (
              <div className="mt-3 flex items-center gap-4">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() =>
                    onUpdate(item.documentId, draftQuantity)
                  }
                  className="rounded-lg bg-black px-4 py-2 text-xs font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
                >
                  Update Quantity
                </button>

                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => setDraftQuantity(quantity)}
                  className="text-xs text-gray-500 hover:text-black disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Remove Item */}
          <button
            type="button"
            disabled={disabled}
            onClick={() => onRemove(item.documentId)}
            className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-gray-500 transition hover:text-red-600 disabled:opacity-50"
          >
            <Trash2 size={15} />
            Remove Item
          </button>

        </div>

        {/* Line Total */}
        <div className="shrink-0 border-t border-black/10 pt-4 sm:border-0 sm:pt-0 sm:text-right">

          <p className="text-xs text-gray-500">
            Item Total
          </p>

          <p className="mt-2 text-xl font-bold">
            {isAvailable ? formatPrice(lineTotal) : "—"}
          </p>

        </div>
      </div>
    </article>
  );
}

export default CartItem;