import { useState } from "react";
import {
  Link,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  Eye,
  EyeOff,
  LoaderCircle,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    login,
    isAuthenticated,
    loading,
    sessionError,
  } = useAuth();

  // Determine safe return destination
  const requestedReturnTo = location.state?.returnTo;

  const returnTo =
    typeof requestedReturnTo === "string" &&
    requestedReturnTo.startsWith("/products/") &&
    !requestedReturnTo.includes("\\")
      ? requestedReturnTo
      : "/products";

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Handle customer login
  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setError("");
    setSubmitting(true);

    try {
      await login(email.trim(), password);

      navigate(returnTo, {
        replace: true,
      });
    } catch (error) {
      setError(error.message || "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  // Restore existing session
  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-white text-black">
        <LoaderCircle
          className="animate-spin"
          size={28}
        />
      </section>
    );
  }

  // Redirect authenticated customers
  if (isAuthenticated) {
    return <Navigate to={returnTo} replace />;
  }

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black">
      <div className="mx-auto max-w-md">

        {/* Login Heading */}
        <div className="mb-10 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
            INDUSLAYER
          </p>

          <h1 className="text-4xl font-bold tracking-tight">
            Welcome back
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Sign in to your customer account.
          </p>
        </div>

        {/* Login Requirement Message */}
        {returnTo !== "/products" && (
          <div className="mb-6 rounded-lg border border-black/10 bg-gray-50 p-4 text-sm text-gray-600">
            Please sign in to continue adding products
            to your cart.
          </div>
        )}

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Error Message */}
          {(error || sessionError) && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle
                size={18}
                className="mt-0.5 shrink-0"
              />

              <p>{error || sessionError}</p>
            </div>
          )}

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              placeholder="Enter your email address"
              required
              disabled={submitting}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black disabled:bg-gray-100"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="Enter your password"
                required
                disabled={submitting}
                className="w-full rounded-lg border border-gray-300 py-3 pl-4 pr-12 text-sm outline-none transition focus:border-black disabled:bg-gray-100"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((current) => !current)
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <LoaderCircle
                  size={18}
                  className="animate-spin"
                />

                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Back Navigation */}
        <div className="mt-8 text-center">
          <Link
            to={returnTo}
            className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-black"
          >
            <ArrowLeft size={16} />

            {returnTo === "/products"
              ? "Back to products"
              : "Back to product"}
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Login;