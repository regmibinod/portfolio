import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import SkillBadge from "../components/SkillBadge";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import useReveal from "../hooks/useReveal";
import useTyped from "../hooks/useTyped";
import useGoTo from "../hooks/useGoTo";
import { profile, skills, experience } from "../data/profile";

export default function Home() {
  const { state } = useLocation();
  const goTo = useGoTo();
  const typed = useTyped(profile.roles);
  const aboutRef = useReveal();
  const expRef = useReveal();
  const skillsRef = useReveal();

  // Coming back from a project page: scroll to the section that was clicked
  useEffect(() => {
    if (state?.scrollTo) setTimeout(() => document.getElementById(state.scrollTo)?.scrollIntoView(), 50);
  }, [state]);

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="hero-role" aria-label={profile.roles.join(", ")}>
            <span aria-hidden="true">{typed}</span><span className="caret" aria-hidden="true" />
          </p>
          <h1>{profile.name}</h1>
          <p className="hero-tag">{profile.tagline}</p>
          <div className="actions">
            <button className="btn" onClick={() => goTo("projects")}>View projects</button>
            <button className="btn ghost" onClick={() => goTo("contact")}>Contact me</button>
          </div>
        </div>
      </section>

      <section id="about" className="section reveal" ref={aboutRef}>
        <div className="container about">
          <div className="photo" role="img" aria-label="Photo placeholder">Your photo</div>
          <div>
            <SectionTitle>About</SectionTitle>
            {profile.bio.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section id="experience" className="section reveal" ref={expRef}>
        <div className="container">
          <SectionTitle>Experience</SectionTitle>
          <ol className="timeline">
            {experience.map((x) => (
              <li key={x.title}>
                <span className="period">{x.period}</span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="skills" className="section reveal" ref={skillsRef}>
        <div className="container">
          <SectionTitle>Skills</SectionTitle>
          <div className="skill-groups">
            {Object.entries(skills).map(([group, items]) => (
              <div className="card" key={group}>
                <h3>{group}</h3>
                <ul className="badges">{items.map((s) => <SkillBadge key={s} label={s} />)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Projects />
      <Contact />
    </>
  );
}
