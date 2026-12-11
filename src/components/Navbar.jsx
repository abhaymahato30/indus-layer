import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Search,
  UserRound,
  ShoppingCart,
  LogOut,
  MapPin,
  Package,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const navigate = useNavigate();

  const {
    customer,
    isAuthenticated,
    loading,
    logout,
  } = useAuth();

  const { itemCount } = useCart();

  const navLinks = [
    { name: "Products", href: "/products" },
    { name: "Services", href: "/#services" },
    { name: "Process", href: "/#process" },
    { name: "Projects", href: "/#projects" },
    { name: "Contact", href: "/#contact" },
  ];

  const closeMenu = () => {
    setIsOpen(false);
    setAccountOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login", { replace: true });
  };

  const iconClass =
    "flex h-10 w-10 items-center justify-center rounded-lg text-black outline-none transition hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-black";

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-black/10 bg-white">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <a
          href="/#home"
          onClick={closeMenu}
          className="flex items-center outline-none transition-opacity hover:opacity-70 focus-visible:ring-2 focus-visible:ring-black"
          aria-label="INDUSLAYER home"
        >
          <img
            src="/images/logo.png"
            alt="INDUSLAYER"
            className="h-20 w-auto max-w-none object-contain sm:h-24"
          />
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) =>
            link.href.includes("#") ? (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="rounded-md text-sm font-semibold text-black outline-none transition-colors hover:text-gray-500 focus-visible:ring-2 focus-visible:ring-black"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                onClick={closeMenu}
                className="rounded-md text-sm font-semibold text-black outline-none transition-colors hover:text-gray-500 focus-visible:ring-2 focus-visible:ring-black"
              >
                {link.name}
              </Link>
            )
          )}
        </nav>

        {/* Customer Actions */}
        <div className="flex items-center gap-1 sm:gap-2">

          {/* Search */}
          <Link
            to="/products"
            onClick={closeMenu}
            className={iconClass}
            aria-label="Browse products"
          >
            <Search size={21} />
          </Link>

          {/* Customer Account */}
          <div className="relative">
            {loading ? (
              <button
                type="button"
                disabled
                className={`${iconClass} opacity-50`}
                aria-label="Checking customer session"
              >
                <UserRound size={21} />
              </button>

            ) : isAuthenticated ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setAccountOpen((current) => !current);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setAccountOpen(false);
                    }
                  }}
                  className={`${iconClass} ${
                    accountOpen ? "bg-black/5" : ""
                  }`}
                  aria-label="Customer account"
                  aria-expanded={accountOpen}
                  aria-controls="customer-account-panel"
                >
                  <UserRound size={21} />
                </button>

                {/* Account Dropdown */}
                {accountOpen && (
                  <div
                    id="customer-account-panel"
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        setAccountOpen(false);
                      }
                    }}
                    className="absolute right-0 top-full z-50 mt-3 w-56 rounded-xl border border-black/10 bg-white p-4 text-black shadow-lg"
                  >

                    {/* Customer Information */}
                    <div className="border-b border-black/10 pb-3">
                      <p className="break-words text-sm font-semibold">
                        {customer?.fullName || "Customer"}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Customer account
                      </p>
                    </div>

                    {/* My Profile */}
                    <Link
                      to="/profile"
                      onClick={closeMenu}
                      className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition hover:bg-black/5"
                    >
                      <UserRound size={17} />
                      My Profile
                    </Link>

                    {/* My Addresses */}
                    <Link
                      to="/addresses"
                      onClick={closeMenu}
                      className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition hover:bg-black/5"
                    >
                      <MapPin size={17} />
                      My Addresses
                    </Link>

                    {/* My Orders */}
                    <Link
                      to="/orders"
                      onClick={closeMenu}
                      className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition hover:bg-black/5"
                    >
                      <Package size={17} />
                      My Orders
                    </Link>

                    {/* Logout */}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition hover:bg-black/5"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>

                  </div>
                )}
              </>
            ) : (
              <Link
                to="/login"
                onClick={closeMenu}
                className={iconClass}
                aria-label="Customer login"
              >
                <UserRound size={21} />
              </Link>
            )}
          </div>

          {/* Shopping Cart */}
          <Link
            to="/cart"
            onClick={closeMenu}
            className={`${iconClass} relative`}
            aria-label={`Shopping cart, ${itemCount} units`}
          >
            <ShoppingCart size={21} />

            {itemCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-black px-1 text-[10px] font-bold leading-none text-white"
              >
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </Link>

          {/* Desktop CTA */}
          <a
            href="/#contact"
            onClick={closeMenu}
            className="ml-3 hidden rounded-lg bg-black px-5 py-2.5 text-sm font-bold text-white outline-none transition hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 lg:block"
          >
            Get a Quote
          </a>

          {/* Mobile Menu */}
          <button
            type="button"
            onClick={() => {
              setAccountOpen(false);
              setIsOpen((current) => !current);
            }}
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-lg border border-black/20 text-black outline-none transition hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-black lg:hidden"
            aria-label={
              isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <span
              className="text-xl leading-none"
              aria-hidden="true"
            >
              {isOpen ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        hidden={!isOpen}
        className="border-t border-black/10 bg-white px-6 py-6 lg:hidden"
      >
        <nav
          className="flex flex-col gap-5"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) =>
            link.href.includes("#") ? (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="rounded-md text-sm font-semibold text-black outline-none transition-colors hover:text-gray-500 focus-visible:ring-2 focus-visible:ring-black"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                onClick={closeMenu}
                className="rounded-md text-sm font-semibold text-black outline-none transition-colors hover:text-gray-500 focus-visible:ring-2 focus-visible:ring-black"
              >
                {link.name}
              </Link>
            )
          )}

          <a
            href="/#contact"
            onClick={closeMenu}
            className="mt-2 rounded-lg bg-black px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Get a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;