const projects = [
  {
    number: "01",
    title: "Engineering Components",
    category: "Precision Parts",
    size: "large",
    image: "/images/m1.jpeg",
  },
  {
    number: "02",
    title: "Custom Prototypes",
    category: "3D Printing",
    size: "small",
    image: "/images/m2.jpeg",
  },
  {
    number: "03",
    title: "Mould & Casting Solutions",
    category: "Engineering",
    size: "small",
    image: "/images/m4.jpeg",
  },
  {
    number: "04",
    title: "Decorative Products",
    category: "Custom Design",
    size: "large",
    image: "/images/m5.jpeg",
  },
];

function Projects() {
  return (
    <section
      id="projects"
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

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-black" />

              <span className="text-xs font-bold tracking-[0.25em] text-gray-500">
                SELECTED WORK
              </span>
            </div>

            <h2 className="text-4xl font-bold tracking-[-0.04em] text-black sm:text-5xl lg:text-6xl">
              Ideas we've
              <span className="text-gray-400"> built.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-gray-600">
            A glimpse of the kind of engineering, prototyping and custom
            manufacturing solutions we can create.
          </p>
        </div>

        {/* Project grid */}
        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.number}
              className={`group relative overflow-hidden rounded-3xl border border-black/10 bg-gray-100 ${
                project.size === "large"
                  ? "min-h-[500px]"
                  : "min-h-[360px]"
              }`}
            >
              {/* Project image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-black/25" />

              {/* Bottom gradient */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent px-7 pb-7 pt-28">
                <div className="flex items-end justify-between gap-5">
                  <div>
                    <div className="mb-2 text-[10px] font-bold tracking-[0.25em] text-white/70">
                      {project.category}
                    </div>

                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      {project.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    aria-label={`View ${project.title}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg text-white backdrop-blur-sm transition duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black"
                  >
                    ↗
                  </button>
                </div>
              </div>

              {/* Project number */}
              <div className="absolute left-7 top-7 text-xs font-bold tracking-[0.2em] text-white/80">
                {project.number}
              </div>

              {/* Bottom hover line */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-white transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* Portfolio note */}
        <div className="mt-8 flex flex-col gap-4 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">
            More projects coming soon.
          </p>

          <a
            href="#contact"
            className="text-xs font-bold tracking-wider text-black transition hover:text-gray-500"
          >
            WORK WITH US →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;