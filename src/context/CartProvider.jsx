import { useCallback, useEffect, useRef, useState } from "react";
import { CartContext } from "./CartContext";
import { useAuth } from "./AuthContext";
import { getCart } from "../services/cartService";

export default function CartProvider({ children }) {
  const { token, isAuthenticated } = useAuth();

  const [cartState, setCartState] = useState({
    token: null,
    cart: null,
    loading: false,
    error: "",
  });

  const requestId = useRef(0);

  // Retrieve cart from backend
  const fetchCart = useCallback(async () => {
    if (!isAuthenticated || !token) {
      return null;
    }

    const currentRequest = ++requestId.current;

    try {
      const data = await getCart(token);

      if (currentRequest !== requestId.current) {
        return null;
      }

      setCartState({
        token,
        cart: data,
        loading: false,
        error: "",
      });

      return data;
    } catch (error) {
      if (currentRequest !== requestId.current) {
        return null;
      }

      setCartState((previous) => ({
        token,
        cart:
          error.status === 404 || previous.token !== token
            ? null
            : previous.cart,
        loading: false,
        error:
          error.status === 404
            ? ""
            : error.message || "Unable to retrieve cart.",
      }));

      return null;
    }
  }, [token, isAuthenticated]);

  // Manual refresh after cart operations
  const refreshCart = useCallback(async () => {
    if (!isAuthenticated || !token) {
      return null;
    }

    setCartState((previous) => ({
      token,
      cart: previous.token === token ? previous.cart : null,
      loading: true,
      error: "",
    }));

    return fetchCart();
  }, [token, isAuthenticated, fetchCart]);

  // Automatic cart retrieval after authentication
  useEffect(() => {
    if (!isAuthenticated || !token) {
      return;
    }

    fetchCart();

    return () => {
      requestId.current += 1;
    };
  }, [token, isAuthenticated, fetchCart]);

  // Only expose cart data belonging to the current session
  const hasCurrentCart =
    isAuthenticated &&
    Boolean(token) &&
    cartState.token === token;

  const cart = hasCurrentCart ? cartState.cart : null;

  const itemCount = cart?.itemCount ?? 0;

  const loading =
    isAuthenticated &&
    (!hasCurrentCart || cartState.loading);

  const error = hasCurrentCart ? cartState.error : "";

  return (
    <CartContext.Provider
      value={{
        cart,
        itemCount,
        loading,
        error,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}