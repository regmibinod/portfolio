import { education } from "../data/profile";

export default function Education() {
  return (
    <section
      id="education"
      className="bg-[var(--bg)] py-24 sm:py-28"
    >
      <div className="mx-auto w-[92%] max-w-[1200px]">

        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-bold tracking-[3px] text-[var(--accent)]">
            MY ACADEMIC BACKGROUND
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Education<span className="text-[var(--accent)]">.</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-[var(--accent)]" />

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
            My academic foundation in computer science and software development.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 gap-6">

          {education.map((item, index) => (
            <article
              key={`${item.institution}-${index}`}
              className="group relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-xl sm:p-9"
            >

              {/* Decorative Accent */}
              <div className="absolute right-0 top-0 h-1.5 w-32 rounded-bl-xl bg-[var(--accent)]" />

              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

                {/* Education Icon */}
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-blue-500/10 text-3xl">
                  🎓
                </div>

                {/* Qualification Details */}
                <div className="flex-1">

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <span className="rounded-full bg-blue-500/10 px-4 py-2 text-xs font-bold text-[var(--accent)]">
                      Completed {item.completion}
                    </span>

                    <span className="text-sm text-[var(--muted)]">
                      {item.location}
                    </span>

                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-[var(--ink)] sm:text-2xl">
                    {item.qualification}
                  </h3>

                  <p className="mt-3 text-base font-semibold text-[var(--accent)]">
                    {item.institution}
                  </p>

                  <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                    Academic foundation in computer science, programming
                    and software development.
                  </p>

                </div>
              </div>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}