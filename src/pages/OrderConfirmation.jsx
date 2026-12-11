import { useEffect, useState } from "react";

import {
  Link,
  Navigate,
  useParams,
} from "react-router-dom";

import {
  CheckCircle,
  Package,
  MapPin,
  Clock,
  ArrowRight,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { getOrderDetails } from "../services/orderService";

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

function formatDate(date) {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatStatus(status) {
  if (!status) return "Unknown";

  return status
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function OrderConfirmation() {
  const { documentId } = useParams();

  const {
    token,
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
        state={{
          returnTo: `/order-confirmation/${documentId}`,
        }}
        replace
      />
    );
  }

  return (
    <OrderConfirmationContent
      key={`${token}-${documentId}`}
      token={token}
      documentId={documentId}
    />
  );
}

function OrderConfirmationContent({ token, documentId }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadOrder() {
      try {
        const data = await getOrderDetails(token, documentId);

        if (!data?.documentId) {
          throw new Error("Order could not be found.");
        }

        if (active) {
          setOrder(data);
          setError("");
        }
      } catch (error) {
        if (active) {
          setError(
            error.message || "Unable to load your order."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadOrder();

    return () => {
      active = false;
    };
  }, [token, documentId, reloadKey]);

  function handleRetry() {
    setLoading(true);
    setError("");
    setReloadKey((current) => current + 1);
  }

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-center text-gray-500">
          <LoaderCircle
            size={32}
            className="mx-auto mb-4 animate-spin"
          />

          <p className="text-sm">
            Loading your order...
          </p>
        </div>
      </section>
    );
  }

  if (error || !order) {
    return (
      <section className="min-h-screen bg-white px-6 pb-24 pt-36">
        <div className="mx-auto max-w-lg text-center">

          <AlertCircle
            size={48}
            className="mx-auto mb-5 text-red-600"
          />

          <h1 className="text-2xl font-bold">
            Unable to load order
          </h1>

          <p className="mt-4 text-sm text-gray-600">
            {error || "Order not found."}
          </p>

          <button
            type="button"
            onClick={handleRetry}
            className="mt-6 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white"
          >
            Try Again
          </button>

          <Link
            to="/orders"
            className="mt-5 block text-sm font-medium underline"
          >
            View My Orders
          </Link>

        </div>
      </section>
    );
  }

  const currency = order.currency || "INR";
  const address = order.deliveryAddressSnapshot;
  const items = order.order_items || [];

  const isPaid = order.paymentStatus === "paid";

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black lg:px-8">

      <div className="mx-auto max-w-5xl">

        {/* Confirmation Heading */}
        <div className="mb-12 text-center">

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
            <CheckCircle
              size={44}
              className="text-green-600"
            />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            INDUSLAYER
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Order Created Successfully
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-600">
            Your order has been recorded. You can view
            its details and current status below.
          </p>

        </div>

        {/* Order Information */}
        <div className="mb-8 rounded-2xl border border-black/10 bg-gray-50 p-6 sm:p-8">

          <div className="grid gap-6 sm:grid-cols-2">

            <div>
              <p className="text-xs text-gray-500">
                Order Number
              </p>

              <p className="mt-2 break-all text-sm font-bold">
                {order.orderNumber}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Order Date
              </p>

              <p className="mt-2 text-sm font-semibold">
                {formatDate(order.createdAt)}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Order Status
              </p>

              <span className="mt-2 inline-block rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-semibold">
                {formatStatus(order.orderStatus)}
              </span>
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Payment Status
              </p>

              <span
                className={`mt-2 inline-block rounded-full px-4 py-1.5 text-xs font-semibold ${
                  isPaid
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {formatStatus(order.paymentStatus)}
              </span>
            </div>

          </div>
        </div>

        {/* Payment Notice */}
        {!isPaid && (
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">

            <Clock size={20} className="shrink-0" />

            <div>
              <p className="font-semibold">
                Payment not completed
              </p>

              <p className="mt-2 leading-relaxed">
                This order has not been fully paid.
                Online payment integration is currently
                under development.
              </p>
            </div>

          </div>
        )}

        <div className="grid items-start gap-8 lg:grid-cols-3">

          <div className="space-y-8 lg:col-span-2">

            {/* Ordered Products */}
            <div className="rounded-2xl border border-black/10 p-6 sm:p-8">

              <h2 className="mb-6 flex items-center gap-3 text-xl font-bold">
                <Package size={22} />
                Ordered Products
              </h2>

              <div className="divide-y divide-black/10">

                {items.map((item) => (
                  <div
                    key={item.documentId}
                    className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"
                  >

                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-100">
                      <Package
                        size={26}
                        className="text-gray-400"
                      />
                    </div>

                    <div className="min-w-0 flex-1">

                      <h3 className="font-semibold">
                        {item.productName}
                      </h3>

                      <p className="mt-1 break-all text-xs text-gray-500">
                        SKU: {item.variantSku || item.sku}
                      </p>

                      {[
                        {
                          label: "Material",
                          value:
                            item.selectedMaterial ||
                            item.variantSpecifications?.material,
                        },
                        {
                          label: "Size",
                          value:
                            item.selectedSize ||
                            item.variantSpecifications?.size,
                        },
                        {
                          label: "Color",
                          value:
                            item.selectedColor ||
                            item.variantSpecifications?.color,
                        },
                        {
                          label: "Finish",
                          value:
                            item.variantSpecifications?.finish,
                        },
                      ]
                        .filter((specification) => specification.value)
                        .map((specification) => (
                          <p
                            key={specification.label}
                            className="mt-1 text-xs text-gray-500"
                          >
                            {specification.label}:{" "}
                            {specification.value}
                          </p>
                        ))}

                      <p className="mt-3 text-xs text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {formatPrice(item.unitPrice, currency)}
                        {" / unit"}
                      </p>

                    </div>

                    <p className="shrink-0 text-sm font-bold">
                      {formatPrice(item.lineTotal, currency)}
                    </p>

                  </div>
                ))}

              </div>
            </div>

            {/* Delivery Address */}
            <div className="rounded-2xl border border-black/10 p-6 sm:p-8">

              <h2 className="mb-6 flex items-center gap-3 text-xl font-bold">
                <MapPin size={22} />
                Delivery Address
              </h2>

              {address ? (
                <div className="space-y-1 text-sm leading-relaxed text-gray-600">

                  <p className="font-bold text-black">
                    {address.fullName}
                  </p>

                  <p>{address.addressLine1}</p>

                  {address.addressLine2 && (
                    <p>{address.addressLine2}</p>
                  )}

                  <p>
                    {address.city}, {address.state}
                    {" - "}
                    {address.postalCode}
                  </p>

                  <p>{address.country}</p>

                  <p className="pt-2">
                    Phone: {address.phone}
                  </p>

                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  Delivery address unavailable.
                </p>
              )}

            </div>

          </div>

          {/* Order Summary */}
          <aside className="rounded-2xl border border-black/10 p-6 lg:sticky lg:top-32">

            <h2 className="mb-6 text-xl font-bold">
              Order Summary
            </h2>

            <div className="space-y-4 text-sm">

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">
                  Subtotal
                </span>

                <span className="font-semibold">
                  {formatPrice(order.subtotal, currency)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">
                  Tax
                </span>

                <span>
                  {formatPrice(order.taxAmount, currency)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">
                  Shipping
                </span>

                <span>
                  {formatPrice(order.shippingAmount, currency)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">
                  Discount
                </span>

                <span>
                  {formatPrice(order.discountAmount, currency)}
                </span>
              </div>

            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-black/10 pt-6">

              <span className="font-bold">
                Order Total
              </span>

              <span className="text-xl font-bold">
                {formatPrice(order.totalAmount, currency)}
              </span>

            </div>

            <Link
              to={`/orders/${order.documentId}`}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-4 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              View Order Details
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/orders"
              className="mt-3 block rounded-lg border border-black/15 px-5 py-3 text-center text-sm font-semibold transition hover:bg-gray-50"
            >
              My Orders
            </Link>

            <Link
              to="/products"
              className="mt-5 block text-center text-sm font-medium text-gray-500 transition hover:text-black"
            >
              Continue Shopping
            </Link>

          </aside>

        </div>

      </div>
    </section>
  );
}

export default OrderConfirmation;