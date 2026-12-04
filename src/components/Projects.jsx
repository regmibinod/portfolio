import { useMemo, useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import SectionTitle from "./SectionTitle";
import useReveal from "../hooks/useReveal";

export default function Projects() {
  const ref = useReveal();
  const [tag, setTag] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const allTags = ["All", ...new Set(projects.flatMap((p) => p.tags))];

  // Filter by tag and search text, then sort
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => tag === "All" || p.tags.includes(tag))
      .filter((p) => !q || `${p.title} ${p.description} ${p.tags.join(" ")}`.toLowerCase().includes(q))
      .sort((a, b) => (sort === "az" ? a.title.localeCompare(b.title) : b.year - a.year));
  }, [tag, query, sort]);

  return (
    <section id="projects" className="section reveal" ref={ref}>
      <div className="container">
        <SectionTitle>Projects</SectionTitle>
        <div className="toolbar">
          <input type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select aria-label="Sort projects" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="az">Title A to Z</option>
          </select>
        </div>
        <div className="filters" role="group" aria-label="Filter by technology">
          {allTags.map((t) => (
            <button key={t} className={t === tag ? "chip active" : "chip"} aria-pressed={t === tag} onClick={() => setTag(t)}>{t}</button>
          ))}
        </div>
        <div className="grid" aria-live="polite">
          {shown.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
        {shown.length === 0 && <p>No projects match. Clear the search or pick "All".</p>}
      </div>
    </section>
  );
}
