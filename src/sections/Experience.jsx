import { experience } from "../data/profile";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[var(--bg)] py-24 sm:py-28"
    >
      <div className="mx-auto w-[92%] max-w-[1200px]">

        {/* Section Heading */}
        <div className="mb-16">
          <p className="mb-3 text-sm font-bold tracking-[3px] text-[var(--accent)]">
            MY PROFESSIONAL JOURNEY
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Work <span className="text-[var(--accent)]">Experience.</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-[var(--accent)]" />

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
            My professional experience in web development, eCommerce
            management and technical support.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative ml-3 border-l-2 border-[var(--line)] pl-8 sm:ml-5 sm:pl-12">

          {experience.map((job, index) => (
            <article
              key={`${job.company}-${index}`}
              className="relative pb-12 last:pb-0"
            >

              {/* Timeline Marker */}
              <span className="absolute -left-[42px] top-1 h-5 w-5 rounded-full border-4 border-[var(--bg)] bg-[var(--accent)] shadow-[0_0_0_2px_var(--accent)] sm:-left-[58px]" />

              {/* Experience Card */}
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">

                {/* Period and Location */}
                <div className="mb-6 flex flex-wrap items-center gap-3">

                  <span className="rounded-full bg-blue-500/10 px-4 py-2 text-xs font-bold text-[var(--accent)]">
                    {job.period}
                  </span>

                  <span className="text-sm text-[var(--muted)]">
                    {job.location}
                  </span>

                </div>

                {/* Job Details */}
                <h3 className="text-xl font-bold text-[var(--ink)] sm:text-2xl">
                  {job.title}
                </h3>

                <p className="mt-2 font-semibold text-[var(--accent)]">
                  {job.company}
                </p>

                {/* Description */}
                <p className="mt-5 max-w-3xl text-sm leading-8 text-[var(--muted)]">
                  {job.description}
                </p>

                {/* Responsibilities */}
                {job.responsibilities?.length > 0 && (
                  <div className="mt-7">

                    <h4 className="mb-4 text-sm font-bold text-[var(--ink)]">
                      Key Responsibilities
                    </h4>

                    <ul className="space-y-3">

                      {job.responsibilities.map((responsibility, responsibilityIndex) => (
                        <li
                          key={responsibilityIndex}
                          className="flex items-start gap-3 text-sm leading-7 text-[var(--muted)]"
                        >
                          <span className="mt-1 font-bold text-[var(--accent)]">
                            ✓
                          </span>

                          <span>{responsibility}</span>
                        </li>
                      ))}

                    </ul>
                  </div>
                )}

                {/* Company Website */}
                {job.website && (
                  <a
                    href={job.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:gap-3"
                  >
                    Visit Company Website
                    <span aria-hidden="true">↗</span>
                  </a>
                )}

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}