
import { ShoppingCart, LoaderCircle } from "lucide-react";

import QuantitySelector from "./QuantitySelector";

import {
  getPurchaseEligibility,
  calculateSubtotal,
} from "../utils/purchase";

function PurchaseControls({
  product,
  selectedVariant,
  availability,
  stockLoading = false,
  stockError = "",
  quantity = 1,
  onQuantityChange,
  onAddToCart,
  addingToCart = false,
}) {
  // Quotation products use separate controls
  if (!product || product.requiresQuotations) {
    return null;
  }

  // Purchase eligibility
  const {
    canPurchase,
    maxQuantity,
    reason,
  } = getPurchaseEligibility({
    product,
    selectedVariant,
    availability,
    loading: stockLoading,
    error: stockError,
  });

  // Current unit price
  const unitPrice = selectedVariant
    ? selectedVariant.price
    : product.price;

  // Validate selected quantity
  const validQuantity =
    Number.isSafeInteger(quantity) &&
    quantity >= 1 &&
    quantity <= maxQuantity;

  // Estimated subtotal
  const subtotal =
    canPurchase && validQuantity
      ? calculateSubtotal(unitPrice, quantity)
      : null;

  // Add to Cart eligibility
  const canAddToCart =
    canPurchase &&
    validQuantity &&
    subtotal !== null &&
    !addingToCart &&
    typeof onAddToCart === "function";

  function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: product.currency || "INR",
      maximumFractionDigits: 2,
    }).format(price);
  }

  function handleAddToCart() {
    if (!canAddToCart) {
      return;
    }

    onAddToCart(quantity);
  }

  return (
    <div className="mt-8 space-y-6">

      {/* Quantity Selector */}
      <QuantitySelector
        quantity={quantity}
        onChange={onQuantityChange}
        min={1}
        max={maxQuantity}
        disabled={!canPurchase || addingToCart}
      />

      {/* Estimated Subtotal */}
      <div className="rounded-xl border border-black/10 bg-gray-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-gray-600">
            Estimated subtotal
          </p>

          <p className="text-2xl font-bold text-black">
            {subtotal !== null
              ? formatPrice(subtotal)
              : "—"}
          </p>
        </div>

        <p className="mt-3 text-xs leading-5 text-gray-500">
          Final taxes and delivery charges are
          calculated at checkout.
        </p>
      </div>

      {/* Add to Cart Button */}
      <button
        type="button"
        disabled={!canAddToCart}
        onClick={handleAddToCart}
        className="flex w-full items-center justify-center gap-3 rounded-lg bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
      >
        {addingToCart ? (
          <>
            <LoaderCircle
              size={20}
              className="animate-spin"
            />
            Adding to Cart...
          </>
        ) : (
          <>
            <ShoppingCart size={20} />

            {canPurchase
              ? "Add to Cart"
              : reason}
          </>
        )}
      </button>

      {/* Invalid Quantity */}
      {canPurchase && !validQuantity && (
        <p role="alert" className="text-sm text-red-600">
          Please select a valid quantity.
        </p>
      )}

      {/* Invalid Subtotal */}
      {canPurchase &&
        validQuantity &&
        subtotal === null && (
          <p role="alert" className="text-sm text-red-600">
            Order amount exceeds the supported limit.
          </p>
        )}

      {/* Cart Integration Pending */}
      {canPurchase &&
        typeof onAddToCart !== "function" && (
          <p className="text-xs text-gray-500">
            Online purchasing is currently unavailable.
          </p>
        )}

    </div>
  );
}

export default PurchaseControls;
