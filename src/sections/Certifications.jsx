export default function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-[var(--surface)] py-24 sm:py-28"
    >
      <div className="mx-auto w-[92%] max-w-[1200px]">

        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-bold tracking-[3px] text-[var(--accent)]">
            PROFESSIONAL DEVELOPMENT
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Certifications<span className="text-[var(--accent)]">.</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-[var(--accent)]" />

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
            Professional learning and qualifications that support my
            software development journey.
          </p>
        </div>

        {/* Certificate Card */}
        <div className="group relative max-w-3xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-xl sm:p-10">

          {/* Decorative Accent */}
          <div className="absolute right-0 top-0 h-2 w-32 rounded-bl-xl bg-[var(--accent)]" />

          <div className="flex flex-col gap-7 sm:flex-row sm:items-start">

            {/* Certificate Icon */}
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-blue-500/10 text-3xl">
              🎓
            </div>

            {/* Certificate Information */}
            <div className="flex-1">

              <p className="mb-2 text-xs font-bold tracking-[2px] text-[var(--accent)]">
                INDUSTRY CONNECT
              </p>

              <h3 className="text-2xl font-bold text-[var(--ink)]">
                Software Developer
              </h3>

              <p className="mt-3 text-sm text-[var(--muted)]">
                Issued July 2020
              </p>

              {/* Credential Details */}
              <div className="mt-6 flex flex-wrap gap-3">

                <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--muted)]">
                  Professional Certificate
                </span>

                <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs font-semibold text-green-600">
                  Certificate Available Online
                </span>

              </div>

              {/* View Certificate */}
              <a
                href="https://industryconnect.io/en/Authority/DisplayCertificate?guid=b3bd2200-d6c4-4f93-b27a-83eebb008497"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20"
              >
                View Certificate
                <span aria-hidden="true">↗</span>
              </a>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}