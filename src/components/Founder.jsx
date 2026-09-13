function Founder() {
  return (
    <section
      id="founder"
      className="relative overflow-hidden bg-white py-28 text-black sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          {/* Founder Image */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-5 -top-5 h-32 w-32 border-l border-t border-black/20" />
            <div className="absolute -bottom-5 -right-5 h-32 w-32 border-b border-r border-black/20" />

            <div className="relative overflow-hidden rounded-3xl bg-gray-100">
              <img
                src="/images/founder.jpeg"
                alt="Alok Kumar, Founder of INDUSLAYER"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-black px-6 py-4 text-white shadow-xl">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                Founder
              </p>
              <p className="mt-1 text-lg font-semibold">Alok Kumar</p>
            </div>
          </div>

          {/* Founder Information */}
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
              Meet the Founder
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Engineering experience behind every idea.
            </h2>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-600">
              INDUSLAYER was founded by Alok Kumar with a vision to make
              engineering, design, and manufacturing more accessible through
              practical innovation and advanced production technologies.
            </p>

            <p className="mt-5 max-w-2xl leading-7 text-gray-600">
              With a B.Tech in Production Technology and more than 4 years of
              experience in manufacturing industries, plastic components,
              sheet-metal work, and research, Alok brings a hands-on approach
              to every project—from the first concept to the final product.
            </p>

            <div className="mt-10 grid gap-6 border-t border-black/10 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-3xl font-semibold">4+</p>
                <p className="mt-2 text-sm text-gray-500">
                  Years of industry experience
                </p>
              </div>

              <div>
                <p className="text-3xl font-semibold">B.Tech</p>
                <p className="mt-2 text-sm text-gray-500">
                  Production Technology
                </p>
              </div>
            </div>

            <div className="mt-10">
              <a
                href="#contact"
                className="inline-flex items-center rounded-xl bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Work With Alok
                <span className="ml-3">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Founder;