
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ProductCard from "./ProductCard";
import { getProducts } from "../services/productService";

function ProductShowcase() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const response = await getProducts();

        if (active) {
          setProducts(response.data.slice(0, 4));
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

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="product-showcase"
      className="border-y border-black/10 bg-gray-50 px-6 py-24 text-black sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-black" />

              <span className="text-xs font-bold tracking-[0.25em] text-gray-500">
                OUR PRODUCTS
              </span>
            </div>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Engineered for
              <span className="text-gray-400"> Performance.</span>
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-gray-600">
              Explore our range of industrial products,
              engineering components and manufacturing solutions.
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
          <p className="py-16 text-center text-gray-500">
            Loading products...
          </p>
        )}

        {/* Error State */}
        {!loading && error && (
          <p
            role="alert"
            className="py-16 text-center text-gray-500"
          >
            Unable to load products. {error}
          </p>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <p className="py-16 text-center text-gray-500">
            No products available at the moment.
          </p>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {products.map((product) => (
              <ProductCard
                key={product.documentId}
                product={product}
              />
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default ProductShowcase;
