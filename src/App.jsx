import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Addresses from "./pages/Addresses";

import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";

import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<MainLayout />}>

          {/* Home */}
          <Route index element={<Home />} />

          {/* Product Catalogue */}
          <Route
            path="products"
            element={<Products />}
          />

          <Route
            path="products/:slug"
            element={<ProductDetails />}
          />

          {/* Shopping Cart */}
          <Route
            path="cart"
            element={<Cart />}
          />

          {/* Authentication */}
          <Route
            path="login"
            element={<Login />}
          />

          <Route
            path="register"
            element={<Register />}
          />

          {/* Customer Account */}
          <Route
            path="profile"
            element={<Profile />}
          />

          <Route
            path="addresses"
            element={<Addresses />}
          />

          {/* Checkout */}
          <Route
            path="checkout"
            element={<Checkout />}
          />

          {/* Order Confirmation */}
          <Route
            path="order-confirmation/:documentId"
            element={<OrderConfirmation />}
          />

          {/* Order History */}
          <Route
            path="orders"
            element={<Orders />}
          />

          {/* Individual Order */}
          <Route
            path="orders/:documentId"
            element={<OrderDetails />}
          />

        </Route>
      </Routes>
    </>
  );
}

export default App;