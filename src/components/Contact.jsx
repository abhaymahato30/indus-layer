function Contact() {
  return (
    <section
      id="contact"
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

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* LEFT */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-black" />

              <span className="text-xs font-bold tracking-[0.25em] text-gray-500">
                GET IN TOUCH
              </span>
            </div>

            <h2 className="text-4xl font-bold tracking-[-0.04em] text-black sm:text-5xl">
              Let's talk about
              <br />
              <span className="text-gray-400">your project.</span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
              Tell us what you're looking to build. Share your idea,
              requirements or project details and we'll get back to you.
            </p>

            {/* Contact details */}
            <div className="mt-10 space-y-6">
              <a
                href="mailto:induslayer2@gmail.com"
                className="group flex items-center gap-4"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white text-lg text-black transition group-hover:bg-black group-hover:text-white">
                  @
                </div>

                <div>
                  <div className="text-xs font-bold tracking-[0.15em] text-gray-400">
                    EMAIL
                  </div>

                  <div className="mt-1 text-sm font-medium text-gray-700 transition group-hover:text-black">
                    induslayer2@gmail.com
                  </div>
                </div>
              </a>

              <a
                href="tel:+919355570559"
                className="group flex items-center gap-4"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white text-lg text-black transition group-hover:bg-black group-hover:text-white">
                  ☎
                </div>

                <div>
                  <div className="text-xs font-bold tracking-[0.15em] text-gray-400">
                    PHONE
                  </div>

                  <div className="mt-1 text-sm font-medium text-gray-700 transition group-hover:text-black">
                    +91 93555 70559
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white text-lg text-black">
                  ◎
                </div>

                <div>
                  <div className="text-xs font-bold tracking-[0.15em] text-gray-400">
                    LOCATION
                  </div>

                  <div className="mt-1 text-sm font-medium text-gray-700">
                    Rohtas, Bihar, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — FORM */}
          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
            <form className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-semibold tracking-wide text-gray-500"
                  >
                    YOUR NAME
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-black/10 bg-gray-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-gray-400 transition focus:border-black focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold tracking-wide text-gray-500"
                  >
                    EMAIL
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-black/10 bg-gray-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-gray-400 transition focus:border-black focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-xs font-semibold tracking-wide text-gray-500"
                >
                  PHONE
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-xl border border-black/10 bg-gray-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-gray-400 transition focus:border-black focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="project-details"
                  className="mb-2 block text-xs font-semibold tracking-wide text-gray-500"
                >
                  PROJECT DETAILS
                </label>

                <textarea
                  id="project-details"
                  name="projectDetails"
                  rows="5"
                  placeholder="Tell us about your project..."
                  className="w-full resize-none rounded-xl border border-black/10 bg-gray-50 px-4 py-3.5 text-sm text-black outline-none placeholder:text-gray-400 transition focus:border-black focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-black py-4 text-sm font-bold text-white transition hover:bg-gray-800 hover:shadow-lg hover:shadow-black/10"
              >
                Send Project Enquiry →
              </button>

              <p className="text-center text-xs text-gray-400">
                We'll get back to you as soon as possible.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;