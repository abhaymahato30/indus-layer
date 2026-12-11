import { apiRequest } from "./api";

const ORDERS_ENDPOINT = "/orders/my-orders";

// Retrieve customer order history
export async function getOrders(
  token,
  {
    page = 1,
    pageSize = 10,
    orderStatus,
    paymentStatus,
  } = {}
) {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  });

  if (orderStatus) {
    params.set("orderStatus", orderStatus);
  }

  if (paymentStatus) {
    params.set("paymentStatus", paymentStatus);
  }

  const response = await apiRequest(
    `${ORDERS_ENDPOINT}?${params.toString()}`,
    {
      token,
    }
  );

  return response;
}

// Retrieve a single customer order
export async function getOrderDetails(
  token,
  documentId
) {
  const response = await apiRequest(
    `${ORDERS_ENDPOINT}/${encodeURIComponent(documentId)}`,
    {
      token,
    }
  );

  return response.data;
}

// Retrieve current order and payment status
export async function getOrderStatus(
  token,
  documentId
) {
  const response = await apiRequest(
    `${ORDERS_ENDPOINT}/${encodeURIComponent(documentId)}/status`,
    {
      token,
    }
  );

  return response.data;
}