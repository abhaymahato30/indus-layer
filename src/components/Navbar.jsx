import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-black/10 bg-white">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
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
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="rounded-md text-sm font-semibold text-black outline-none transition-colors hover:text-gray-500 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 focus-visible:ring-offset-white"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden rounded-lg bg-black px-5 py-2.5 text-sm font-bold text-white outline-none transition hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white md:block"
        >
          Get a Quote
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/20 text-black outline-none transition hover:border-black/40 hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-black md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? (
            <span className="text-2xl leading-none" aria-hidden="true">
              ×
            </span>
          ) : (
            <span className="text-xl leading-none" aria-hidden="true">
              ☰
            </span>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`border-t border-black/10 bg-white px-6 transition-all duration-300 md:hidden ${
          isOpen
            ? "max-h-[500px] py-6 opacity-100"
            : "pointer-events-none max-h-0 overflow-hidden py-0 opacity-0"
        }`}
      >
        <nav
          className="flex flex-col gap-5"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="rounded-md text-sm font-semibold text-black outline-none transition-colors hover:text-gray-500 focus-visible:ring-2 focus-visible:ring-black"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-2 rounded-lg bg-black px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            Get a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;