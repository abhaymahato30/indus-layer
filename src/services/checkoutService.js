import { apiRequest } from "./api";

export async function checkout(
  token,
  { addressDocumentId, checkoutToken }
) {
  const response = await apiRequest("/checkout", {
    method: "POST",
    token,
    body: {
      addressDocumentId,
      checkoutToken,
    },
  });

  return response.data;
}