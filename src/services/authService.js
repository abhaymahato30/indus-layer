import { apiRequest } from "./api";

// Customer login
export async function login(identifier, password) {
  return apiRequest("/auth/local", {
    method: "POST",
    body: {
      identifier,
      password,
    },
  });
}

// Customer registration
export async function register({
  username,
  email,
  password,
}) {
  return apiRequest("/auth/local/register", {
    method: "POST",
    body: {
      username,
      email,
      password,
    },
  });
}

// Retrieve customer profile
export async function getCurrentCustomer(token) {
  const response = await apiRequest("/customer/me", {
    token,
  });

  return response.data;
}

// Update customer profile
export async function updateCurrentCustomer(token, profile) {
  const response = await apiRequest("/customer/me", {
    method: "PUT",
    token,
    body: profile,
  });

  return response.data;
}