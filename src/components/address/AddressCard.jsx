import {
  MapPin,
  Phone,
  Pencil,
  Trash2,
  CheckCircle,
} from "lucide-react";

function AddressCard({
  address,
  onEdit,
  onDelete,
  onSetDefault,
  disabled,
}) {
  const addressTypes = {
    billing: "Billing",
    shipping: "Shipping",
    both: "Billing & Shipping",
  };

  return (
    <article
      className={`flex flex-col rounded-2xl border p-6 ${
        address.isDefault
          ? "border-black"
          : "border-black/10"
      }`}
    >
      {/* Address Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MapPin size={19} />

          <span className="text-sm font-semibold">
            {addressTypes[address.addressType] || "Address"}
          </span>
        </div>

        {address.isDefault && (
          <span className="inline-flex items-center gap-1 rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
            <CheckCircle size={13} />
            Default
          </span>
        )}
      </div>

      {/* Address Details */}
      <div className="flex-1 space-y-2 break-words text-sm leading-relaxed text-gray-600">
        <h3 className="text-base font-bold text-black">
          {address.fullName}
        </h3>

        <p>{address.addressLine1}</p>

        {address.addressLine2 && (
          <p>{address.addressLine2}</p>
        )}

        <p>
          {address.city}, {address.state} - {address.postalCode}
        </p>

        <p>{address.country || "India"}</p>

        <p className="flex items-center gap-2 pt-2">
          <Phone size={15} className="shrink-0" />
          {address.phone}
        </p>
      </div>

      {/* Address Actions */}
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-black/10 pt-5">
        <button
          type="button"
          onClick={() => onEdit(address)}
          disabled={disabled}
          className="inline-flex items-center gap-2 rounded-lg border border-black/15 px-3 py-2 text-xs font-semibold transition hover:bg-gray-50 disabled:opacity-50"
        >
          <Pencil size={14} />
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(address)}
          disabled={disabled}
          className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
        >
          <Trash2 size={14} />
          Delete
        </button>

        {!address.isDefault && (
          <button
            type="button"
            onClick={() => onSetDefault(address)}
            disabled={disabled}
            className="rounded-lg px-3 py-2 text-xs font-semibold underline underline-offset-4 transition hover:text-gray-500 disabled:opacity-50"
          >
            Set as Default
          </button>
        )}
      </div>
    </article>
  );
}

export default AddressCard;