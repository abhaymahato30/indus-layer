import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  ShoppingCart,
  LoaderCircle,
  AlertCircle,
  UserRound,
  Trash2,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

import {
  updateCartItem,
  removeCartItem,
  clearCart,
} from "../services/cartService";

import CartItem from "../components/CartItem";

function Cart() {
  const navigate = useNavigate();

  const {
    token,
    isAuthenticated,
    loading: authLoading,
    sessionError,
  } = useAuth();

  const {
    cart,
    itemCount,
    loading: cartLoading,
    error,
    refreshCart,
  } = useCart();

  const [mutating, setMutating] = useState(false);
  const [actionError, setActionError] = useState("");

  const mutationLock = useRef(false);

  const isEmpty = !cart || !cart.items?.length;

  const hasUnavailableItems =
    cart?.items?.some((item) => !item.isAvailable) ?? false;

  // Enable test checkout only in development.
  const checkoutEnabled = import.meta.env.DEV;

  const canCheckout =
    checkoutEnabled &&
    isAuthenticated &&
    !authLoading &&
    !cartLoading &&
    !error &&
    !isEmpty &&
    !mutating &&
    !hasUnavailableItems;

  function formatPrice(price) {
    if (typeof price !== "number" || !Number.isFinite(price)) {
      return "—";
    }

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: cart?.currency || "INR",
      maximumFractionDigits: 2,
    }).format(price);
  }

  // Execute one cart modification at a time.
  async function performCartAction(action) {
    if (!token || !isAuthenticated || mutationLock.current) {
      return;
    }

    mutationLock.current = true;

    setMutating(true);
    setActionError("");

    try {
      await action();
      await refreshCart();
    } catch (error) {
      setActionError(
        error.message || "Unable to update your cart."
      );
    } finally {
      mutationLock.current = false;
      setMutating(false);
    }
  }

  async function handleUpdate(itemDocumentId, quantity) {
    if (
      !Number.isSafeInteger(quantity) ||
      quantity < 1 ||
      quantity > 100
    ) {
      setActionError("Quantity must be between 1 and 100.");
      return;
    }

    await performCartAction(() =>
      updateCartItem(token, itemDocumentId, quantity)
    );
  }

  async function handleRemove(itemDocumentId) {
    await performCartAction(() =>
      removeCartItem(token, itemDocumentId)
    );
  }

  async function handleClear() {
    if (!window.confirm("Remove all items from your cart?")) {
      return;
    }

    await performCartAction(() => clearCart(token));
  }

  function handleCheckout() {
    if (!canCheckout || mutationLock.current) {
      return;
    }

    navigate("/checkout");
  }

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Back Navigation */}
        <Link
          to="/products"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-black"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>

        {/* Page Heading */}
        <div className="mb-10 border-b border-black/10 pb-8">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            INDUSLAYER Store
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Shopping Cart
          </h1>

          {isAuthenticated && !cartLoading && !error && (
            <p className="mt-4 text-sm text-gray-600">
              {itemCount}{" "}
              {itemCount === 1 ? "unit" : "units"} in your cart
            </p>
          )}

        </div>

        {/* Action Error */}
        {isAuthenticated && actionError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={18} className="shrink-0" />
            {actionError}
          </div>
        )}

        {/* Loading State */}
        {(authLoading || (isAuthenticated && cartLoading)) ? (

          <div
            role="status"
            className="flex flex-col items-center justify-center py-24 text-gray-500"
          >
            <LoaderCircle
              size={32}
              className="mb-4 animate-spin"
            />

            <p>Loading your shopping cart...</p>
          </div>

        ) : !isAuthenticated ? (

          /* Guest Customer */
          <div className="rounded-2xl border border-black/10 bg-gray-50 px-6 py-20 text-center">

            <UserRound
              size={48}
              className="mx-auto mb-6 text-gray-400"
            />

            <h2 className="text-2xl font-bold">
              Sign in to view your cart
            </h2>

            <p className="mx-auto mt-4 max-w-md text-gray-600">
              Log in to your INDUSLAYER account to access
              your shopping cart and selected products.
            </p>

            {sessionError && (
              <p
                role="alert"
                className="mt-4 text-sm text-red-600"
              >
                {sessionError}
              </p>
            )}

            <Link
              to="/login"
              className="mt-8 inline-block rounded-lg bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Sign In
            </Link>

          </div>

        ) : error ? (

          /* Error State */
          <div
            role="alert"
            className="rounded-2xl border border-black/10 bg-gray-50 px-6 py-16 text-center"
          >

            <AlertCircle
              size={40}
              className="mx-auto mb-5 text-gray-500"
            />

            <h2 className="text-xl font-bold">
              Unable to load your cart
            </h2>

            <p className="mt-4 text-sm text-gray-600">
              {error}
            </p>

            <button
              type="button"
              onClick={refreshCart}
              className="mt-6 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Try Again
            </button>

          </div>

        ) : isEmpty ? (

          /* Empty Cart */
          <div className="rounded-2xl border border-black/10 bg-gray-50 px-6 py-20 text-center">

            <ShoppingCart
              size={56}
              className="mx-auto mb-6 text-gray-400"
            />

            <h2 className="text-2xl font-bold">
              Your cart is empty
            </h2>

            <p className="mx-auto mt-4 max-w-md text-gray-600">
              Explore our range of industrial products
              and engineering components to get started.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-block rounded-lg bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Explore Products
            </Link>

          </div>

        ) : (

          /* Active Cart */
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            <div className="lg:col-span-2">

              {/* Unavailable Items Warning */}
              {hasUnavailableItems && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >

                  <AlertCircle
                    size={18}
                    className="shrink-0"
                  />

                  <p>
                    Some items are unavailable. Adjust their
                    quantities or remove them before checkout.
                  </p>

                </div>
              )}

              <div className="overflow-hidden rounded-2xl border border-black/10">

                {/* Cart Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 px-6 py-5">

                  <div>

                    <h2 className="text-xl font-bold">
                      Cart Items
                    </h2>

                    <p className="mt-1 text-xs text-gray-500">
                      {cart.items.length}{" "}
                      {cart.items.length === 1 ? "item" : "items"}
                    </p>

                  </div>

                  <button
                    type="button"
                    disabled={mutating}
                    onClick={handleClear}
                    className="inline-flex items-center gap-2 text-xs font-medium text-gray-500 transition hover:text-red-600 disabled:opacity-50"
                  >
                    <Trash2 size={15} />
                    Clear Cart
                  </button>

                </div>

                {mutating && (
                  <div
                    role="status"
                    className="flex items-center gap-2 border-b border-black/10 bg-gray-50 px-6 py-3 text-xs text-gray-600"
                  >

                    <LoaderCircle
                      size={16}
                      className="animate-spin"
                    />

                    Updating your cart...

                  </div>
                )}

                {/* Cart Items */}
                <div className="divide-y divide-black/10">

                  {cart.items.map((item) => (
                    <CartItem
                      key={`${item.documentId}-${item.quantity}`}
                      item={item}
                      currency={cart.currency || "INR"}
                      disabled={mutating}
                      onUpdate={handleUpdate}
                      onRemove={handleRemove}
                    />
                  ))}

                </div>

              </div>

            </div>

            {/* Order Summary */}
            <aside className="rounded-2xl border border-black/10 bg-gray-50 p-6 lg:sticky lg:top-32">

              <h2 className="text-xl font-bold">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">

                <div className="flex items-center justify-between text-sm">

                  <span className="text-gray-600">
                    Total Items
                  </span>

                  <span className="font-semibold">
                    {cart.items.length}
                  </span>

                </div>

                <div className="flex items-center justify-between text-sm">

                  <span className="text-gray-600">
                    Total Units
                  </span>

                  <span className="font-semibold">
                    {itemCount}
                  </span>

                </div>

                <div className="flex items-center justify-between text-sm">

                  <span className="text-gray-600">
                    Subtotal
                  </span>

                  <span className="font-semibold">
                    {formatPrice(cart.subtotal)}
                  </span>

                </div>

                <div className="flex items-center justify-between text-sm">

                  <span className="text-gray-600">
                    Shipping
                  </span>

                  <span className="text-xs text-gray-500">
                    At checkout
                  </span>

                </div>

                <div className="flex items-center justify-between text-sm">

                  <span className="text-gray-600">
                    Taxes
                  </span>

                  <span className="text-xs text-gray-500">
                    At checkout
                  </span>

                </div>

              </div>

              <div className="my-6 border-t border-black/10" />

              <div className="mb-6 flex items-center justify-between gap-3">

                <span className="font-bold">
                  Estimated Total
                </span>

                <span className="text-xl font-bold">
                  {formatPrice(cart.subtotal)}
                </span>

              </div>

              {hasUnavailableItems && (
                <p className="mb-4 text-xs text-red-600">
                  Unavailable items are excluded from the subtotal.
                </p>
              )}

              {/* Checkout Button */}
              <button
                type="button"
                onClick={handleCheckout}
                disabled={!canCheckout}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>

              <p className="mt-4 text-center text-xs text-gray-500">
                {!checkoutEnabled
                  ? "Checkout integration coming soon."
                  : hasUnavailableItems
                  ? "Resolve unavailable items before checkout."
                  : mutating
                  ? "Please wait while your cart is updated."
                  : "Review your order and select a delivery address."}
              </p>

            </aside>

          </div>

        )}

      </div>
    </section>
  );
}

export default Cart;