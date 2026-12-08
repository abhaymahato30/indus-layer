import { apiRequest } from "./api";

const CART_ENDPOINT = "/cart/my-cart";

export async function getCart(token) {
  const response = await apiRequest(CART_ENDPOINT, {
    token,
  });

  return response.data;
}

export async function createCart(token) {
  return apiRequest(CART_ENDPOINT, {
    method: "POST",
    token,
  });
}

export async function ensureCart(token) {
  try {
    return await getCart(token);
  } catch (error) {
    if (error.status !== 404) {
      throw error;
    }

    await createCart(token);

    return getCart(token);
  }
}

export async function addCartItem(
  token,
  {
    productDocumentId,
    variantDocumentId,
    quantity = 1,
  }
) {
  const body = {
    productDocumentId,
    quantity,
  };

  if (variantDocumentId) {
    body.variantDocumentId = variantDocumentId;
  }

  return apiRequest(`${CART_ENDPOINT}/items`, {
    method: "POST",
    token,
    body,
  });
}

export async function updateCartItem(
  token,
  itemDocumentId,
  quantity
) {
  return apiRequest(
    `${CART_ENDPOINT}/items/${encodeURIComponent(itemDocumentId)}`,
    {
      method: "PUT",
      token,
      body: { quantity },
    }
  );
}

export async function removeCartItem(
  token,
  itemDocumentId
) {
  return apiRequest(
    `${CART_ENDPOINT}/items/${encodeURIComponent(itemDocumentId)}`,
    {
      method: "DELETE",
      token,
    }
  );
}

export async function clearCart(token) {
  return apiRequest(`${CART_ENDPOINT}/items`, {
    method: "DELETE",
    token,
  });
}