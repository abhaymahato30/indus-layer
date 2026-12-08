
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock,
  FileText,
  HelpCircle,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

function StockStatus({
  availability,
  loading = false,
  error = "",
}) {
  if (loading) {
    return (
      <div
        role="status"
        className="flex items-center gap-2 text-sm text-gray-500"
      >
        <LoaderCircle
          size={18}
          className="animate-spin"
        />
        Checking availability...
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="flex items-center gap-2 text-sm text-red-600"
      >
        <AlertCircle size={18} />
        Unable to check availability
      </div>
    );
  }

  if (!availability) {
    return null;
  }

  const {
    status,
    availableQuantity,
    allowBackorder,
  } = availability;

  const configurations = {
    in_stock: {
      icon: CheckCircle,
      title: "In Stock",
      description: `${availableQuantity} units available`,
      color: "text-green-700",
    },

    low_stock: {
      icon: AlertTriangle,
      title: "Low Stock",
      description: `Only ${availableQuantity} units available`,
      color: "text-amber-600",
    },

    out_of_stock: {
      icon: XCircle,
      title: "Out of Stock",
      description: "Currently unavailable for purchase",
      color: "text-red-600",
    },

    backorder: {
      icon: Clock,
      title: "Available on Backorder",
      description: "Additional delivery time may be required",
      color: "text-blue-700",
    },

    quotation_required: {
      icon: FileText,
      title: "Quotation Required",
      description: "Contact us for pricing and availability",
      color: "text-gray-700",
    },

    unknown: {
      icon: HelpCircle,
      title: "Availability Unknown",
      description: "Stock availability could not be confirmed",
      color: "text-gray-500",
    },
  };

  const config =
    configurations[status] || configurations.unknown;

  const Icon = config.icon;

  return (
    <div role="status" className="space-y-2">
      <div className="flex items-start gap-3">
        <Icon
          size={20}
          className={`mt-0.5 shrink-0 ${config.color}`}
        />

        <div>
          <p className={`text-sm font-semibold ${config.color}`}>
            {config.title}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            {config.description}
          </p>
        </div>
      </div>

      {allowBackorder &&
        (status === "in_stock" || status === "low_stock") && (
          <p className="pl-8 text-xs text-gray-500">
            Backorders accepted for additional quantities.
          </p>
        )}
    </div>
  );
}

export default StockStatus;
