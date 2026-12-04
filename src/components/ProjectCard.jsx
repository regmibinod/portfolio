import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const { id, title, description, image, tags, liveUrl, githubUrl } = project;
  return (
    <article className="card project">
      {image ? (
        <img src={image} alt={`${title} screenshot`} loading="lazy" className="thumb" />
      ) : (
        <div className="thumb placeholder" aria-hidden="true">{title[0]}</div>
      )}
      <div className="project-body">
        <h3><Link to={`/project/${id}`} className="plain">{title}</Link></h3>
        <p>{description}</p>
        <ul className="tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="actions">
          <Link className="btn small" to={`/project/${id}`}>Case study</Link>
          <a className="btn small ghost" href={liveUrl} target="_blank" rel="noreferrer">Live demo</a>
          <a className="btn small ghost" href={githubUrl} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </article>
  );
}
