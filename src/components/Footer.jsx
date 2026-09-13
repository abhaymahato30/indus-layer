function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white text-black">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="inline-flex items-center outline-none transition-opacity hover:opacity-60 focus-visible:ring-2 focus-visible:ring-black"
            >
              <img
                src="/images/logo.png"
                alt="INDUSLAYER"
                className="h-16 w-auto object-contain"
              />
            </a>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-600">
              Engineering ideas for a better tomorrow. We transform concepts
              into precision-engineered products, prototypes and custom
              solutions.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-black">
              NAVIGATION
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              <a
                href="#home"
                className="text-sm text-gray-500 transition hover:text-black"
              >
                Home
              </a>

              <a
                href="#services"
                className="text-sm text-gray-500 transition hover:text-black"
              >
                Services
              </a>

              <a
                href="#process"
                className="text-sm text-gray-500 transition hover:text-black"
              >
                Process
              </a>

              <a
                href="#projects"
                className="text-sm text-gray-500 transition hover:text-black"
              >
                Projects
              </a>

              <a
                href="#contact"
                className="text-sm text-gray-500 transition hover:text-black"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-black">
              CONTACT
            </h3>

            <div className="mt-5 space-y-3">
              <a
                href="mailto:induslayer2@gmail.com"
                className="block text-sm text-gray-500 transition hover:text-black"
              >
                induslayer2@gmail.com
              </a>

              <a
                href="tel:+919355570559"
                className="block text-sm text-gray-500 transition hover:text-black"
              >
                +91 93555 70559
              </a>

              <p className="text-sm leading-6 text-gray-500">
                Rohtas, Bihar
                <br />
                India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col gap-4 border-t border-black/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} INDUSLAYER. All rights reserved.
          </p>

          <p className="text-xs text-gray-400">
            Engineering Ideas for a Better Tomorrow.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;