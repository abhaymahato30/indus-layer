
import { Minus, Plus } from "lucide-react";

function QuantitySelector({
  quantity = 1,
  onChange,
  min = 1,
  max = Number.MAX_SAFE_INTEGER,
  disabled = false,
}) {
  const isDisabled = disabled || max < min;

  function updateQuantity(value) {
    if (isDisabled) {
      return;
    }

    if (!Number.isSafeInteger(value)) {
      return;
    }

    if (value < min || value > max) {
      return;
    }

    onChange(value);
  }

  function handleInputChange(event) {
    const value = event.target.value;

    if (!/^\d+$/.test(value)) {
      return;
    }

    updateQuantity(Number(value));
  }

  return (
    <div className="space-y-3">
      <label
        htmlFor="purchase-quantity"
        className="block text-sm font-semibold text-black"
      >
        Quantity
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <div className="inline-flex items-center overflow-hidden rounded-lg border border-black/15">

          {/* Decrease Quantity */}
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={isDisabled || quantity <= min}
            onClick={() => updateQuantity(quantity - 1)}
            className="flex h-12 w-12 items-center justify-center transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Minus size={18} />
          </button>

          {/* Quantity Input */}
          <input
            id="purchase-quantity"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={isDisabled && max < min ? 0 : quantity}
            onChange={handleInputChange}
            disabled={isDisabled}
            className="h-12 w-20 border-x border-black/10 bg-white text-center text-sm font-semibold outline-none disabled:bg-gray-50 disabled:text-gray-400"
          />

          {/* Increase Quantity */}
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={isDisabled || quantity >= max}
            onClick={() => updateQuantity(quantity + 1)}
            className="flex h-12 w-12 items-center justify-center transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Plus size={18} />
          </button>

        </div>

        {/* Quantity Limit */}
        {!isDisabled &&
          max !== Number.MAX_SAFE_INTEGER && (
            <p className="text-xs text-gray-500">
              Maximum: {max} units
            </p>
          )}
      </div>
    </div>
  );
}

export default QuantitySelector;
