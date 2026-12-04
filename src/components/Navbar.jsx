import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import useScrollSpy from "../hooks/useScrollSpy";
import useGoTo from "../hooks/useGoTo";

const sections = ["about", "experience", "skills", "projects", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const active = useScrollSpy(sections);
  const goTo = useGoTo();

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={() => window.scrollTo(0, 0)}>YN</Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav-links" className={open ? "links open" : "links"} aria-label="Main">
          {sections.map((s) => (
            <button
              key={s}
              className={active === s ? "link-btn active" : "link-btn"}
              aria-current={active === s ? "true" : undefined}
              onClick={() => { goTo(s); setOpen(false); }}
            >
              {s[0].toUpperCase() + s.slice(1)}
            </button>
          ))}
          <button className="theme-btn" onClick={toggle}>{theme === "dark" ? "Light mode" : "Dark mode"}</button>
        </nav>
      </div>
    </header>
  );
}
