import { useState } from "react";
import { LoaderCircle, AlertCircle } from "lucide-react";

const fields = [
  { name: "fullName", label: "Full Name", required: true, autoComplete: "name" },
  { name: "phone", label: "Phone Number", required: true, type: "tel", autoComplete: "tel" },
  { name: "addressLine1", label: "Address Line 1", required: true, fullWidth: true, autoComplete: "address-line1" },
  { name: "addressLine2", label: "Address Line 2", fullWidth: true, autoComplete: "address-line2" },
  { name: "city", label: "City", required: true, autoComplete: "address-level2" },
  { name: "state", label: "State", required: true, autoComplete: "address-level1" },
  { name: "postalCode", label: "Postal Code / PIN Code", required: true, autoComplete: "postal-code" },
  { name: "country", label: "Country", required: true, autoComplete: "country-name" },
];

function AddressForm({
  address,
  customer,
  onSave,
  onCancel,
  submitting,
  error,
}) {
  const [form, setForm] = useState({
    fullName: address?.fullName ?? customer?.fullName ?? "",
    phone: address?.phone ?? customer?.phone ?? "",
    addressLine1: address?.addressLine1 ?? "",
    addressLine2: address?.addressLine2 ?? "",
    city: address?.city ?? "",
    state: address?.state ?? "",
    postalCode: address?.postalCode ?? "",
    country: address?.country || "India",
    addressType: address?.addressType || "both",
    isDefault: address?.isDefault ?? false,
  });

  const [validationError, setValidationError] = useState("");

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black disabled:bg-gray-100";

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setValidationError("");

    const payload = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [
        key,
        typeof value === "string" ? value.trim() : value,
      ])
    );

    for (const field of fields) {
      if (field.required && !payload[field.name]) {
        setValidationError(`${field.label} is required.`);
        return;
      }
    }

    await onSave(payload);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8"
    >
      <h2 className="mb-6 text-xl font-bold">
        {address ? "Edit Address" : "Add New Address"}
      </h2>

      {(validationError || error) && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={18} className="shrink-0" />
          {validationError || error}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.name}
            className={field.fullWidth ? "sm:col-span-2" : ""}
          >
            <label
              htmlFor={`address-${field.name}`}
              className="mb-2 block text-sm font-medium"
            >
              {field.label}
              {field.required ? " *" : ""}
            </label>

            <input
              id={`address-${field.name}`}
              name={field.name}
              type={field.type || "text"}
              autoComplete={field.autoComplete}
              value={form[field.name]}
              onChange={handleChange}
              required={field.required}
              disabled={submitting}
              className={inputClass}
            />
          </div>
        ))}

        {/* Address Type */}
        <div className="sm:col-span-2">
          <label
            htmlFor="address-type"
            className="mb-2 block text-sm font-medium"
          >
            Address Type
          </label>

          <select
            id="address-type"
            name="addressType"
            value={form.addressType}
            onChange={handleChange}
            disabled={submitting}
            className={inputClass}
          >
            <option value="both">Billing and Shipping</option>
            <option value="shipping">Shipping Only</option>
            <option value="billing">Billing Only</option>
          </select>
        </div>

        {/* Default Address */}
        <label className="flex items-center gap-3 text-sm sm:col-span-2">
          <input
            type="checkbox"
            name="isDefault"
            checked={form.isDefault}
            onChange={handleChange}
            disabled={submitting}
            className="h-4 w-4 accent-black"
          />

          Set as default address
        </label>
      </div>

      {/* Form Actions */}
      <div className="mt-8 flex flex-wrap gap-4 border-t border-black/10 pt-6">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
        >
          {submitting ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              Saving...
            </>
          ) : (
            "Save Address"
          )}
        </button>

        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-lg border border-black/15 px-6 py-3 text-sm font-medium transition hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default AddressForm;