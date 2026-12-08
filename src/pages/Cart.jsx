
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingCart,
  LoaderCircle,
  AlertCircle,
  UserRound,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

import CartItem from "../components/CartItem";

function Cart() {
  const {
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

  const isEmpty = !cart || !cart.items?.length;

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
              {itemCount} {itemCount === 1 ? "unit" : "units"} in your cart
            </p>
          )}
        </div>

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

          /* Guest Customer State */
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
              <p role="alert" className="mt-4 text-sm text-red-600">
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

          /* Empty Cart State */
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

          /* Active Cart Layout */
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            {/* Cart Items Section */}
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-2xl border border-black/10">

                {/* Cart Items Header */}
                <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
                  <h2 className="text-xl font-bold">
                    Cart Items
                  </h2>

                  <span className="text-sm text-gray-500">
                    {cart.items.length}{" "}
                    {cart.items.length === 1 ? "item" : "items"}
                  </span>
                </div>

                {/* Actual Backend Cart Items */}
                <div className="divide-y divide-black/10">
                  {cart.items.map((item) => (
                    <CartItem
                      key={item.documentId}
                      item={item}
                      currency={cart.currency || "INR"}
                    />
                  ))}
                </div>

              </div>
            </div>

            {/* Order Summary Section */}
            <aside className="rounded-2xl border border-black/10 bg-gray-50 p-6 lg:sticky lg:top-32">

              <h2 className="text-xl font-bold">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">
                    Total Units
                  </span>

                  <span className="font-semibold">
                    {itemCount}
                  </span>
                </div>

              </div>

              <div className="my-6 border-t border-black/10" />

              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-lg bg-gray-200 px-6 py-4 text-sm font-semibold text-gray-500"
              >
                Proceed to Checkout
              </button>

              <p className="mt-4 text-center text-xs text-gray-500">
                Checkout integration coming in a later step.
              </p>

            </aside>

          </div>
        )}

      </div>
    </section>
  );
}

export default Cart;
