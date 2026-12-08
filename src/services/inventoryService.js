
import { apiRequest } from "./api";

export async function getAvailability(
  productDocumentId,
  variantDocumentId
) {
  const params = new URLSearchParams();

  if (variantDocumentId) {
    params.set("variantDocumentId", variantDocumentId);
  }

  const query = params.toString();

  const endpoint =
    `/products/${encodeURIComponent(productDocumentId)}/availability` +
    (query ? `?${query}` : "");

  const response = await apiRequest(endpoint);

  return response.data;
}
