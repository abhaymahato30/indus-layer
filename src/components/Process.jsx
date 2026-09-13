const steps = [
  {
    number: "01",
    title: "Share Your Idea",
    description:
      "Tell us what you want to build. Share your concept, drawing, measurements, CAD file or simply describe your requirement.",
  },
  {
    number: "02",
    title: "Design & Engineering",
    description:
      "We analyse your requirements and develop or refine the design for functionality, accuracy and manufacturability.",
  },
  {
    number: "03",
    title: "Prototype & Validate",
    description:
      "We create a physical prototype so the design can be evaluated, tested and improved before final production.",
  },
  {
    number: "04",
    title: "Build & Deliver",
    description:
      "Once everything is approved, we manufacture the final product and deliver a solution ready for real-world use.",
  },
];

function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-gray-50 py-28 text-black sm:py-36"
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
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-white" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-black" />

              <span className="text-xs font-bold tracking-[0.25em] text-gray-500">
                OUR PROCESS
              </span>
            </div>

            <h2 className="text-4xl font-bold tracking-[-0.04em] text-black sm:text-5xl">
              From concept
              <br />
              <span className="text-gray-400">to creation.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-gray-600 lg:ml-auto sm:text-lg">
            A straightforward engineering process designed to turn your ideas
            into accurate, functional and production-ready products.
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative mt-20">
          {/* Connecting line - desktop */}
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-black/15 lg:block" />

          <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((step) => (
              <div key={step.number} className="group relative">
                {/* Number */}
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-black/15 bg-gray-50 text-sm font-bold text-black transition duration-500 group-hover:border-black group-hover:bg-black group-hover:text-white group-hover:shadow-xl group-hover:shadow-black/10">
                  {step.number}
                </div>

                {/* Content */}
                <div className="mt-7">
                  <h3 className="text-xl font-bold tracking-tight text-black">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {step.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="mt-6 text-sm text-gray-400 transition duration-300 group-hover:translate-x-1 group-hover:text-black">
                  →
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom highlight */}
        <div className="mt-24 overflow-hidden rounded-3xl border border-black/10 bg-white p-8 shadow-sm sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-xs font-bold tracking-[0.25em] text-gray-500">
                BUILT AROUND YOUR REQUIREMENTS
              </div>

              <h3 className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-black sm:text-3xl">
                Don't have a finished design?
                <span className="text-gray-400"> That's okay.</span>
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600">
                You can start with an idea, sketch or reference. We'll help
                turn it into something that can actually be built.
              </p>
            </div>

            <a
              href="#contact"
              className="shrink-0 rounded-xl bg-black px-6 py-3.5 text-sm font-bold text-white transition hover:bg-gray-800 hover:shadow-lg hover:shadow-black/10"
            >
              Start With an Idea →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;