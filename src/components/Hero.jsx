function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-white pt-24 text-black"
    >
      {/* Subtle technical grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.7) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Soft background shape */}
      <div className="pointer-events-none absolute right-[-180px] top-[-160px] h-[520px] w-[520px] rounded-full bg-gray-100" />

      <div className="relative mx-auto flex min-h-[calc(100vh-96px)] max-w-7xl items-center px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid w-full items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left Content */}
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-black/15 bg-black/[0.03] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-black" />

              <span className="text-xs font-bold tracking-[0.18em] text-gray-600">
                3D PRINTING • ENGINEERING • MANUFACTURING
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.04] tracking-[-0.045em] text-black sm:text-6xl lg:text-7xl">
              Engineering Ideas
              <br />
              <span className="text-gray-500">
                for a Better Tomorrow.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              We transform ideas into precision-engineered products,
              prototypes, and custom solutions using modern 3D printing and
              manufacturing technologies.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-black px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-gray-800"
              >
                Start Your Project
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-xl border border-black/20 bg-white px-6 py-3.5 text-sm font-semibold text-black transition duration-300 hover:border-black hover:bg-gray-100"
              >
                Explore Services
              </a>
            </div>

            {/* Stats */}
            <div className="mt-14 flex flex-wrap gap-x-10 gap-y-6 border-t border-black/10 pt-7">
              <div>
                <div className="text-2xl font-bold text-black">4+</div>
                <div className="mt-1 text-xs text-gray-500">
                  Years Experience
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold text-black">100+</div>
                <div className="mt-1 text-xs text-gray-500">
                  Projects
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold text-black">7</div>
                <div className="mt-1 text-xs text-gray-500">
                  Core Services
                </div>
              </div>
            </div>
          </div>

          {/* Right Image Visual */}
          <div className="relative mx-auto w-full max-w-xl">
            {/* Main image frame */}
            <div className="group relative overflow-hidden rounded-[28px] border border-black/10 bg-gray-100 shadow-2xl shadow-black/10">
              <div className="aspect-[4/5] sm:aspect-[4/4.5]">
                <img
                  src="/images/printing machine vertical.jpg"
                  alt="3D printing machine used by INDUSLAYER"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              {/* Image overlay */}
              {/* <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" /> */}

              {/* Image label */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-white" />

                  <span className="text-[10px] font-bold tracking-[0.25em] text-gray-300">
                    ADVANCED MANUFACTURING
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  From digital design
                  <br />
                  to physical reality.
                </h2>
              </div>
            </div>

            {/* Floating information card */}
            <div className="absolute -left-4 top-10 rounded-xl border border-black/10 bg-white px-5 py-4 shadow-xl shadow-black/10 sm:-left-8">
              <div className="text-[10px] font-bold tracking-[0.2em] text-gray-500">
                01
              </div>

              <div className="mt-1 text-sm font-bold text-black">
                Design
              </div>
            </div>

            {/* Floating information card */}
            <div className="absolute -bottom-5 -right-4 rounded-xl border border-black/10 bg-black px-5 py-4 shadow-xl shadow-black/20 sm:-right-8">
              <div className="text-[10px] font-bold tracking-[0.2em] text-gray-400">
                02
              </div>

              <div className="mt-1 text-sm font-bold text-white">
                Prototype
              </div>
            </div>

            {/* Decorative border line */}
            <div className="pointer-events-none absolute -bottom-8 -left-8 -z-10 h-32 w-32 border-b border-l border-black/20" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;