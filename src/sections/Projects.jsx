import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[var(--surface)] py-24 sm:py-28"
    >
      <div className="mx-auto w-[92%] max-w-[1200px]">

        {/* Section Heading */}
        <div className="mb-16">
          <p className="mb-3 text-sm font-bold tracking-[3px] text-[var(--accent)]">
            MY RECENT WORK
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Featured <span className="text-[var(--accent)]">Projects.</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-[var(--accent)]" />

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
            A selection of projects demonstrating my experience in
            frontend development, full-stack applications and
            building practical digital solutions.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)] transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              {/* Project Screenshot */}
              <div className="relative overflow-hidden bg-[var(--surface-soft)]">

                <img
                  src={project.image}
                  alt={`${project.title} website screenshot`}
                  className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-5 top-5 rounded-full bg-slate-900/85 px-4 py-2 text-xs font-bold text-white backdrop-blur">
                  {index === 0 ? "FEATURED PROJECT" : "CLIENT PROJECT"}
                </span>

              </div>

              {/* Project Information */}
              <div className="p-6 sm:p-8">

                {/* Year and Role */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                  <span className="text-xs font-bold tracking-widest text-[var(--accent)]">
                    {project.year}
                  </span>

                  <span className="text-xs font-medium text-[var(--muted)]">
                    {project.role}
                  </span>

                </div>

                {/* Title */}
                <h3 className="text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">

                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {tag}
                    </span>
                  ))}

                </div>

                {/* Project Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3">

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    Live Demo ↗
                  </a>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-bold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      GitHub ↗
                    </a>
                  )}

                  <Link
                    to={`/project/${project.id}`}
                    className="ml-auto text-sm font-bold text-[var(--accent)] transition hover:translate-x-1"
                  >
                    Details →
                  </Link>

                </div>

              </div>
            </article>
          ))}

        </div>

        {/* Future Projects Message */}
        <div className="mt-14 text-center">

          <p className="text-sm leading-7 text-[var(--muted)]">
            More projects are currently in development.
            New additions coming soon.
          </p>

        </div>

      </div>
    </section>
  );
}