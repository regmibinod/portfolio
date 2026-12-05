import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import useScrollSpy from "../hooks/useScrollSpy";
import useGoTo from "../hooks/useGoTo";

// All homepage sections displayed in the navigation.
const sections = [
  "about",
  "experience",
  "skills",
  "projects",
  "education",
  "certifications",
  "contact",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { theme, toggle } = useTheme();
  const active = useScrollSpy(sections);
  const goTo = useGoTo();

  // Close the mobile navigation.
  const closeMenu = () => setOpen(false);

  // Navigate to a homepage section.
  const handleNavigation = (section) => {
    goTo(section);
    closeMenu();
  };

  // Return to the homepage top.
  const handleHome = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    closeMenu();
  };

  // Toggle the colour theme and close mobile navigation.
  const handleThemeToggle = () => {
    toggle();
    closeMenu();
  };

  return (
    <header className="site-header">
      <div className="container navbar">

        {/* Brand */}
        <Link
          to="/"
          className="navbar-brand"
          onClick={handleHome}
          aria-label="Binod Regmi - Home"
        >
          BINOD<span>.</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="navbar-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((previous) => !previous)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation */}
        <nav
          id="primary-navigation"
          className={`navbar-links ${open ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {/* Home */}
          <Link
            to="/"
            className="navbar-link"
            onClick={handleHome}
          >
            Home
          </Link>

          {/* Homepage Sections */}
          {sections.map((section) => (
            <button
              type="button"
              key={section}
              className={`navbar-link ${
                active === section ? "is-active" : ""
              }`}
              aria-current={
                active === section ? "location" : undefined
              }
              onClick={() => handleNavigation(section)}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}

          {/* Theme Toggle */}
          <button
            type="button"
            className="navbar-theme"
            onClick={handleThemeToggle}
            aria-label={`Switch to ${
              theme === "dark" ? "light" : "dark"
            } theme`}
            title="Change colour theme"
          >
            <span aria-hidden="true">
              {theme === "dark" ? "☀" : "☾"}
            </span>

            <span>
              {theme === "dark" ? "Light" : "Dark"}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}