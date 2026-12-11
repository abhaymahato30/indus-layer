import { useState } from "react";
import { Link, Navigate } from "react-router-dom";

import {
  UserRound,
  Building2,
  Phone,
  Pencil,
  LoaderCircle,
  AlertCircle,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Profile() {
  const {
    customer,
    isAuthenticated,
    loading,
    updateProfile,
  } = useAuth();

  const [editing, setEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    companyName: "",
    gstin: "",
    customerType: "individual",
  });

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black disabled:bg-gray-100";

  function startEditing() {
    setForm({
      fullName: customer?.fullName || "",
      phone: customer?.phone || "",
      companyName: customer?.companyName || "",
      gstin: customer?.gstin || "",
      customerType: customer?.customerType || "individual",
    });

    setError("");
    setSuccess("");
    setEditing(true);
  }

  function cancelEditing() {
    setEditing(false);
    setError("");
  }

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
    setSuccess("");

    if (!form.fullName.trim()) {
      setError("Full name is required.");
      return;
    }

    setSubmitting(true);

    try {
      await updateProfile({
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        companyName: form.companyName.trim(),
        gstin: form.gstin.trim().toUpperCase(),
        customerType: form.customerType,
      });

      setEditing(false);
      setSuccess("Your profile has been updated successfully.");
    } catch (error) {
      setError(error.message || "Unable to update profile.");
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

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ returnTo: "/profile" }}
        replace
      />
    );
  }

  const profileFields = [
    {
      label: "Full Name",
      value: customer?.fullName,
    },
    {
      label: "Phone Number",
      value: customer?.phone,
    },
    {
      label: "Customer Type",
      value:
        customer?.customerType === "business"
          ? "Business"
          : customer?.customerType === "individual"
            ? "Individual"
            : null,
    },
    {
      label: "Company Name",
      value: customer?.companyName,
    },
    {
      label: "GSTIN",
      value: customer?.gstin,
    },
  ];

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Back Navigation */}
        <Link
          to="/products"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>

        {/* Heading */}
        <div className="mb-10 border-b border-black/10 pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            INDUSLAYER Account
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            My Profile
          </h1>

          <p className="mt-4 text-sm text-gray-600">
            Manage your personal and business information.
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div
            role="status"
            className="mb-6 flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"
          >
            <CheckCircle size={18} className="shrink-0" />
            {success}
          </div>
        )}

        <div className="grid items-start gap-8 lg:grid-cols-3">

          {/* Account Summary */}
          <aside className="rounded-2xl border border-black/10 bg-gray-50 p-6">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black text-white">
              <UserRound size={36} />
            </div>

            <h2 className="mt-5 break-words text-xl font-bold">
              {customer?.fullName || "Customer"}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Customer Account
            </p>

            <div className="mt-6 space-y-4 border-t border-black/10 pt-6">

              {customer?.companyName && (
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Building2 size={17} className="shrink-0" />
                  <span className="break-words">
                    {customer.companyName}
                  </span>
                </div>
              )}

              {customer?.phone && (
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Phone size={17} className="shrink-0" />
                  {customer.phone}
                </div>
              )}

              {/* Manage Addresses */}
              <Link
                to="/addresses"
                className="block rounded-lg border border-black/15 px-4 py-3 text-center text-sm font-semibold transition hover:bg-gray-100"
              >
                Manage Addresses
              </Link>

              {/* My Orders */}
              <Link
                to="/orders"
                className="block rounded-lg border border-black/15 px-4 py-3 text-center text-sm font-semibold transition hover:bg-gray-100"
              >
                View My Orders
              </Link>

              {/* Shopping Cart */}
              <Link
                to="/cart"
                className="block rounded-lg border border-black/15 px-4 py-3 text-center text-sm font-semibold transition hover:bg-gray-100"
              >
                View Shopping Cart
              </Link>

            </div>
          </aside>

          {/* Profile Details */}
          <div className="rounded-2xl border border-black/10 p-6 sm:p-8 lg:col-span-2">

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

              <h2 className="text-xl font-bold">
                {editing ? "Edit Profile" : "Profile Information"}
              </h2>

              {!editing && (
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex items-center gap-2 rounded-lg border border-black/15 px-4 py-2.5 text-sm font-medium transition hover:bg-gray-50"
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              )}

            </div>

            {!editing ? (

              /* View Profile */
              <dl className="grid gap-6 sm:grid-cols-2">

                {profileFields.map((field) => (
                  <div key={field.label}>
                    <dt className="text-xs font-medium text-gray-500">
                      {field.label}
                    </dt>

                    <dd className="mt-2 break-words text-sm font-semibold">
                      {field.value || "Not provided"}
                    </dd>
                  </div>
                ))}

              </dl>

            ) : (

              /* Edit Profile Form */
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                  >
                    <AlertCircle size={18} className="shrink-0" />
                    {error}
                  </div>
                )}

                <div className="grid gap-6 sm:grid-cols-2">

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="profile-name"
                      className="mb-2 block text-sm font-medium"
                    >
                      Full Name *
                    </label>

                    <input
                      id="profile-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                      className={inputClass}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="profile-phone"
                      className="mb-2 block text-sm font-medium"
                    >
                      Phone Number
                    </label>

                    <input
                      id="profile-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      disabled={submitting}
                      className={inputClass}
                    />
                  </div>

                  {/* Customer Type */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="profile-type"
                      className="mb-2 block text-sm font-medium"
                    >
                      Customer Type
                    </label>

                    <select
                      id="profile-type"
                      name="customerType"
                      value={form.customerType}
                      onChange={handleChange}
                      disabled={submitting}
                      className={inputClass}
                    >
                      <option value="individual">
                        Individual
                      </option>

                      <option value="business">
                        Business
                      </option>
                    </select>
                  </div>

                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="profile-company"
                      className="mb-2 block text-sm font-medium"
                    >
                      Company Name
                    </label>

                    <input
                      id="profile-company"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      value={form.companyName}
                      onChange={handleChange}
                      disabled={submitting}
                      className={inputClass}
                    />
                  </div>

                  {/* GSTIN */}
                  <div>
                    <label
                      htmlFor="profile-gstin"
                      className="mb-2 block text-sm font-medium"
                    >
                      GSTIN
                    </label>

                    <input
                      id="profile-gstin"
                      name="gstin"
                      type="text"
                      value={form.gstin}
                      onChange={handleChange}
                      disabled={submitting}
                      className={`${inputClass} uppercase`}
                    />
                  </div>

                </div>

                {/* Form Actions */}
                <div className="flex flex-wrap items-center gap-4 border-t border-black/10 pt-6">

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <LoaderCircle
                          size={16}
                          className="animate-spin"
                        />
                        Saving...
                      </>
                    ) : (
                      "Save Changes"
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={cancelEditing}
                    disabled={submitting}
                    className="rounded-lg border border-black/15 px-6 py-3 text-sm font-medium transition hover:bg-gray-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                </div>

              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Profile;