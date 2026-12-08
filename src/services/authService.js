import { apiRequest } from "./api";

export async function login(identifier, password) {
  return apiRequest("/auth/local", {
    method: "POST",
    body: {
      identifier,
      password,
    },
  });
}

export async function getCurrentCustomer(token) {
  const response = await apiRequest("/customer/me", {
    token,
  });

  return response.data;
}