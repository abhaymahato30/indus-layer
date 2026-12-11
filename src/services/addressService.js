import { apiRequest } from "./api";

const ADDRESS_ENDPOINT = "/customer/me/addresses";

// Retrieve customer addresses
export async function getAddresses(token) {
  const response = await apiRequest(ADDRESS_ENDPOINT, {
    token,
  });

  return response.data;
}

// Create address
export async function createAddress(token, address) {
  const response = await apiRequest(ADDRESS_ENDPOINT, {
    method: "POST",
    token,
    body: address,
  });

  return response.data;
}

// Update address
export async function updateAddress(
  token,
  documentId,
  address
) {
  const response = await apiRequest(
    `${ADDRESS_ENDPOINT}/${encodeURIComponent(documentId)}`,
    {
      method: "PUT",
      token,
      body: address,
    }
  );

  return response.data;
}

// Delete address
export async function deleteAddress(token, documentId) {
  return apiRequest(
    `${ADDRESS_ENDPOINT}/${encodeURIComponent(documentId)}`,
    {
      method: "DELETE",
      token,
    }
  );
}

// Set default address
export async function setDefaultAddress(token, documentId) {
  return updateAddress(token, documentId, {
    isDefault: true,
  });
}