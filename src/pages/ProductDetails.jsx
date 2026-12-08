
import { useEffect, useRef, useState } from "react";
import {
  Link,
  useParams,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  ArrowLeft,
  Package,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

import { getProductBySlug } from "../services/productService";
import { getAvailability } from "../services/inventoryService";
import {
  ensureCart,
  addCartItem,
} from "../services/cartService";

import ProductGallery from "../components/ProductGallery";
import ProductInformation from "../components/ProductInformation";
import VariantSelector from "../components/VariantSelector";
import StockStatus from "../components/StockStatus";
import PurchaseControls from "../components/PurchaseControls";

function ProductDetails() {
  const { slug } = useParams();

  const navigate = useNavigate();
  const location = useLocation();

  // Customer authentication
  const {
    token,
    isAuthenticated,
    loading: authLoading,
    logout,
  } = useAuth();

  // Shared cart context
  const { refreshCart } = useCart();

  // Product state
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Variant state
  const [selectedVariantId, setSelectedVariantId] =
    useState(null);

  // Quantity state
  const [quantity, setQuantity] = useState(1);

  // Inventory state
  const [stock, setStock] = useState(null);

  // Cart state
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartFeedback, setCartFeedback] = useState(null);

  const cartRequestPending = useRef(false);

  // Load product details
  useEffect(() => {
    let active = true;

    async function loadProduct() {
      setLoading(true);
      setError("");
      setProduct(null);
      setSelectedVariantId(null);
      setStock(null);
      setQuantity(1);
      setCartFeedback(null);

      try {
        const response = await getProductBySlug(slug);

        if (active) {
          setProduct(response);

          const firstActiveVariant =
            response?.product_variants?.find(
              (variant) => variant.isActive
            );

          setSelectedVariantId(
            firstActiveVariant?.documentId ?? null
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

    loadProduct();

    return () => {
      active = false;
    };
  }, [slug]);

  // Active product variants
  const activeVariants =
    product?.product_variants?.filter(
      (variant) => variant.isActive
    ) || [];

  // Currently selected variant
  const selectedVariant =
    activeVariants.find(
      (variant) =>
        variant.documentId === selectedVariantId
    ) || null;

  // Inventory request identifiers
  const productDocumentId = product?.documentId;
  const variantDocumentId = selectedVariant?.documentId;

  const hasVariants =
    (product?.product_variants?.length ?? 0) > 0;

  const requiresQuotations =
    product?.requiresQuotations === true;

  // Unique key for current product and variant
  const stockKey = productDocumentId
    ? `${productDocumentId}:${variantDocumentId ?? ""}`
    : null;

  // Fetch availability whenever product or variant changes
  useEffect(() => {
    if (!productDocumentId) {
      return;
    }

    let active = true;

    async function loadAvailability() {
      // Products with no selectable active variants
      if (
        hasVariants &&
        !variantDocumentId &&
        !requiresQuotations
      ) {
        setStock({
          key: stockKey,
          data: {
            status: "unknown",
            availableQuantity: null,
            allowBackorder: false,
          },
          error: "",
        });

        return;
      }

      try {
        const response = await getAvailability(
          productDocumentId,
          variantDocumentId
        );

        if (active) {
          setStock({
            key: stockKey,
            data: response,
            error: "",
          });
        }
      } catch (err) {
        if (active) {
          setStock({
            key: stockKey,
            data: null,
            error: err.message,
          });
        }
      }
    }

    loadAvailability();

    return () => {
      active = false;
    };
  }, [
    productDocumentId,
    variantDocumentId,
    hasVariants,
    requiresQuotations,
    stockKey,
  ]);

  // Prevent stock from another variant being displayed
  const currentStock =
    stock?.key === stockKey ? stock : null;

  const availability = currentStock?.data ?? null;

  const stockLoading =
    Boolean(stockKey) && !currentStock;

  const stockError = currentStock?.error ?? "";

  // Handle variant selection
  function handleVariantSelect(documentId) {
    if (
      addingToCart ||
      documentId === selectedVariantId
    ) {
      return;
    }

    setStock(null);
    setQuantity(1);
    setCartFeedback(null);
    setSelectedVariantId(documentId);
  }

  // Add selected product or variant to cart
  async function handleAddToCart(selectedQuantity) {
    if (
      authLoading ||
      cartRequestPending.current ||
      !productDocumentId
    ) {
      return;
    }

    const returnTo =
      location.pathname + location.search;

    // Redirect guest customers to login
    if (!isAuthenticated || !token) {
      navigate("/login", {
        state: { returnTo },
      });

      return;
    }

    cartRequestPending.current = true;

    setAddingToCart(true);
    setCartFeedback(null);

    try {
      // Ensure customer has an active cart
      await ensureCart(token);

      // Add selected product or variant
      const response = await addCartItem(token, {
        productDocumentId,
        variantDocumentId,
        quantity: selectedQuantity,
      });

      // Display successful cart response
      setCartFeedback({
        type: "success",
        message:
          response.message ||
          "Product added to cart successfully.",
        key: stockKey,
      });

      // Synchronize shared cart state with backend
      await refreshCart();

    } catch (error) {
      // Handle expired or invalid customer session
      if (error.status === 401) {
        logout();

        navigate("/login", {
          replace: true,
          state: { returnTo },
        });

        return;
      }

      // Display backend validation or network error
      setCartFeedback({
        type: "error",
        message:
          error.message ||
          "Unable to add product to cart.",
        key: stockKey,
      });
    } finally {
      cartRequestPending.current = false;
      setAddingToCart(false);
    }
  }

  // Dynamic product information
  const displayPrice = selectedVariant
    ? selectedVariant.price
    : product?.price;

  const displayCompareAtPrice = selectedVariant
    ? selectedVariant.compareAtPrice
    : product?.compareAtPrice;

  const displaySku =
    selectedVariant?.sku || product?.sku;

  // Currency formatting
  function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: product?.currency || "INR",
      maximumFractionDigits: 2,
    }).format(price);
  }

  // Discount calculation
  const hasDiscount =
    displayPrice != null &&
    displayCompareAtPrice != null &&
    displayCompareAtPrice > displayPrice;

  return (
    <section className="min-h-screen bg-white px-6 pb-24 pt-36 text-black lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Back Navigation */}
        <Link
          to="/products"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        {/* Loading State */}
        {loading && (
          <div className="py-24 text-center text-gray-500">
            Loading product details...
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            role="alert"
            className="rounded-2xl border border-black/10 bg-gray-50 p-10 text-center"
          >
            <h2 className="text-xl font-bold">
              Unable to load product
            </h2>

            <p className="mt-3 text-gray-600">
              {error}
            </p>
          </div>
        )}

        {/* Product Not Found */}
        {!loading && !error && !product && (
          <div className="py-24 text-center">
            <Package
              size={48}
              className="mx-auto mb-6 text-gray-400"
            />

            <h2 className="text-2xl font-bold">
              Product not found
            </h2>

            <p className="mt-3 text-gray-500">
              This product may have been removed or is unavailable.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-block rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white"
            >
              Explore Products
            </Link>
          </div>
        )}

        {/* Product Details */}
        {!loading && !error && product && (
          <>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">

              {/* Product Image Gallery */}
              <ProductGallery
                key={product.documentId}
                images={product.images || []}
                productName={product.name}
              />

              {/* Product Information */}
              <div>

                {/* Product Category */}
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                  {product.category?.name}
                </p>

                {/* Product Name */}
                <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                  {product.name}
                </h1>

                {/* Dynamic SKU */}
                <p className="mt-4 text-sm text-gray-500">
                  SKU: {displaySku}
                </p>

                {/* Short Description */}
                <p className="mt-6 leading-8 text-gray-600">
                  {product.shortDescription}
                </p>

                <div className="my-8 border-t border-black/10" />

                {/* Dynamic Product Price */}
                {product.requiresQuotations ? (
                  <p className="text-2xl font-bold">
                    Price on Request
                  </p>
                ) : displayPrice != null ? (
                  <div>
                    <div className="flex flex-wrap items-center gap-4">

                      {/* Selling Price */}
                      <p className="text-3xl font-bold">
                        {formatPrice(displayPrice)}
                      </p>

                      {/* Original Price */}
                      {hasDiscount && (
                        <p className="text-lg text-gray-400 line-through">
                          {formatPrice(displayCompareAtPrice)}
                        </p>
                      )}
                    </div>

                    {/* Discount Amount */}
                    {hasDiscount && (
                      <p className="mt-2 text-sm font-medium text-gray-600">
                        Save{" "}
                        {formatPrice(
                          displayCompareAtPrice - displayPrice
                        )}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-xl font-semibold">
                    Price unavailable
                  </p>
                )}

                {/* Variant Selection */}
                <VariantSelector
                  variants={activeVariants}
                  selectedVariant={selectedVariant}
                  onSelect={handleVariantSelect}
                  currency={product.currency || "INR"}
                  requiresQuotations={product.requiresQuotations}
                />

                {/* Stock Availability */}
                <div className="mt-8 rounded-xl border border-black/10 bg-gray-50 p-5">
                  <StockStatus
                    availability={availability}
                    loading={stockLoading}
                    error={stockError}
                  />
                </div>

                {/* Purchase Controls */}
                <PurchaseControls
                  product={product}
                  selectedVariant={selectedVariant}
                  availability={availability}
                  stockLoading={stockLoading}
                  stockError={stockError}
                  quantity={quantity}
                  onQuantityChange={setQuantity}
                  onAddToCart={
                    authLoading
                      ? undefined
                      : handleAddToCart
                  }
                  addingToCart={addingToCart}
                />

                {/* Cart Feedback */}
                {cartFeedback &&
                  cartFeedback.key === stockKey && (
                    <div
                      role={
                        cartFeedback.type === "success"
                          ? "status"
                          : "alert"
                      }
                      className={`mt-5 rounded-xl border p-4 ${
                        cartFeedback.type === "success"
                          ? "border-green-200 bg-green-50 text-green-800"
                          : "border-red-200 bg-red-50 text-red-700"
                      }`}
                    >
                      <div className="flex items-start gap-3">

                        {/* Feedback Icon */}
                        {cartFeedback.type === "success" ? (
                          <CheckCircle
                            size={20}
                            className="shrink-0"
                          />
                        ) : (
                          <AlertCircle
                            size={20}
                            className="shrink-0"
                          />
                        )}

                        {/* Feedback Message */}
                        <div>
                          <p className="text-sm font-medium">
                            {cartFeedback.message}
                          </p>

                          {/* View Cart Link */}
                          {cartFeedback.type === "success" && (
                            <Link
                              to="/cart"
                              className="mt-3 inline-block text-sm font-semibold underline"
                            >
                              View Cart
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

              </div>
            </div>

            {/* Description and Specifications */}
            <ProductInformation product={product} />
          </>
        )}

      </div>
    </section>
  );
}

export default ProductDetails;
