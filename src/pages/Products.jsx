
import { useEffect, useRef, useState } from "react";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import Pagination from "../components/Pagination";
import { getProducts } from "../services/productService";
import { getCategories } from "../services/categoryService";


const PAGE_SIZE = 12;

const DEFAULT_FILTERS = {
  search: "",
  category: "",
  minPrice: "",
  maxPrice: "",
  sort: "",
};

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
  });

  const [appliedFilters, setAppliedFilters] = useState({
    ...DEFAULT_FILTERS,
  });

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: PAGE_SIZE,
    pageCount: 0,
    total: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] = useState("");

  const resultsRef = useRef(null);

  // Load categories
  useEffect(() => {
    let active = true;

    async function loadCategories() {
      try {
        const response = await getCategories();

        if (active) {
          setCategories(response.data);
        }
      } catch (err) {
        if (active) {
          setCategoryError(err.message);
        }
      }
    }

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

  // Load products with server-side pagination
  useEffect(() => {
    let active = true;

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await getProducts({
          ...appliedFilters,
          page,
          pageSize: PAGE_SIZE,
        });

        if (active) {
          setProducts(response.data);
          setPagination(response.meta.pagination);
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
  }, [appliedFilters, page]);

  // Debounced product search
  useEffect(() => {
    if (filters.search === appliedFilters.search) {
      return;
    }

    const timeout = setTimeout(() => {
      setPage(1);

      setAppliedFilters((previous) => ({
        ...previous,
        search: filters.search,
      }));
    }, 400);

    return () => clearTimeout(timeout);
  }, [filters.search, appliedFilters.search]);

  // Update filter inputs
  function handleFilterChange(name, value) {
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Apply filters and reset pagination
  function handleApplyFilters() {
    setPage(1);
    setAppliedFilters({ ...filters });
  }

  // Reset all filters and pagination
  function handleClearFilters() {
    setPage(1);
    setFilters({ ...DEFAULT_FILTERS });
    setAppliedFilters({ ...DEFAULT_FILTERS });
  }

  // Change page
  function handlePageChange(nextPage) {
    if (
      nextPage < 1 ||
      nextPage > pagination.pageCount ||
      nextPage === page ||
      loading
    ) {
      return;
    }

    setPage(nextPage);

    resultsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  const firstProduct =
    pagination.total === 0
      ? 0
      : (pagination.page - 1) * pagination.pageSize + 1;

  const lastProduct = Math.min(
    pagination.page * pagination.pageSize,
    pagination.total
  );

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-black" />

            <span className="text-xs font-bold tracking-[0.25em] text-gray-500">
              OUR CATALOGUE
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Explore Our
            <span className="text-gray-400"> Products.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            Discover precision-engineered products and
            industrial solutions built for your requirements.
          </p>
        </div>

        {/* Catalogue Layout */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">

          {/* Filter Sidebar */}
          <aside>
            <ProductFilters
              filters={filters}
              categories={categories}
              onChange={handleFilterChange}
              onApply={handleApplyFilters}
              onClear={handleClearFilters}
            />

            {categoryError && (
              <p
                role="alert"
                className="mt-3 text-sm text-red-600"
              >
                Unable to load categories: {categoryError}
              </p>
            )}
          </aside>

          {/* Product Results */}
          <div
            ref={resultsRef}
            className="min-w-0 scroll-mt-32"
          >

            {/* Loading State */}
            {loading && (
              <div className="py-24 text-center text-gray-500">
                Loading products...
              </div>
            )}

            {/* Error State */}
            {!loading && error && (
              <div
                role="alert"
                className="rounded-xl border border-black/10 bg-gray-50 p-8 text-center"
              >
                <h2 className="text-lg font-bold">
                  Unable to load products
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setAppliedFilters({ ...appliedFilters })
                  }
                  className="mt-5 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && products.length === 0 && (
              <div className="rounded-xl border border-black/10 py-20 text-center">
                <h2 className="text-xl font-bold">
                  No products found
                </h2>

                <p className="mt-3 text-sm text-gray-500">
                  Try adjusting your search or filters.
                </p>

                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-6 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Product Catalogue */}
            {!loading && !error && products.length > 0 && (
              <>
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-5">

                  <p className="text-sm font-medium text-gray-600">
                    Showing {firstProduct}–{lastProduct} of{" "}
                    {pagination.total}{" "}
                    {pagination.total === 1
                      ? "product"
                      : "products"}
                  </p>

                  {pagination.pageCount > 1 && (
                    <p className="text-sm text-gray-500">
                      Page {pagination.page} of{" "}
                      {pagination.pageCount}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard
                      key={product.documentId}
                      product={product}
                    />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  page={pagination.page}
                  pageCount={pagination.pageCount}
                  onPageChange={handlePageChange}
                />
              </>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}

export default Products;
