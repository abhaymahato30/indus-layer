import { useEffect, useState } from "react";

import {
  Link,
  Navigate,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Package,
  LoaderCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { getOrders } from "../services/orderService";

const PAGE_SIZE = 10;

const ORDER_STATUSES = [
  { value: "", label: "All Order Statuses" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "processing", label: "Processing" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

const PAYMENT_STATUSES = [
  { value: "", label: "All Payment Statuses" },
  { value: "pending", label: "Pending" },
  { value: "paid", label: "Paid" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
  {
    value: "partially_refunded",
    label: "Partially Refunded",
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

  return parsedDate.toLocaleDateString("en-IN", {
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

function OrderCard({ order }) {
  const items = order.order_items || [];
  const currency = order.currency || "INR";

  const totalUnits = items.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0
  );

  return (
    <article className="overflow-hidden rounded-2xl border border-black/10">

      {/* Order Header */}
      <div className="grid gap-5 border-b border-black/10 bg-gray-50 p-5 sm:grid-cols-2 lg:grid-cols-4 sm:p-6">

        <div>
          <p className="text-xs text-gray-500">
            Order Number
          </p>

          <p className="mt-2 break-all text-xs font-bold">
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

      {/* Order Products */}
      <div className="p-5 sm:p-6">

        <div className="divide-y divide-black/10">

          {items.slice(0, 3).map((item) => (
            <div
              key={item.documentId}
              className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
            >

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-100">
                <Package
                  size={26}
                  className="text-gray-400"
                />
              </div>

              <div className="min-w-0 flex-1">

                <h3 className="text-sm font-bold">
                  {item.productName}
                </h3>

                <p className="mt-1 break-all text-xs text-gray-500">
                  SKU: {item.variantSku || item.sku}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  Quantity: {item.quantity}
                </p>

              </div>

              <p className="shrink-0 text-sm font-semibold">
                {formatPrice(item.lineTotal, currency)}
              </p>

            </div>
          ))}

        </div>

        {items.length > 3 && (
          <p className="mt-5 text-xs font-medium text-gray-500">
            + {items.length - 3} more{" "}
            {items.length - 3 === 1 ? "item" : "items"}
          </p>
        )}

        {items.length === 0 && (
          <p className="text-sm text-gray-500">
            Order items are unavailable.
          </p>
        )}

      </div>

      {/* Order Footer */}
      <div className="flex flex-wrap items-center justify-between gap-5 border-t border-black/10 p-5 sm:p-6">

        <div>

          <p className="text-xs text-gray-500">
            {items.length}{" "}
            {items.length === 1 ? "item" : "items"}
            {" · "}
            {totalUnits}{" "}
            {totalUnits === 1 ? "unit" : "units"}
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Order Total
          </p>

          <p className="mt-1 text-xl font-bold">
            {formatPrice(order.totalAmount, currency)}
          </p>

        </div>

        <Link
          to={`/orders/${order.documentId}`}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          View Order Details
          <ArrowRight size={16} />
        </Link>

      </div>

    </article>
  );
}

function Orders() {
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
        state={{ returnTo: "/orders" }}
        replace
      />
    );
  }

  return (
    <OrdersContent
      key={token}
      token={token}
    />
  );
}

function OrdersContent({ token }) {
  const [orders, setOrders] = useState([]);

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: PAGE_SIZE,
    pageCount: 0,
    total: 0,
  });

  const [orderStatus, setOrderStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const hasFilters = Boolean(orderStatus || paymentStatus);

  // Retrieve orders from the backend.
  useEffect(() => {
    let active = true;

    async function loadOrders() {
      try {
        const response = await getOrders(token, {
          page,
          pageSize: PAGE_SIZE,
          orderStatus,
          paymentStatus,
        });

        if (!active) return;

        setOrders(response.data || []);

        setPagination(
          response.meta?.pagination || {
            page,
            pageSize: PAGE_SIZE,
            pageCount: 0,
            total: 0,
          }
        );

        setError("");
      } catch (error) {
        if (active) {
          setError(
            error.message || "Unable to load your orders."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadOrders();

    return () => {
      active = false;
    };
  }, [
    token,
    page,
    orderStatus,
    paymentStatus,
    reloadKey,
  ]);

  function prepareRequest() {
    setLoading(true);
    setError("");
  }

  function handleOrderStatusChange(event) {
    const value = event.target.value;

    if (value === orderStatus) return;

    prepareRequest();
    setOrderStatus(value);
    setPage(1);
  }

  function handlePaymentStatusChange(event) {
    const value = event.target.value;

    if (value === paymentStatus) return;

    prepareRequest();
    setPaymentStatus(value);
    setPage(1);
  }

  function handleClearFilters() {
    if (!hasFilters) return;

    prepareRequest();

    setOrderStatus("");
    setPaymentStatus("");
    setPage(1);
  }

  function handlePageChange(nextPage) {
    if (
      loading ||
      nextPage < 1 ||
      nextPage > pagination.pageCount ||
      nextPage === page
    ) {
      return;
    }

    prepareRequest();
    setPage(nextPage);
  }

  function handleRetry() {
    prepareRequest();
    setReloadKey((current) => current + 1);
  }

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black lg:px-8">

      <div className="mx-auto max-w-6xl">

        {/* Back Navigation */}
        <Link
          to="/profile"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to My Profile
        </Link>

        {/* Page Heading */}
        <div className="mb-10 border-b border-black/10 pb-8">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            INDUSLAYER Account
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            My Orders
          </h1>

          <p className="mt-4 text-sm text-gray-600">
            View your order history and track order status.
          </p>

        </div>

        {/* Filters */}
        <div className="mb-8 rounded-2xl border border-black/10 bg-gray-50 p-5 sm:p-6">

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <div>

              <label
                htmlFor="order-status"
                className="mb-2 block text-xs font-semibold"
              >
                Order Status
              </label>

              <select
                id="order-status"
                value={orderStatus}
                onChange={handleOrderStatusChange}
                className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-black"
              >
                {ORDER_STATUSES.map((status) => (
                  <option
                    key={status.value}
                    value={status.value}
                  >
                    {status.label}
                  </option>
                ))}
              </select>

            </div>

            <div>

              <label
                htmlFor="payment-status"
                className="mb-2 block text-xs font-semibold"
              >
                Payment Status
              </label>

              <select
                id="payment-status"
                value={paymentStatus}
                onChange={handlePaymentStatusChange}
                className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-black"
              >
                {PAYMENT_STATUSES.map((status) => (
                  <option
                    key={status.value}
                    value={status.value}
                  >
                    {status.label}
                  </option>
                ))}
              </select>

            </div>

            <div className="flex items-end">

              <button
                type="button"
                onClick={handleClearFilters}
                disabled={!hasFilters}
                className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm font-semibold transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Clear Filters
              </button>

            </div>

          </div>
        </div>

        {/* Results Count */}
        {!loading && !error && (
          <p className="mb-6 text-sm text-gray-500">
            {pagination.total}{" "}
            {pagination.total === 1 ? "order" : "orders"} found
          </p>
        )}

        {/* Loading State */}
        {loading ? (

          <div
            role="status"
            className="flex flex-col items-center justify-center py-24 text-gray-500"
          >
            <LoaderCircle
              size={32}
              className="mb-4 animate-spin"
            />

            <p className="text-sm">
              Loading your orders...
            </p>
          </div>

        ) : error ? (

          /* Error State */
          <div
            role="alert"
            className="rounded-2xl border border-black/10 bg-gray-50 p-12 text-center"
          >

            <AlertCircle
              size={40}
              className="mx-auto mb-5 text-red-600"
            />

            <h2 className="text-xl font-bold">
              Unable to load orders
            </h2>

            <p className="mt-4 text-sm text-gray-600">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-6 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white"
            >
              Try Again
            </button>

          </div>

        ) : orders.length === 0 ? (

          /* Empty State */
          <div className="rounded-2xl border border-black/10 bg-gray-50 px-6 py-20 text-center">

            <ShoppingBag
              size={52}
              className="mx-auto mb-6 text-gray-400"
            />

            <h2 className="text-2xl font-bold">
              {hasFilters
                ? "No matching orders"
                : "No orders yet"}
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm text-gray-600">
              {hasFilters
                ? "Try changing or clearing your filters."
                : "Your order history will appear here once you place an order."}
            </p>

            {hasFilters ? (
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-6 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white"
              >
                Clear Filters
              </button>
            ) : (
              <Link
                to="/products"
                className="mt-6 inline-block rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white"
              >
                Explore Products
              </Link>
            )}

          </div>

        ) : (

          /* Orders List */
          <>

            <div className="space-y-6">

              {orders.map((order) => (
                <OrderCard
                  key={order.documentId}
                  order={order}
                />
              ))}

            </div>

            {/* Pagination */}
            {pagination.pageCount > 1 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

                <button
                  type="button"
                  disabled={page <= 1 || loading}
                  onClick={() =>
                    handlePageChange(page - 1)
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-black/15 px-4 py-3 text-sm font-semibold transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <span className="text-sm text-gray-600">
                  Page {pagination.page} of{" "}
                  {pagination.pageCount}
                </span>

                <button
                  type="button"
                  disabled={
                    page >= pagination.pageCount || loading
                  }
                  onClick={() =>
                    handlePageChange(page + 1)
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-black/15 px-4 py-3 text-sm font-semibold transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={16} />
                </button>

              </div>
            )}

          </>
        )}

      </div>
    </section>
  );
}

export default Orders;