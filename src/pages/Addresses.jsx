import { useEffect, useRef, useState } from "react";
import { Link, Navigate } from "react-router-dom";

import {
  ArrowLeft,
  Plus,
  MapPin,
  LoaderCircle,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import {
  getAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "../services/addressService";

import AddressCard from "../components/address/AddressCard";
import AddressForm from "../components/address/AddressForm";

function Addresses() {
  const {
    token,
    customer,
    loading: authLoading,
    isAuthenticated,
  } = useAuth();

  if (authLoading) {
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
        state={{ returnTo: "/addresses" }}
        replace
      />
    );
  }

  return (
    <AddressManager
      key={token}
      token={token}
      customer={customer}
    />
  );
}

function AddressManager({ token, customer }) {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const mutationLock = useRef(false);

  useEffect(() => {
    let active = true;

    async function loadAddresses() {
      try {
        const data = await getAddresses(token);

        if (active) {
          setAddresses(data);
          setLoadError("");
        }
      } catch (error) {
        if (active) {
          setLoadError(error.message || "Unable to load addresses.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAddresses();

    return () => {
      active = false;
    };
  }, [token, reloadKey]);

  function reloadAddresses() {
    setLoading(true);
    setLoadError("");
    setReloadKey((current) => current + 1);
  }

  function openAddForm() {
    setEditingAddress(null);
    setActionError("");
    setSuccess("");
    setShowForm(true);
  }

  function openEditForm(address) {
    setEditingAddress(address);
    setActionError("");
    setSuccess("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingAddress(null);
    setActionError("");
  }

  async function performAction(action, message, closeAfterSave = false) {
    if (mutationLock.current) return;

    mutationLock.current = true;
    setSubmitting(true);
    setActionError("");
    setSuccess("");

    try {
      await action();

      if (closeAfterSave) {
        closeForm();
      }

      setSuccess(message);
      reloadAddresses();
    } catch (error) {
      setActionError(error.message || "Unable to complete the request.");
    } finally {
      mutationLock.current = false;
      setSubmitting(false);
    }
  }

  async function handleSave(payload) {
    if (editingAddress) {
      await performAction(
        () =>
          updateAddress(
            token,
            editingAddress.documentId,
            payload
          ),
        "Address updated successfully.",
        true
      );
    } else {
      await performAction(
        () => createAddress(token, payload),
        "Address added successfully.",
        true
      );
    }
  }

  async function handleDelete(address) {
    if (mutationLock.current) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) return;

    await performAction(
      () => deleteAddress(token, address.documentId),
      "Address deleted successfully."
    );
  }

  async function handleSetDefault(address) {
    await performAction(
      () => setDefaultAddress(token, address.documentId),
      "Default address updated successfully."
    );
  }

  const sortedAddresses = [...addresses].sort(
    (a, b) => Number(b.isDefault) - Number(a.isDefault)
  );

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Back Navigation */}
        <Link
          to="/profile"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to My Profile
        </Link>

        {/* Heading */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-black/10 pb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              INDUSLAYER Account
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              My Addresses
            </h1>

            <p className="mt-4 text-sm text-gray-600">
              Manage your billing and shipping addresses.
            </p>
          </div>

          {!showForm && (
            <button
              type="button"
              onClick={openAddForm}
              disabled={loading || submitting || Boolean(loadError)}
              className="inline-flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
            >
              <Plus size={18} />
              Add Address
            </button>
          )}
        </div>

        {/* Success */}
        {success && (
          <div
            role="status"
            className="mb-6 flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"
          >
            <CheckCircle size={18} className="shrink-0" />
            {success}
          </div>
        )}

        {/* Action Error */}
        {actionError && !showForm && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={18} className="shrink-0" />
            {actionError}
          </div>
        )}

        {/* Address Form */}
        {showForm && (
          <div className="mb-8">
            <AddressForm
              key={editingAddress?.documentId || "new"}
              address={editingAddress}
              customer={customer}
              onSave={handleSave}
              onCancel={closeForm}
              submitting={submitting}
              error={actionError}
            />
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <LoaderCircle size={28} className="animate-spin" />
          </div>

        ) : loadError ? (

          /* Loading Error */
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <AlertCircle
              size={32}
              className="mx-auto mb-4 text-red-600"
            />

            <p role="alert" className="text-sm text-red-700">
              {loadError}
            </p>

            <button
              type="button"
              onClick={reloadAddresses}
              className="mt-5 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>

        ) : addresses.length === 0 ? (

          /* Empty State */
          !showForm && (
            <div className="rounded-2xl border border-black/10 bg-gray-50 px-6 py-16 text-center">
              <MapPin
                size={48}
                className="mx-auto mb-5 text-gray-400"
              />

              <h2 className="text-xl font-bold">
                No saved addresses
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                Add your first address for faster checkout.
              </p>

              <button
                type="button"
                onClick={openAddForm}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
              >
                <Plus size={17} />
                Add Your First Address
              </button>
            </div>
          )

        ) : (

          /* Address List */
          <div className="grid gap-6 sm:grid-cols-2">
            {sortedAddresses.map((address) => (
              <AddressCard
                key={address.documentId}
                address={address}
                onEdit={openEditForm}
                onDelete={handleDelete}
                onSetDefault={handleSetDefault}
                disabled={submitting || showForm}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default Addresses;