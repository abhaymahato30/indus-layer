
import { apiRequest } from "./api";

export function getProducts({
  search = "",
  category = "",
  minPrice = "",
  maxPrice = "",
  sort = "",
  page,
  pageSize,
} = {}) {
  const params = new URLSearchParams();

  params.set("populate", "*");

  // Product search
  if (search.trim()) {
    params.set("filters[name][$containsi]", search.trim());
  }

  // Category filter
  if (category) {
    params.set("filters[category][slug][$eq]", category);
  }

  // Minimum price
  if (minPrice !== "" && minPrice != null) {
    params.set("filters[price][$gte]", minPrice);
  }

  // Maximum price
  if (maxPrice !== "" && maxPrice != null) {
    params.set("filters[price][$lte]", maxPrice);
  }

  // Sorting
  if (sort) {
    params.set("sort", sort);
  }

  // Exclude quotation-only products when filtering
  // or sorting by price
  if (
    (minPrice !== "" && minPrice != null) ||
    (maxPrice !== "" && maxPrice != null) ||
    sort.startsWith("price:")
  ) {
    params.set("filters[requiresQuotations][$eq]", "false");
  }

  // Pagination
  if (page !== undefined) {
    params.set("pagination[page]", page);
  }

  if (pageSize !== undefined) {
    params.set("pagination[pageSize]", pageSize);
  }

  return apiRequest(`/products?${params.toString()}`);
}

export async function getProductBySlug(slug) {
  const params = new URLSearchParams();

  params.set("filters[slug][$eq]", slug);
  params.set("populate", "*");

  const response = await apiRequest(
    `/products?${params.toString()}`
  );

  return response.data[0] ?? null;
}
