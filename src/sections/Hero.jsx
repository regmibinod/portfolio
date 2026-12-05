import { profile } from "../data/profile";

export default function Hero() {
  // Smoothly scroll to the Projects section.
  const handleExploreProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-78px)] items-center overflow-hidden bg-[var(--bg)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-[92%] max-w-[1200px] grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

        {/* LEFT SIDE - INTRODUCTION */}

        <div className="max-w-[650px]">

          {/* Availability Badge */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--muted)]">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_0_4px_rgba(34,197,94,0.12)]"></span>

            {profile.availability}
          </div>

          {/* Greeting */}
          <p className="mb-3 text-sm font-bold tracking-[3px] text-[var(--accent)]">
            HELLO, I'M
          </p>

          {/* Name */}
          <h1 className="text-5xl font-extrabold leading-[1.08] tracking-[-2px] text-[var(--ink)] sm:text-6xl lg:text-7xl">
            {profile.firstName}{" "}
            <span className="text-[var(--accent)]">
              {profile.lastName}.
            </span>
          </h1>

          {/* Professional Title */}
          <h2 className="mt-6 text-2xl font-bold leading-snug tracking-tight text-[var(--ink)] sm:text-3xl">
            {profile.title}

            <span className="mt-1 block text-[var(--accent)]">
              {profile.subtitle}
            </span>
          </h2>

          {/* Introduction */}
          <p className="mt-6 max-w-[590px] text-base leading-8 text-[var(--muted)]">
            {profile.bio[0]} {profile.bio[1]}
          </p>

          {/* ACTION BUTTONS */}

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">

            {/* Explore Projects */}
            <button
              type="button"
              onClick={handleExploreProjects}
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20"
            >
              Explore My Work
              <span aria-hidden="true">↗</span>
            </button>

            {/* Download CV */}
            <a
              href={profile.cv}
              download="Binod-Regmi-CV.pdf"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-6 py-3 text-sm font-bold text-[var(--ink)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Download CV
              <span aria-hidden="true">↓</span>
            </a>

          </div>

          {/* SOCIAL LINKS */}

          <div className="mt-9 flex flex-wrap items-center gap-7">

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--accent)]"
            >
              GitHub ↗
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--accent)]"
            >
              LinkedIn ↗
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--accent)]"
            >
              Email ↗
            </a>

          </div>
        </div>

        {/* RIGHT SIDE - PROFILE IMAGE */}

        <div className="relative mx-auto flex w-full max-w-[420px] flex-col items-center">

          {/* IMAGE FRAME */}

          <div className="relative w-[88%] rounded-[25px] bg-[var(--surface-soft)]">

            {/* Decorative Border */}
            <div className="absolute -right-4 -top-4 h-full w-full rounded-[25px] border-2 border-[var(--accent)] opacity-70"></div>

            {/* Full Profile Image */}
            <img
              src={profile.photo}
              alt={`${profile.name}, ${profile.title}`}
              className="relative z-10 block h-auto max-h-[560px] w-full rounded-[25px] object-contain"
            />
          </div>

          {/* LOCATION CARD */}

          <div className="relative z-20 -mt-5 mr-0 flex min-h-[90px] w-[88%] flex-col items-start justify-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 shadow-xl sm:mr-[-25px] sm:w-[82%]">

            <span className="block text-xs leading-4 text-[var(--muted)]">
              Based in
            </span>

            <strong className="block whitespace-normal text-sm leading-5 text-[var(--ink)]">
              {profile.location}
            </strong>

          </div>

          {/* FLOATING INFORMATION CARD */}

          <div className="absolute -bottom-12 left-0 z-30 flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-4 shadow-xl sm:-left-8">

            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-500/10 text-xl text-[var(--accent)]">
              ✦
            </span>

            <div>
              <strong className="block text-sm text-[var(--ink)]">
                Building & Learning
              </strong>

              <p className="text-xs text-[var(--muted)]">
                One project at a time.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}

      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-xs text-[var(--muted)] md:flex">

        <span className="relative h-7 w-4 rounded-full border border-[var(--muted)] before:absolute before:left-1/2 before:top-1.5 before:h-1.5 before:w-0.5 before:-translate-x-1/2 before:animate-bounce before:rounded-full before:bg-[var(--accent)]"></span>

        Scroll to explore
      </div>
    </section>
  );
}