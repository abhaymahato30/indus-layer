import { useEffect, useState } from "react";

import {
  Link,
  Navigate,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  CheckCircle,
  Circle,
  Clock,
  Truck,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
  XCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { getOrderDetails } from "../services/orderService";

const ORDER_STEPS = [
  {
    status: "pending",
    label: "Order Placed",
    icon: Package,
  },
  {
    status: "confirmed",
    label: "Confirmed",
    icon: CheckCircle,
  },
  {
    status: "processing",
    label: "Processing",
    icon: Clock,
  },
  {
    status: "shipped",
    label: "Shipped",
    icon: Truck,
  },
  {
    status: "delivered",
    label: "Delivered",
    icon: CheckCircle,
  },
];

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

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatStatus(status) {
  if (!status) return "Unknown";

  return status
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function StatusBadge({ status }) {
  const styles = {
    pending: "bg-amber-50 text-amber-700",
    confirmed: "bg-blue-50 text-blue-700",
    processing: "bg-blue-50 text-blue-700",
    shipped: "bg-blue-50 text-blue-700",
    delivered: "bg-green-50 text-green-700",
    paid: "bg-green-50 text-green-700",
    cancelled: "bg-red-50 text-red-700",
    failed: "bg-red-50 text-red-700",
    refunded: "bg-gray-100 text-gray-700",
    partially_refunded: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={`inline-block rounded-full px-3 py-1.5 text-xs font-semibold ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {formatStatus(status)}
    </span>
  );
}

function OrderTimeline({ status }) {
  if (status === "cancelled") {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
        <XCircle size={22} className="shrink-0" />

        <div>
          <p className="text-sm font-bold">
            Order Cancelled
          </p>

          <p className="mt-2 text-xs leading-relaxed">
            This order has been cancelled.
            Check its payment status separately.
          </p>
        </div>
      </div>
    );
  }

  const currentIndex = ORDER_STEPS.findIndex(
    (step) => step.status === status
  );

  if (currentIndex === -1) {
    return (
      <p className="text-sm text-gray-500">
        Order tracking status is unavailable.
      </p>
    );
  }

  return (
    <div className="space-y-0">

      {ORDER_STEPS.map((step, index) => {
        const completed = index < currentIndex;
        const current = index === currentIndex;
        const StepIcon = step.icon;

        return (
          <div
            key={step.status}
            className="flex items-stretch gap-4"
          >

            <div className="flex w-10 shrink-0 flex-col items-center">

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  completed
                    ? "bg-black text-white"
                    : current
                    ? "border-2 border-black bg-white text-black"
                    : "border border-black/10 bg-gray-50 text-gray-400"
                }`}
              >
                {completed ? (
                  <CheckCircle size={19} />
                ) : current ? (
                  <StepIcon size={19} />
                ) : (
                  <Circle size={17} />
                )}
              </div>

              {index < ORDER_STEPS.length - 1 && (
                <div
                  className={`min-h-8 w-0.5 flex-1 ${
                    completed
                      ? "bg-black"
                      : "bg-gray-200"
                  }`}
                />
              )}

            </div>

            <div className="pb-8 pt-2">

              <p
                className={`text-sm font-semibold ${
                  completed || current
                    ? "text-black"
                    : "text-gray-400"
                }`}
              >
                {step.label}
              </p>

              {current && (
                <p className="mt-1 text-xs font-medium text-gray-500">
                  Current Status
                </p>
              )}

            </div>

          </div>
        );
      })}

    </div>
  );
}

function OrderDetails() {
  const { documentId } = useParams();

  const {
    token,
    isAuthenticated,
    loading,
  } = useAuth();

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-white">
        <LoaderCircle
          size={28}
          className="animate-spin"
        />
      </section>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{
          returnTo: `/orders/${documentId}`,
        }}
        replace
      />
    );
  }

  return (
    <OrderDetailsContent
      key={`${token}-${documentId}`}
      token={token}
      documentId={documentId}
    />
  );
}

function OrderDetailsContent({ token, documentId }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadOrder() {
      try {
        const data = await getOrderDetails(
          token,
          documentId
        );

        if (!data?.documentId) {
          throw new Error("Order not found.");
        }

        if (active) {
          setOrder(data);
          setError("");
        }
      } catch (error) {
        if (active) {
          setError(
            error.message || "Unable to load order details."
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

  function refreshOrder() {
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
            Loading order details...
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
            size={44}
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
            onClick={refreshOrder}
            className="mt-6 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white"
          >
            Try Again
          </button>

          <Link
            to="/orders"
            className="mt-5 block text-sm font-medium underline"
          >
            Back to My Orders
          </Link>

        </div>

      </section>
    );
  }

  const currency = order.currency || "INR";
  const items = order.order_items || [];
  const address = order.deliveryAddressSnapshot;

  const totalUnits = items.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0
  );

  const summaryRows = [
    { label: "Subtotal", value: order.subtotal },
    { label: "Tax", value: order.taxAmount },
    { label: "Shipping", value: order.shippingAmount },
    { label: "Discount", value: order.discountAmount },
  ];

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Back Navigation */}
        <Link
          to="/orders"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to My Orders
        </Link>

        {/* Page Heading */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-b border-black/10 pb-8">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              INDUSLAYER Account
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Order Details
            </h1>

            <p className="mt-4 break-all text-sm text-gray-600">
              {order.orderNumber}
            </p>
          </div>

          <button
            type="button"
            onClick={refreshOrder}
            className="inline-flex items-center gap-2 rounded-lg border border-black/15 px-4 py-3 text-sm font-semibold transition hover:bg-gray-50"
          >
            <RefreshCw size={16} />
            Refresh Status
          </button>

        </div>

        {/* Order Information */}
        <div className="mb-8 grid gap-6 rounded-2xl border border-black/10 bg-gray-50 p-6 sm:grid-cols-2 lg:grid-cols-4">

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
              Last Updated
            </p>

            <p className="mt-2 text-sm font-semibold">
              {formatDate(order.updatedAt)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">
              Order Status
            </p>

            <div className="mt-2">
              <StatusBadge status={order.orderStatus} />
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-500">
              Payment Status
            </p>

            <div className="mt-2">
              <StatusBadge status={order.paymentStatus} />
            </div>
          </div>

        </div>

        <div className="grid items-start gap-8 lg:grid-cols-3">

          {/* Main Content */}
          <div className="space-y-8 lg:col-span-2">

            {/* Order Tracking */}
            <div className="rounded-2xl border border-black/10 p-6 sm:p-8">

              <h2 className="mb-8 flex items-center gap-3 text-xl font-bold">
                <Truck size={22} />
                Order Tracking
              </h2>

              <OrderTimeline status={order.orderStatus} />

            </div>

            {/* Ordered Products */}
            <div className="rounded-2xl border border-black/10 p-6 sm:p-8">

              <h2 className="flex items-center gap-3 text-xl font-bold">
                <Package size={22} />
                Ordered Products
              </h2>

              <p className="mb-6 mt-2 text-xs text-gray-500">
                {items.length}{" "}
                {items.length === 1 ? "item" : "items"}
                {" · "}
                {totalUnits}{" "}
                {totalUnits === 1 ? "unit" : "units"}
              </p>

              {items.length === 0 && (
                <p className="text-sm text-gray-500">
                  Order items are unavailable.
                </p>
              )}

              <div className="divide-y divide-black/10">

                {items.map((item) => (
                  <div
                    key={item.documentId}
                    className="flex flex-wrap items-start gap-4 py-6 first:pt-0 last:pb-0"
                  >

                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gray-100">
                      <Package
                        size={30}
                        className="text-gray-400"
                      />
                    </div>

                    <div className="min-w-0 flex-1">

                      <h3 className="font-bold">
                        {item.productName}
                      </h3>

                      <p className="mt-2 break-all text-xs text-gray-500">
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

                      <p className="mt-3 text-sm text-gray-600">
                        Quantity: {item.quantity}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Unit Price:{" "}
                        {formatPrice(item.unitPrice, currency)}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Tax:{" "}
                        {formatPrice(item.taxAmount, currency)}
                      </p>

                    </div>

                    <div className="shrink-0 text-right">

                      <p className="text-xs text-gray-500">
                        Item Total
                      </p>

                      <p className="mt-2 font-bold">
                        {formatPrice(item.lineTotal, currency)}
                      </p>

                    </div>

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

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-32">

            {/* Payment Information */}
            <div className="rounded-2xl border border-black/10 p-6">

              <h2 className="mb-6 flex items-center gap-3 text-xl font-bold">
                <CreditCard size={22} />
                Payment Information
              </h2>

              <div className="flex items-center justify-between gap-3">

                <span className="text-sm text-gray-500">
                  Payment Status
                </span>

                <StatusBadge status={order.paymentStatus} />

              </div>

              {order.paymentStatus === "pending" && (
                <div className="mt-5 rounded-lg bg-amber-50 p-4 text-xs leading-relaxed text-amber-800">
                  Payment is pending. Online payment
                  integration is currently under development.
                </div>
              )}

              {order.paymentStatus === "paid" && (
                <div className="mt-5 flex items-center gap-2 rounded-lg bg-green-50 p-4 text-xs font-medium text-green-700">
                  <CheckCircle size={17} />
                  Payment completed successfully.
                </div>
              )}

              {order.paymentStatus === "failed" && (
                <div className="mt-5 rounded-lg bg-red-50 p-4 text-xs text-red-700">
                  Payment was unsuccessful.
                </div>
              )}

            </div>

            {/* Order Summary */}
            <div className="rounded-2xl border border-black/10 bg-gray-50 p-6">

              <h2 className="mb-6 text-xl font-bold">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm">

                {summaryRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between gap-3"
                  >

                    <span className="text-gray-500">
                      {row.label}
                    </span>

                    <span className="font-medium">
                      {formatPrice(row.value, currency)}
                    </span>

                  </div>
                ))}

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
                to="/products"
                className="mt-6 block rounded-lg bg-black px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Continue Shopping
              </Link>

              <Link
                to="/orders"
                className="mt-3 block rounded-lg border border-black/15 px-5 py-3 text-center text-sm font-semibold transition hover:bg-gray-100"
              >
                View All Orders
              </Link>

            </div>

          </aside>

        </div>

      </div>

    </section>
  );
}

export default OrderDetails;