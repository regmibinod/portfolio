import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

const projectScreenshots = {
  binodshopzone: [
    {
      name: "Homepage",
      file: "homepage.png",
    },
    {
      name: "Product Listing",
      file: "products.png",
    },
    {
      name: "Product Details",
      file: "product-details.png",
    },
    {
      name: "Shopping Cart",
      file: "shopping-cart.png",
    },
    {
      name: "Checkout",
      file: "checkout.png",
    },
    {
      name: "Order History",
      file: "order-history.png",
    },
    {
      name: "Admin Dashboard",
      file: "admin-dashboard.png",
    },
    {
      name: "Admin Products",
      file: "admin-products.png",
    },
    {
      name: "Admin Categories",
      file: "admin-categories.png",
    },
    {
      name: "Admin Orders",
      file: "admin-orders.png",
    },
    {
      name: "Admin Banners",
      file: "admin-banners.png",
    },
  ],

  "bud-auto": [
    {
      name: "Homepage",
      file: "homepage.png",
    },
    {
      name: "About Section",
      file: "about.png",
    },
    {
      name: "FAQ Section",
      file: "faq.png",
    },
    {
      name: "Google Reviews",
      file: "googlereview.png",
    },
    {
      name: "Google Search",
      file: "googlesearch.png",
    },
    {
      name: "Location Map",
      file: "map.png",
    },
    {
      name: "Website Footer",
      file: "footer.png",
    },
  ],
};

export default function ProjectDetail() {
  const { id } = useParams();

  const index = projects.findIndex((project) => project.id === id);
  const project = projects[index];

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    document.title = project
      ? `${project.title} | Binod Regmi`
      : "Project Not Found | Binod Regmi";

    return () => {
      document.title = "Binod Regmi | Junior Software Engineer";
    };
  }, [id, project]);

  if (!project) {
    return (
      <section className="min-h-[70vh] bg-[var(--bg)] px-6 py-24 text-center">
        <h1 className="text-4xl font-bold text-[var(--ink)]">
          Project Not Found
        </h1>

        <p className="mt-4 text-[var(--muted)]">
          Sorry, the project you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          state={{ scrollTo: "projects" }}
          className="mt-8 inline-flex rounded-lg bg-[var(--accent)] px-6 py-3 font-semibold text-white transition hover:-translate-y-1"
        >
          Back to Projects
        </Link>
      </section>
    );
  }

  const screenshots = projectScreenshots[project.id] || [];

  const prev = projects[index - 1];
  const next = projects[index + 1];

  const imageFolder = project.id === "bud-auto" ? "budauto" : project.id;

const imageBase = `${import.meta.env.BASE_URL}images/${imageFolder}/`;

  return (
    <article className="min-h-screen bg-[var(--bg)] pb-20">

      {/* =====================================
          PROJECT HEADER
      ====================================== */}

      <section className="border-b border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto w-[92%] max-w-[1100px] py-12 sm:py-16">

          {/* Breadcrumb */}

          <Link
            to="/"
            state={{ scrollTo: "projects" }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--accent)]"
          >
            <span aria-hidden="true">←</span>
            All Projects
          </Link>

          {/* Project Information */}

          <div className="mt-10 max-w-[850px]">

            <span className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              {project.role}
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
              {project.title}
              <span className="text-[var(--accent)]">.</span>
            </h1>

            <h2 className="mt-4 text-xl font-semibold text-[var(--muted)] sm:text-2xl">
              {project.subtitle}
            </h2>

            <p className="mt-6 max-w-[750px] text-base leading-8 text-[var(--muted)] sm:text-lg">
              {project.summary}
            </p>

            {/* Project Buttons */}

            <div className="mt-8 flex flex-wrap gap-4">

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  Live Demo
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-6 py-3 text-sm font-bold text-[var(--ink)] transition hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  GitHub Repository
                  <span aria-hidden="true">↗</span>
                </a>
              )}

            </div>
          </div>

          {/* Project Metadata */}

          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-8 sm:grid-cols-3">

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                Project
              </p>

              <p className="mt-2 font-semibold text-[var(--ink)]">
                {project.title}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                Development Role
              </p>

              <p className="mt-2 font-semibold text-[var(--ink)]">
                {project.role}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                Year
              </p>

              <p className="mt-2 font-semibold text-[var(--ink)]">
                {project.year}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================
          PROJECT OVERVIEW
      ====================================== */}

      <section className="mx-auto grid w-[92%] max-w-[1100px] gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr]">

        {/* Description */}

        <div>
          <p className="text-sm font-bold uppercase tracking-[3px] text-[var(--accent)]">
            Overview
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[var(--ink)]">
            About This Project
          </h2>

          <p className="mt-6 text-base leading-8 text-[var(--muted)]">
            {project.description}
          </p>

          <p className="mt-5 text-base leading-8 text-[var(--muted)]">
            {project.summary}
          </p>
        </div>

        {/* Technology Stack */}

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7">

          <h3 className="text-xl font-bold text-[var(--ink)]">
            Technologies Used
          </h3>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-2 text-sm font-semibold text-[var(--ink)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          KEY FEATURES
      ====================================== */}

      <section className="bg-[var(--surface)] py-16">
        <div className="mx-auto w-[92%] max-w-[1100px]">

          <p className="text-sm font-bold uppercase tracking-[3px] text-[var(--accent)]">
            Functionality
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[var(--ink)]">
            Key Features
          </h2>

          <p className="mt-4 max-w-[650px] leading-7 text-[var(--muted)]">
            Some of the main features and functionality developed as part of
            this project.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {project.features.map((feature, featureIndex) => (
              <div
                key={feature}
                className="flex items-start gap-4 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-500/10 text-sm font-bold text-[var(--accent)]">
                  {String(featureIndex + 1).padStart(2, "0")}
                </span>

                <p className="text-sm font-medium leading-6 text-[var(--ink)]">
                  {feature}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          PROJECT SCREENSHOTS
      ====================================== */}

      {screenshots.length > 0 && (
        <section className="mx-auto w-[92%] max-w-[1100px] py-16">

          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[var(--accent)]">
              Visual Showcase
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[var(--ink)]">
              Project Screenshots
            </h2>

            <p className="mt-4 max-w-[650px] leading-7 text-[var(--muted)]">
              Explore the different pages and functionality of this
              application.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">

            {screenshots.map((screenshot, screenshotIndex) => (
              <div
                key={screenshot.file}
                className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Screenshot */}

                <div className="overflow-hidden bg-[var(--surface-soft)]">
                  <img
                    src={`${imageBase}${screenshot.file}`}
                    alt={`${project.title} - ${screenshot.name}`}
                    loading={screenshotIndex === 0 ? "eager" : "lazy"}
                    className="block h-auto w-full object-contain transition duration-500 hover:scale-[1.02]"
                  />
                </div>

                {/* Screenshot Caption */}

                <div className="border-t border-[var(--line)] px-5 py-4">
                  <h3 className="font-semibold text-[var(--ink)]">
                    {screenshot.name}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {project.title} — Interface Preview
                  </p>
                </div>

              </div>
            ))}

          </div>
        </section>
      )}

      {/* =====================================
          PROJECT NAVIGATION
      ====================================== */}

      <section className="mx-auto w-[92%] max-w-[1100px] border-t border-[var(--line)] pt-10">

        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <Link
            to="/"
            state={{ scrollTo: "projects" }}
            className="font-semibold text-[var(--accent)] transition hover:opacity-70"
          >
            ← Back to All Projects
          </Link>

          <div className="flex flex-wrap gap-6">

            {prev && (
              <Link
                to={`/project/${prev.id}`}
                className="font-semibold text-[var(--muted)] transition hover:text-[var(--accent)]"
              >
                ← Previous Project
              </Link>
            )}

            {next && (
              <Link
                to={`/project/${next.id}`}
                className="font-semibold text-[var(--muted)] transition hover:text-[var(--accent)]"
              >
                Next Project →
              </Link>
            )}

          </div>
        </div>
      </section>

    </article>
  );
}