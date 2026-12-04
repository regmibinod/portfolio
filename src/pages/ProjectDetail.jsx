import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (project) document.title = `${project.title} | Your Name`;
    return () => { document.title = "Your Name | Front-End Developer"; };
  }, [id]);

  if (!project) {
    return (
      <div className="container page">
        <h1>Project not found</h1>
        <p>This project does not exist. <Link to="/">Back to all projects</Link></p>
      </div>
    );
  }
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article className="container page">
      <Link to="/" state={{ scrollTo: "projects" }}>All projects</Link>
      <h1>{project.title}</h1>
      <p className="lead">{project.summary}</p>
      <dl className="meta">
        <div><dt>Role</dt><dd>{project.role}</dd></div>
        <div><dt>Year</dt><dd>{project.year}</dd></div>
        <div><dt>Stack</dt><dd>{project.tags.join(", ")}</dd></div>
      </dl>
      {project.image && <img className="hero-img" src={project.image} alt={`${project.title} screenshot`} loading="lazy" />}
      <h2>Features</h2>
      <ul>{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <div className="actions">
        <a className="btn" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo</a>
        <a className="btn ghost" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <nav className="pager" aria-label="Other projects">
        {prev ? <Link to={`/project/${prev.id}`}>Previous: {prev.title}</Link> : <span />}
        {next ? <Link to={`/project/${next.id}`}>Next: {next.title}</Link> : <span />}
      </nav>
    </article>
  );
}
