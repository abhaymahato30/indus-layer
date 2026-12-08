
export const MAX_CART_ITEM_QUANTITY = 100;

export function getPurchaseEligibility({
  product,
  selectedVariant,
  availability,
  loading = false,
  error = "",
}) {
  function unavailable(reason) {
    return {
      canPurchase: false,
      maxQuantity: 0,
      reason,
    };
  }

  // Product availability
  if (!product) {
    return unavailable("Product unavailable");
  }

  // Quotation-only products
  if (product.requiresQuotations) {
    return unavailable("Quotation required");
  }

  // Variant selection
  const hasVariants =
    (product.product_variants?.length ?? 0) > 0;

  if (hasVariants && !selectedVariant) {
    return unavailable("Please select a variant");
  }

  if (selectedVariant && !selectedVariant.isActive) {
    return unavailable("Selected variant is unavailable");
  }

  // Validate price
  const price = selectedVariant
    ? selectedVariant.price
    : product.price;

  if (!Number.isSafeInteger(price) || price < 0) {
    return unavailable("Price unavailable");
  }

  // Inventory loading
  if (loading) {
    return unavailable("Checking availability...");
  }

  // Inventory error
  if (error) {
    return unavailable("Unable to check availability");
  }

  if (!availability) {
    return unavailable("Availability unknown");
  }

  const {
    status,
    availableQuantity,
    allowBackorder,
  } = availability;

  // Validate stock status
  if (status === "out_of_stock") {
    return unavailable("Out of stock");
  }

  if (status === "quotation_required") {
    return unavailable("Quotation required");
  }

  if (
    !["in_stock", "low_stock", "backorder"].includes(status)
  ) {
    return unavailable("Availability unknown");
  }

  // Validate available quantity
  if (
    !Number.isSafeInteger(availableQuantity) ||
    availableQuantity < 0
  ) {
    return unavailable("Availability unknown");
  }

  // Backorder products
  if (allowBackorder === true) {
    return {
      canPurchase: true,
      maxQuantity: MAX_CART_ITEM_QUANTITY,
      reason: "",
    };
  }

  // Standard stock limit
  if (availableQuantity === 0) {
    return unavailable("Out of stock");
  }

  return {
    canPurchase: true,
    maxQuantity: Math.min(
      availableQuantity,
      MAX_CART_ITEM_QUANTITY
    ),
    reason: "",
  };
}

export function calculateSubtotal(unitPrice, quantity) {
  if (
    !Number.isSafeInteger(unitPrice) ||
    unitPrice < 0
  ) {
    return null;
  }

  if (
    !Number.isSafeInteger(quantity) ||
    quantity < 1
  ) {
    return null;
  }

  const subtotal = unitPrice * quantity;

  if (!Number.isSafeInteger(subtotal)) {
    return null;
  }

  return subtotal;
}
