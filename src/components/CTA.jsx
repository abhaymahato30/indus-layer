function CTA() {
  return (
    <section className="relative overflow-hidden bg-black py-24 text-white sm:py-32">
      {/* Background image */}
      <img
        src="/images/printing machine 2.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark image overlay */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/65 to-black/80" />

      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-8">
        {/* Label */}
        <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-white" />

          <span className="text-xs font-bold tracking-[0.2em] text-white/80">
            LET'S BUILD SOMETHING
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl font-bold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
          Have an idea?
          <br />
          <span className="text-white/55">Let's build it.</span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
          Whether you have a finished CAD design, a rough sketch or just an
          idea, let's turn it into something real.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="rounded-xl bg-white px-7 py-4 text-sm font-bold text-black transition hover:bg-gray-200 hover:shadow-2xl hover:shadow-white/10"
          >
            Start Your Project →
          </a>

          <a
            href="tel:+919355570559"
            className="rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
          >
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default CTA;