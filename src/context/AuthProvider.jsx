import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

import {
  login as loginRequest,
  getCurrentCustomer,
  updateCurrentCustomer,
} from "../services/authService";

const TOKEN_KEY = "induslayer_customer_token";

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => sessionStorage.getItem(TOKEN_KEY)
  );

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));
  const [sessionError, setSessionError] = useState("");

  useEffect(() => {
    if (!token) return;

    let active = true;

    async function restoreSession() {
      try {
        const profile = await getCurrentCustomer(token);

        if (active) {
          setCustomer(profile);
          setSessionError("");
        }
      } catch (error) {
        if (!active) return;

        if (error.status === 401) {
          sessionStorage.removeItem(TOKEN_KEY);
          setToken(null);
          setCustomer(null);
          setSessionError("Session expired. Please log in again.");
        } else {
          setSessionError(error.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, [token]);

  async function login(identifier, password) {
    const response = await loginRequest(identifier, password);

    if (!response?.jwt) {
      throw new Error("Authentication failed.");
    }

    const profile = await getCurrentCustomer(response.jwt);

    sessionStorage.setItem(TOKEN_KEY, response.jwt);

    setToken(response.jwt);
    setCustomer(profile);
    setSessionError("");
    setLoading(false);

    return profile;
  }

  // Update customer profile
  async function updateProfile(profile) {
    if (!token || !customer) {
      throw new Error("Authentication required.");
    }

    const updatedCustomer = await updateCurrentCustomer(
      token,
      profile
    );

    if (sessionStorage.getItem(TOKEN_KEY) === token) {
      setCustomer(updatedCustomer);
    }

    return updatedCustomer;
  }

  function logout() {
    sessionStorage.removeItem(TOKEN_KEY);

    setToken(null);
    setCustomer(null);
    setSessionError("");
    setLoading(false);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        customer,
        loading,
        sessionError,
        isAuthenticated: Boolean(token && customer),
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}