import { profile, education, experience } from "../data/profile";

export default function About() {
  const qualification = education?.[0];
  const currentExperience = experience?.[0];

  return (
    <section
      id="about"
      className="bg-[var(--surface)] py-24 sm:py-28"
    >
      <div className="mx-auto w-[92%] max-w-[1200px]">

        {/* Section Heading */}
        <div className="mb-16">
          <p className="mb-3 text-sm font-bold tracking-[3px] text-[var(--accent)]">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            About <span className="text-[var(--accent)]">Me.</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-[var(--accent)]"></div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">

          {/* Introduction */}
          <div>
            <h3 className="mb-6 text-2xl font-bold leading-snug text-[var(--ink)] sm:text-3xl">
              Turning ideas into practical digital experiences.
            </h3>

            <div className="space-y-5 text-base leading-8 text-[var(--muted)]">
              <p>
                {profile.bio[0]}
              </p>

              <p>
                {profile.bio[1]}
              </p>

              <p>
                {profile.bio[2]}
              </p>
            </div>

            {/* Professional Focus */}
            <div className="mt-9 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-6">
              <h4 className="mb-3 font-bold text-[var(--ink)]">
                What I Enjoy
              </h4>

              <ul className="space-y-3 text-sm text-[var(--muted)]">
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[var(--accent)]">✓</span>
                  Building responsive and user-friendly web applications.
                </li>

                <li className="flex items-start gap-3">
                  <span className="font-bold text-[var(--accent)]">✓</span>
                  Developing practical solutions using modern technologies.
                </li>

                <li className="flex items-start gap-3">
                  <span className="font-bold text-[var(--accent)]">✓</span>
                  Learning new technologies and improving my development skills.
                </li>
              </ul>
            </div>
          </div>

          {/* Education and Experience Cards */}
          <div className="space-y-6">

            {/* Education Card */}
            {qualification && (
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">

                <div className="mb-5 flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/10 text-2xl text-[var(--accent)]">
                    🎓
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-widest text-[var(--accent)]">
                      EDUCATION
                    </p>

                    <h3 className="text-lg font-bold text-[var(--ink)]">
                      Academic Background
                    </h3>
                  </div>
                </div>

                <h4 className="mb-2 text-base font-bold text-[var(--ink)]">
                  {qualification.qualification}
                </h4>

                <p className="text-sm text-[var(--muted)]">
                  {qualification.institution}
                </p>

                <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-[var(--muted)]">
                  <span className="rounded-full border border-[var(--line)] px-3 py-1.5">
                    Completed {qualification.completion}
                  </span>

                  <span className="rounded-full border border-[var(--line)] px-3 py-1.5">
                    {qualification.location}
                  </span>
                </div>
              </div>
            )}

            {/* Experience Card */}
            {currentExperience && (
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">

                <div className="mb-5 flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/10 text-2xl text-[var(--accent)]">
                    💼
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-widest text-[var(--accent)]">
                      EXPERIENCE
                    </p>

                    <h3 className="text-lg font-bold text-[var(--ink)]">
                      Professional Background
                    </h3>
                  </div>
                </div>

                <h4 className="mb-2 text-base font-bold text-[var(--ink)]">
                  {currentExperience.title}
                </h4>

                <p className="text-sm font-medium text-[var(--muted)]">
                  {currentExperience.company}
                </p>

                <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-[var(--muted)]">
                  <span className="rounded-full border border-[var(--line)] px-3 py-1.5">
                    {currentExperience.period}
                  </span>

                  <span className="rounded-full border border-[var(--line)] px-3 py-1.5">
                    {currentExperience.location}
                  </span>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Bottom Highlight */}
        <div className="mt-16 rounded-2xl bg-slate-900 p-8 text-white sm:p-10">
          <p className="max-w-3xl text-lg font-medium leading-8 text-slate-200 sm:text-xl">
            "I believe great software comes from curiosity, continuous learning
            and the ability to turn ideas into solutions that make a difference."
          </p>

          <p className="mt-5 text-sm font-bold tracking-wide text-blue-400">
            — {profile.name}
          </p>
        </div>

      </div>
    </section>
  );
}