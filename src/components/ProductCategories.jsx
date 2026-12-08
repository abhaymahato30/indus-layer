
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getCategories } from "../services/categoryService";

function ProductCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      try {
        const response = await getCategories();

        if (active) {
          setCategories(
            response.data
              .filter((category) => category.isActive)
              .sort((a, b) => a.sortOrder - b.sortOrder)
          );
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="product-categories"
      className="bg-white px-6 py-24 text-black sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-black" />

              <span className="text-xs font-bold tracking-[0.25em] text-gray-500">
                PRODUCT CATEGORIES
              </span>
            </div>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Explore by
              <span className="text-gray-400"> Category.</span>
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-gray-600">
              Discover industrial products and engineering
              solutions tailored to your requirements.
            </p>
          </div>

          <Link
            to="/products"
            className="flex items-center gap-2 border-b border-black pb-2 text-sm font-bold"
          >
            View All Products
            <ArrowUpRight size={16} />
          </Link>

        </div>

        {/* Loading State */}
        {loading && (
          <p className="py-12 text-center text-gray-500">
            Loading categories...
          </p>
        )}

        {/* Error State */}
        {!loading && error && (
          <p role="alert" className="py-12 text-center text-gray-500">
            Unable to load categories. {error}
          </p>
        )}

        {/* Empty State */}
        {!loading && !error && categories.length === 0 && (
          <p className="py-12 text-center text-gray-500">
            No categories available.
          </p>
        )}

        {/* Category Grid */}
        {!loading && !error && categories.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {categories.map((category, index) => (
              <Link
                key={category.documentId}
                to={`/products?category=${encodeURIComponent(category.slug)}`}
                className="group flex min-h-52 flex-col justify-between rounded-xl border border-black/10 bg-gray-50 p-6 transition duration-300 hover:border-black hover:bg-black hover:text-white"
              >
                <div className="flex items-center justify-between">

                  <span className="text-sm text-gray-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <ArrowUpRight
                    size={24}
                    strokeWidth={1.5}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    {category.name}
                  </h3>

                  {category.description && (
                    <p className="mt-3 line-clamp-2 text-sm opacity-70">
                      {category.description}
                    </p>
                  )}
                </div>

              </Link>
            ))}

          </div>
        )}
      </div>
    </section>
  );
}

export default ProductCategories;
