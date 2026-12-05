import { skills } from "../data/profile";

// Icons for each technical skill category.
const categoryIcons = {
  Frontend: "🎨",
  Backend: "⚙️",
  Database: "🗄️",
  Tools: "🛠️",
  CurrentlyLearning: "📚",
};

// Display names for the skill categories.
const categoryTitles = {
  Frontend: "Frontend Development",
  Backend: "Backend Development",
  Database: "Database & Storage",
  Tools: "Tools & Platforms",
  CurrentlyLearning: "Currently Learning",
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[var(--bg)] py-24 sm:py-28"
    >
      <div className="mx-auto w-[92%] max-w-[1200px]">

        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-bold tracking-[3px] text-[var(--accent)]">
            MY TECHNICAL EXPERTISE
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Skills & <span className="text-[var(--accent)]">Technologies.</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-[var(--accent)]" />

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
            Technologies and tools I've used across professional work,
            personal projects and ongoing learning.
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {Object.entries(skills).map(([category, technologies]) => (
            <div
              key={category}
              className={`group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-xl ${
                category === "CurrentlyLearning"
                  ? "border-dashed"
                  : ""
              }`}
            >

              {/* Category Heading */}
              <div className="mb-6 flex items-center gap-4">

                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-500/10 text-2xl">
                  {categoryIcons[category] || "💻"}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[var(--ink)]">
                    {categoryTitles[category] || category}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {technologies.length} technologies
                  </p>
                </div>

              </div>

              {/* Technology Badges */}
              <div className="flex flex-wrap gap-2.5">

                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-sm font-medium text-[var(--muted)] transition duration-200 hover:border-[var(--accent)] hover:bg-blue-500/5 hover:text-[var(--accent)]"
                  >
                    {technology}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>

        {/* Bottom Highlight */}
        <div className="mt-12 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 sm:p-9">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h3 className="text-xl font-bold text-[var(--ink)]">
                Always Learning. Always Building.
              </h3>

              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                Continuously developing my skills through practical projects,
                experimentation and exploring new technologies.
              </p>
            </div>

            <span className="shrink-0 text-4xl" aria-hidden="true">
              🚀
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}