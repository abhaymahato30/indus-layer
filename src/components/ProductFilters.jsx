
import { Search, SlidersHorizontal } from "lucide-react";

function ProductFilters({
  filters,
  categories = [],
  onChange,
  onApply,
  onClear,
}) {
  const { search, category, minPrice, maxPrice, sort } = filters;

  const invalidPrice =
    (minPrice !== "" &&
      (!Number.isFinite(Number(minPrice)) || Number(minPrice) < 0)) ||
    (maxPrice !== "" &&
      (!Number.isFinite(Number(maxPrice)) || Number(maxPrice) < 0)) ||
    (minPrice !== "" &&
      maxPrice !== "" &&
      Number(minPrice) > Number(maxPrice));

  const inputClass =
    "w-full rounded-lg border border-black/15 bg-white px-3 py-3 text-sm outline-none transition focus:border-black";

  function handleSubmit(event) {
    event.preventDefault();

    if (!invalidPrice) {
      onApply();
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-black/10 bg-gray-50 p-5"
    >
      {/* Filter Heading */}
      <div className="mb-6 flex items-center justify-between border-b border-black/10 pb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} />
          <h2 className="text-lg font-bold">Filters</h2>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="text-xs font-medium text-gray-500 underline hover:text-black"
        >
          Clear all
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <label
          htmlFor="product-search"
          className="mb-3 block text-sm font-semibold"
        >
          Search products
        </label>

        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            id="product-search"
            type="search"
            value={search}
            onChange={(event) =>
              onChange("search", event.target.value)
            }
            placeholder="Search products..."
            className={`${inputClass} pl-10`}
          />
        </div>
      </div>

      {/* Categories */}
      <fieldset className="mb-6 border-b border-black/10 pb-6">
        <legend className="mb-4 text-sm font-semibold">
          Categories
        </legend>

        <div className="space-y-3">
          <label className="flex cursor-pointer items-center gap-3 text-sm">
            <input
              type="radio"
              name="category"
              checked={category === ""}
              onChange={() => onChange("category", "")}
              className="accent-black"
            />

            <span>All Products</span>
          </label>

          {categories
            .filter((item) => item.isActive)
            .map((item) => (
              <label
                key={item.documentId}
                className="flex cursor-pointer items-center gap-3 text-sm"
              >
                <input
                  type="radio"
                  name="category"
                  checked={category === item.slug}
                  onChange={() =>
                    onChange("category", item.slug)
                  }
                  className="accent-black"
                />

                <span>{item.name}</span>
              </label>
            ))}
        </div>
      </fieldset>

      {/* Price Range */}
      <fieldset className="mb-6 border-b border-black/10 pb-6">
        <legend className="mb-4 text-sm font-semibold">
          Price range (₹)
        </legend>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="min-price"
              className="mb-2 block text-xs text-gray-500"
            >
              Minimum
            </label>

            <input
              id="min-price"
              type="number"
              min="0"
              step="1"
              value={minPrice}
              onChange={(event) =>
                onChange("minPrice", event.target.value)
              }
              placeholder="0"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="max-price"
              className="mb-2 block text-xs text-gray-500"
            >
              Maximum
            </label>

            <input
              id="max-price"
              type="number"
              min="0"
              step="1"
              value={maxPrice}
              onChange={(event) =>
                onChange("maxPrice", event.target.value)
              }
              placeholder="Any"
              className={inputClass}
            />
          </div>
        </div>

        {invalidPrice && (
          <p role="alert" className="mt-3 text-xs text-red-600">
            Enter valid, non-negative prices.
            Maximum price must not be less than minimum price.
          </p>
        )}
      </fieldset>

      {/* Sorting */}
      <div className="mb-6">
        <label
          htmlFor="product-sort"
          className="mb-3 block text-sm font-semibold"
        >
          Sort by
        </label>

        <select
          id="product-sort"
          value={sort}
          onChange={(event) =>
            onChange("sort", event.target.value)
          }
          className={inputClass}
        >
          <option value="">Default</option>
          <option value="price:asc">Price: Low to High</option>
          <option value="price:desc">Price: High to Low</option>
          <option value="name:asc">Name: A to Z</option>
          <option value="name:desc">Name: Z to A</option>
        </select>
      </div>

      {/* Apply Filters */}
      <button
        type="submit"
        disabled={invalidPrice}
        className="w-full rounded-lg bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Apply Filters
      </button>
    </form>
  );
}

export default ProductFilters;
