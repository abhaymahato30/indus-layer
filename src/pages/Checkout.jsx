import { useEffect, useRef, useState } from "react";

import {
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";

import {
  ArrowLeft,
  MapPin,
  Plus,
  ShoppingBag,
  LoaderCircle,
  AlertCircle,
  LockKeyhole,
  Package,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

import { getAddresses } from "../services/addressService";
import { checkout } from "../services/checkoutService";

function formatPrice(amount, currency = "INR") {
  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    return "—";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

function Checkout() {
  const {
    token,
    customer,
    isAuthenticated,
    loading,
  } = useAuth();

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-white">
        <LoaderCircle size={28} className="animate-spin" />
      </section>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ returnTo: "/checkout" }}
        replace
      />
    );
  }

  return (
    <CheckoutContent
      key={customer.documentId}
      token={token}
      customer={customer}
    />
  );
}

function CheckoutContent({ token, customer }) {
  const navigate = useNavigate();

  const {
    cart,
    loading: cartLoading,
    error: cartError,
    refreshCart,
  } = useCart();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [addressLoading, setAddressLoading] = useState(true);
  const [addressError, setAddressError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const submissionLock = useRef(false);

  const storageKey =
    `induslayer_checkout_${customer.documentId}`;

  const [pendingCheckout, setPendingCheckout] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(storageKey));
    } catch {
      return null;
    }
  });

  const currency = cart?.currency || "INR";
  const items = cart?.items || [];

  // Match existing Cart availability validation.
  const unavailableItems = items.filter(
    (item) => !item.isAvailable
  );

  // Load customer shipping addresses.
  useEffect(() => {
    let active = true;

    async function loadAddresses() {
      try {
        const data = await getAddresses(token);

        if (!active) return;

        const shippingAddresses = data.filter(
          (address) =>
            address.addressType === "shipping" ||
            address.addressType === "both"
        );

        setAddresses(shippingAddresses);

        const defaultAddress =
          shippingAddresses.find(
            (address) => address.isDefault
          ) || shippingAddresses[0];

        setSelectedAddress(
          defaultAddress?.documentId || ""
        );

        setAddressError("");
      } catch (error) {
        if (active) {
          setAddressError(
            error.message || "Unable to load addresses."
          );
        }
      } finally {
        if (active) {
          setAddressLoading(false);
        }
      }
    }

    loadAddresses();

    return () => {
      active = false;
    };
  }, [token, reloadKey]);

  function retryAddresses() {
    setAddressLoading(true);
    setAddressError("");
    setReloadKey((current) => current + 1);
  }

  const cartFingerprint = JSON.stringify([
    cart?.documentId,
    currency,
    items.map((item) => [item.documentId, item.quantity, item.unitPrice, item.isAvailable])
      .sort((a, b) => String(a[0]).localeCompare(String(b[0]))),
  ]);

  const localCheckout = import.meta.env.DEV &&
    ["localhost", "127.0.0.1"].includes(window.location.hostname) &&
    /^http:\/\/(localhost|127\.0\.0\.1):1337\/api\/?$/.test(import.meta.env.VITE_API_BASE_URL || "");

  const retryBlocked = Boolean(pendingCheckout) && (
    cartLoading || Boolean(cartError) ||
    (items.length > 0 && pendingCheckout.cartFingerprint !== cartFingerprint)
  );

  const canCheckout =
    !cartLoading &&
    !cartError &&
    !addressLoading &&
    !addressError &&
    items.length > 0 &&
    unavailableItems.length === 0 &&
    addresses.some(
      (address) => address.documentId === selectedAddress
    );

  async function handleCheckout() {
    if (!localCheckout || retryBlocked || submissionLock.current) return;

    if (!pendingCheckout && !canCheckout) return;

    submissionLock.current = true;
    setSubmitting(true);
    setCheckoutError("");

    try {
      // Reuse the original checkout token when retrying.
      const request = pendingCheckout || {
        addressDocumentId: selectedAddress,
        checkoutToken: crypto.randomUUID(),
        cartFingerprint,
      };

      sessionStorage.setItem(
        storageKey,
        JSON.stringify(request)
      );

      setPendingCheckout(request);

      const order = await checkout(token, request);

      if (!order?.documentId) {
        throw new Error(
          "Order response could not be verified. Retry checkout."
        );
      }

      sessionStorage.removeItem(storageKey);
      setPendingCheckout(null);

      await refreshCart();

      navigate(
        `/order-confirmation/${order.documentId}`,
        { replace: true }
      );
    } catch (error) {
      // Preserve the token when the checkout outcome
      // may be uncertain.
      if (!pendingCheckout && [400, 404, 422].includes(error.status)) {
        sessionStorage.removeItem(storageKey);
        setPendingCheckout(null);
      }

      setCheckoutError(
        error.message || "Unable to complete checkout."
      );
    } finally {
      submissionLock.current = false;
      setSubmitting(false);
    }
  }

  // Cart loading state.
  if (cartLoading && !pendingCheckout) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-white">
        <LoaderCircle size={28} className="animate-spin" />
      </section>
    );
  }

  // Cart error state.
  if (cartError && !pendingCheckout) {
    return (
      <section className="min-h-screen bg-white px-6 pb-24 pt-36">
        <div className="mx-auto max-w-lg text-center">

          <AlertCircle
            size={40}
            className="mx-auto mb-5 text-red-600"
          />

          <h1 className="text-2xl font-bold">
            Unable to load checkout
          </h1>

          <p className="mt-4 text-sm text-gray-600">
            {cartError}
          </p>

          <button
            type="button"
            onClick={refreshCart}
            className="mt-6 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white"
          >
            Try Again
          </button>

        </div>
      </section>
    );
  }

  // Empty cart state.
  if (items.length === 0 && !pendingCheckout) {
    return (
      <section className="min-h-screen bg-white px-6 pb-24 pt-36">
        <div className="mx-auto max-w-lg text-center">

          <ShoppingBag
            size={48}
            className="mx-auto mb-5 text-gray-400"
          />

          <h1 className="text-2xl font-bold">
            Your cart is empty
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Add products before proceeding to checkout.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-block rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white"
          >
            Browse Products
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Back Navigation */}
        <Link
          to="/cart"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to Shopping Cart
        </Link>

        {/* Page Heading */}
        <div className="mb-10 border-b border-black/10 pb-8">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            INDUSLAYER
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Checkout
          </h1>

          <p className="mt-4 text-sm text-gray-600">
            Select your delivery address and review your order.
          </p>

        </div>

        {/* Pending Checkout Recovery */}
        {pendingCheckout && !submitting && (
          <div
            role="status"
            className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800"
          >
            A checkout request is pending. Check My Orders before retrying.
            {" "}<Link to="/orders" className="underline">My Orders</Link>
            {retryBlocked && (
              <p className="mt-2">Retry is blocked because the cart changed or could not be verified.</p>
            )}
          </div>
        )}

        {/* Unavailable Products */}
        {unavailableItems.length > 0 && (
          <div
            role="alert"
            className="mb-8 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
          >
            <AlertCircle size={20} className="shrink-0" />

            <div>
              <p className="font-semibold">
                Some products are unavailable.
              </p>

              <p className="mt-2">
                Return to your cart and remove unavailable
                products before checkout.
              </p>
            </div>
          </div>
        )}

        <div className="grid items-start gap-8 lg:grid-cols-3">

          {/* Main Checkout Content */}
          <div className="space-y-8 lg:col-span-2">

            {/* Delivery Address */}
            <div className="rounded-2xl border border-black/10 p-6 sm:p-8">

              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                <h2 className="flex items-center gap-3 text-xl font-bold">
                  <MapPin size={22} />
                  Delivery Address
                </h2>

                {!pendingCheckout && !submitting && (
                  <Link
                    to="/addresses"
                    className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
                  >
                    <Plus size={16} />
                    Manage Addresses
                  </Link>
                )}

              </div>

              {addressLoading ? (

                <div className="flex justify-center py-12">
                  <LoaderCircle
                    size={24}
                    className="animate-spin"
                  />
                </div>

              ) : addressError ? (

                <div className="rounded-lg bg-red-50 p-5 text-sm text-red-700">

                  <p>{addressError}</p>

                  <button
                    type="button"
                    onClick={retryAddresses}
                    disabled={submitting}
                    className="mt-4 font-semibold underline disabled:opacity-50"
                  >
                    Try Again
                  </button>

                </div>

              ) : addresses.length === 0 ? (

                <div className="rounded-xl bg-gray-50 p-8 text-center">

                  <MapPin
                    size={36}
                    className="mx-auto mb-4 text-gray-400"
                  />

                  <h3 className="font-semibold">
                    No shipping address available
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Add an address with Shipping or Billing
                    and Shipping as its address type.
                  </p>

                  {!pendingCheckout && (
                    <Link
                      to="/addresses"
                      className="mt-5 inline-block rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white"
                    >
                      Add Shipping Address
                    </Link>
                  )}

                </div>

              ) : (

                <div className="space-y-4">

                  {addresses.map((address) => (
                    <label
                      key={address.documentId}
                      className={`flex cursor-pointer items-start gap-4 rounded-xl border p-5 transition ${
                        (
                          pendingCheckout?.addressDocumentId ||
                          selectedAddress
                        ) === address.documentId
                          ? "border-black bg-gray-50"
                          : "border-black/10 hover:border-black/40"
                      }`}
                    >

                      <input
                        type="radio"
                        name="deliveryAddress"
                        value={address.documentId}
                        checked={
                          (
                            pendingCheckout?.addressDocumentId ||
                            selectedAddress
                          ) === address.documentId
                        }
                        onChange={() =>
                          setSelectedAddress(address.documentId)
                        }
                        disabled={
                          submitting || Boolean(pendingCheckout)
                        }
                        className="mt-1 h-4 w-4 accent-black"
                      />

                      <div className="flex-1 text-sm">

                        <div className="mb-2 flex flex-wrap items-center gap-3">

                          <span className="font-bold">
                            {address.fullName}
                          </span>

                          {address.isDefault && (
                            <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
                              Default
                            </span>
                          )}

                        </div>

                        <div className="space-y-1 leading-relaxed text-gray-600">

                          <p>{address.addressLine1}</p>

                          {address.addressLine2 && (
                            <p>{address.addressLine2}</p>
                          )}

                          <p>
                            {address.city}, {address.state}
                            {" - "}
                            {address.postalCode}
                          </p>

                          <p>{address.country || "India"}</p>

                          <p className="pt-2">
                            Phone: {address.phone}
                          </p>

                        </div>
                      </div>
                    </label>
                  ))}

                </div>
              )}

            </div>

            {/* Order Items */}
            <div className="rounded-2xl border border-black/10 p-6 sm:p-8">

              <h2 className="mb-6 flex items-center gap-3 text-xl font-bold">
                <ShoppingBag size={22} />
                Order Items
              </h2>

              {items.length === 0 && pendingCheckout && (
                <p className="text-sm text-gray-500">
                  The cart may already have been converted
                  into an order. Retry checkout to recover it.
                </p>
              )}

              <div className="divide-y divide-black/10">

                {items.map((item) => (
                  <div
                    key={item.documentId}
                    className="flex flex-wrap items-start gap-4 py-5 first:pt-0 last:pb-0"
                  >

                    {/* Product Placeholder */}
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gray-100">
                      <Package
                        size={28}
                        className="text-gray-400"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="min-w-0 flex-1">

                      <h3 className="font-semibold">
                        {item.product?.name || "Unavailable product"}
                      </h3>

                      {(item.variant?.sku || item.product?.sku) && (
                        <p className="mt-1 break-all text-xs text-gray-500">
                          SKU: {item.variant?.sku || item.product?.sku}
                        </p>
                      )}

                      {[
                        { label: "Material", value: item.variant?.material },
                        { label: "Size", value: item.variant?.size },
                        { label: "Color", value: item.variant?.color },
                        { label: "Finish", value: item.variant?.finish },
                      ].filter((specification) => specification.value).map((specification) => (
                        <p key={specification.label} className="mt-1 text-xs text-gray-500">
                          {specification.label}: {specification.value}
                        </p>
                      ))}

                      <p className="mt-2 text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {formatPrice(item.unitPrice, item.product?.currency || currency)}
                        {" / unit"}
                      </p>

                      {!item.isAvailable && (
                        <p className="mt-2 text-xs font-semibold text-red-600">
                          Unavailable
                        </p>
                      )}

                    </div>

                    {/* Line Total */}
                    <div className="text-right">
                      <p className="font-bold">
                        {item.isAvailable ? formatPrice(item.lineTotal, currency) : "—"}
                      </p>
                    </div>

                  </div>
                ))}

              </div>
            </div>

          </div>

          {/* Order Summary */}
          <aside className="rounded-2xl border border-black/10 p-6 lg:sticky lg:top-32">

            <h2 className="mb-6 text-xl font-bold">
              Order Summary
            </h2>

            <div className="space-y-4 text-sm">

              {/* Total Items */}
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">
                  Total Items
                </span>

                <span className="font-semibold">
                  {items.length}
                </span>
              </div>

              {/* Total Units */}
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">
                  Total Units
                </span>

                <span className="font-semibold">
                  {cart?.itemCount || 0}
                </span>
              </div>

              {/* Subtotal */}
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">
                  Subtotal
                </span>

                <span className="font-semibold">
                  {formatPrice(cart?.subtotal, currency)}
                </span>
              </div>

              {/* Shipping */}
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">
                  Shipping
                </span>

                <span>Not calculated</span>
              </div>

              {/* Taxes */}
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">
                  Taxes
                </span>

                <span>Not calculated</span>
              </div>

            </div>

            {/* Estimated Total */}
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-black/10 pt-6">

              <span className="font-bold">
                Estimated Total
              </span>

              <span className="text-xl font-bold">
                {formatPrice(cart?.subtotal, currency)}
              </span>

            </div>

            {/* Payment Notice */}
            <div className="mt-6 rounded-lg bg-gray-50 p-4 text-xs leading-relaxed text-gray-600">
              Payment integration is currently under
              development. This checkout creates an unpaid
              test order. Final product prices are determined
              by the server.
            </div>

            {/* Checkout Error */}
            {checkoutError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle
                  size={18}
                  className="shrink-0"
                />

                {checkoutError}
              </div>
            )}

            {/* Checkout Button */}
            <button
              type="button"
              onClick={handleCheckout}
              disabled={
                !localCheckout || retryBlocked || submitting ||
                (!pendingCheckout && !canCheckout)
              }
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-4 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {!localCheckout ? "Checkout unavailable" : submitting ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />

                  Processing Order...
                </>
              ) : pendingCheckout ? (
                "Retry Checkout"
              ) : (
                <>
                  <LockKeyhole size={17} />
                  Place Test Order
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
              No payment will be collected at this stage.
            </p>

          </aside>

        </div>
      </div>
    </section>
  );
}

export default Checkout;