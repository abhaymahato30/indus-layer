const services = [
  {
    number: "01",
    title: "3D Printing & Prototyping",
    description:
      "Turn your concepts into accurate physical prototypes and functional parts with modern 3D printing.",
    icon: "◈",
    image: "/images/m1.jpeg",
  },
  {
    number: "02",
    title: "Engineering Parts & Models",
    description:
      "Precision-engineered components and custom models designed around your technical requirements.",
    icon: "⚙",
    image: "/images/m2.jpeg",
  },
  {
    number: "03",
    title: "Custom Mould Design",
    description:
      "Practical mould design solutions for manufacturing, casting and production applications.",
    icon: "⬡",
    image: "/images/m3.jpeg",
  },
  {
    number: "04",
    title: "Core & Cavity for Casting",
    description:
      "Design and development of core and cavity systems for reliable casting applications.",
    icon: "◇",
    image: "/images/m4.jpeg",
  },
  {
    number: "05",
    title: "Human Statues",
    description:
      "Custom-designed and 3D printed human figures, statues and detailed decorative models.",
    icon: "♙",
    image: "/images/m5.jpeg",
  },
  {
    number: "06",
    title: "Decorative Lights & Lamps",
    description:
      "Unique custom lighting products combining functional design with modern 3D printing.",
    icon: "◉",
    image: "/images/m6.jpeg",
  },
  {
    number: "07",
    title: "Custom Unique Gifts",
    description:
      "Personalized and creative 3D printed products designed to make every occasion special.",
    icon: "✦",
    image: "/images/m7.jpeg",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-28 text-black sm:py-36"
    >
      {/* Subtle technical grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.8) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Decorative background shape */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-gray-100" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-black" />

            <span className="text-xs font-bold tracking-[0.25em] text-gray-500">
              WHAT WE DO
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-[-0.04em] text-black sm:text-5xl lg:text-6xl">
            From idea to
            <span className="text-gray-400"> reality.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            From precision engineering components to custom 3D printed
            products, we build solutions that turn your ideas into
            something real.
          </p>
        </div>

        {/* Services grid */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.number}
              className={`group relative min-h-[360px] overflow-hidden rounded-2xl border border-black/10 bg-black text-white transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/20 ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >
              {/* Background image */}
              <img
                src={service.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Image overlays */}
              <div className="absolute inset-0 bg-black/55 transition duration-500 group-hover:bg-black/65" />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />

              {/* Card content */}
              <div className="relative flex h-full min-h-[360px] flex-col p-7">
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-white/60">
                    {service.number}
                  </span>

                  <span className="text-3xl text-white/70 transition duration-500 group-hover:scale-110 group-hover:text-white">
                    {service.icon}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-auto">
                  <h3 className="max-w-md text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-white/70">
                    {service.description}
                  </p>

                  {/* Learn more */}
                  <div className="mt-7 flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-white/60 transition group-hover:text-white">
                    <span>LEARN MORE</span>

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom hover line */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-white transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-black/10 bg-gray-50 p-7 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-lg font-bold text-black sm:text-xl">
              Have something specific in mind?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Tell us about your project and we'll help you find the right
              solution.
            </p>
          </div>

          <a
            href="#contact"
            className="shrink-0 rounded-xl bg-black px-6 py-3.5 text-sm font-bold text-white transition hover:bg-gray-800 hover:shadow-lg hover:shadow-black/10"
          >
            Discuss Your Project →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;``