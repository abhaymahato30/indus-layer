import { useState } from "react";
import { Link, Navigate } from "react-router-dom";

import {
  Eye,
  EyeOff,
  LoaderCircle,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { register } from "../services/authService";

function Register() {
  const { isAuthenticated, loading } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black disabled:bg-gray-100";

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setError("");

    if (form.username.trim().length < 3) {
      setError("Username must contain at least 3 characters.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await register({
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      setSuccess(
        response?.jwt
          ? "Your account has been created. You can now sign in."
          : "Your account has been created. Check your email for any required confirmation before signing in."
      );

      setForm({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      setError(error.message || "Unable to create your account.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-white text-black">
        <LoaderCircle size={28} className="animate-spin" />
      </section>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/products" replace />;
  }

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black">
      <div className="mx-auto max-w-md">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
            INDUSLAYER
          </p>

          <h1 className="text-4xl font-bold tracking-tight">
            Create an account
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Register to explore products and manage your orders.
          </p>
        </div>

        {success ? (

          /* Registration Success */
          <div className="rounded-2xl border border-black/10 bg-gray-50 p-8 text-center">

            <CheckCircle
              size={48}
              className="mx-auto mb-5 text-green-600"
            />

            <h2 className="text-xl font-bold">
              Registration successful
            </h2>

            <p role="status" className="mt-4 text-sm leading-relaxed text-gray-600">
              {success}
            </p>

            <Link
              to="/login"
              className="mt-6 inline-block rounded-lg bg-black px-8 py-3 text-sm font-semibold text-white hover:bg-gray-800"
            >
              Sign In
            </Link>

          </div>

        ) : (

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle size={18} className="shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {/* Username */}
            <div>
              <label
                htmlFor="register-username"
                className="mb-2 block text-sm font-medium"
              >
                Username
              </label>

              <input
                id="register-username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="Choose a username"
                value={form.username}
                onChange={handleChange}
                minLength={3}
                required
                disabled={submitting}
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="register-email"
                className="mb-2 block text-sm font-medium"
              >
                Email address
              </label>

              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange}
                required
                disabled={submitting}
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="register-password"
                className="mb-2 block text-sm font-medium"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Minimum 8 characters"
                  value={form.password}
                  onChange={handleChange}
                  minLength={8}
                  required
                  disabled={submitting}
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((current) => !current)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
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

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="register-confirm-password"
                className="mb-2 block text-sm font-medium"
              >
                Confirm password
              </label>

              <input
                id="register-confirm-password"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                disabled={submitting}
                className={inputClass}
              />
            </div>

            {/* Submit */}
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
                  Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </button>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-black hover:underline"
              >
                Sign In
              </Link>
            </p>

          </form>
        )}

      </div>
    </section>
  );
}

export default Register;