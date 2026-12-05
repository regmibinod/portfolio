import { profile } from "../data/profile";

export default function Contact() {
  const contactMethods = [
    {
      title: "Email",
      value: profile.email,
      description: "Send me an email to discuss opportunities.",
      href: `mailto:${profile.email}`,
      icon: "✉",
      action: "Send Email",
    },
    {
      title: "LinkedIn",
      value: "Connect professionally",
      description: "Let's connect and grow our professional networks.",
      href: profile.linkedin,
      icon: "in",
      action: "Visit LinkedIn",
    },
    {
      title: "GitHub",
      value: "Explore my projects",
      description: "Take a look at my development projects and code.",
      href: profile.github,
      icon: "⌘",
      action: "Visit GitHub",
    },
  ];

  return (
    <section
      id="contact"
      className="bg-[var(--surface)] py-24 sm:py-28"
    >
      <div className="mx-auto w-[92%] max-w-[1200px]">

        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-bold tracking-[3px] text-[var(--accent)]">
            LET'S CONNECT
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Get In <span className="text-[var(--accent)]">Touch.</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-[var(--accent)]" />

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
            I'm interested in junior software development and
            frontend opportunities. If you have an opportunity,
            project or idea you'd like to discuss, I'd be happy
            to hear from you.
          </p>
        </div>

        {/* Main Contact Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 text-white sm:p-12 lg:p-14">

          {/* Decorative Background */}
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative z-10 max-w-3xl">

            <p className="mb-4 text-sm font-bold tracking-[3px] text-blue-400">
              HAVE AN OPPORTUNITY?
            </p>

            <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Let's build something
              <span className="block text-blue-400">
                meaningful together.
              </span>
            </h3>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
              I'm always happy to connect with developers,
              recruiters and teams working on interesting
              software projects.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-blue-500 px-7 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-500/20"
            >
              Let's Talk

              <span aria-hidden="true">↗</span>
            </a>

          </div>
        </div>

        {/* Contact Methods */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">

          {contactMethods.map((method) => (
            <a
              key={method.title}
              href={method.href}
              target={method.title === "Email" ? undefined : "_blank"}
              rel={
                method.title === "Email"
                  ? undefined
                  : "noopener noreferrer"
              }
              className="group rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-7 transition duration-300 hover:-translate-y-2 hover:border-[var(--accent)] hover:shadow-xl"
            >

              {/* Icon */}
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-blue-500/10 text-xl font-bold text-[var(--accent)]">
                {method.icon}
              </div>

              {/* Details */}
              <h4 className="text-lg font-bold text-[var(--ink)]">
                {method.title}
              </h4>

              <p className="mt-2 text-sm font-semibold text-[var(--accent)]">
                {method.value}
              </p>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {method.description}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)] transition group-hover:gap-3 group-hover:text-[var(--accent)]">
                {method.action}
                <span aria-hidden="true">↗</span>
              </span>

            </a>
          ))}

        </div>

        {/* Location */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-7 text-center sm:flex-row">

          <span className="text-2xl" aria-hidden="true">
            📍
          </span>

          <div>
            <p className="text-sm font-bold text-[var(--ink)]">
              Based in {profile.location}
            </p>

            <p className="mt-1 text-xs text-[var(--muted)]">
              Open to software development opportunities.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}