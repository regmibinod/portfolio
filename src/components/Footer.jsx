import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Smoothly return to the top of the page.
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="site-footer">
      <div className="container">

        {/* Main Footer Content */}
        <div className="footer-main">

          {/* Brand and Description */}
          <div className="footer-brand">
            <Link
              to="/"
              className="footer-logo"
              onClick={handleBackToTop}
              aria-label="Binod Regmi - Home"
            >
              BINOD<span>.</span>
            </Link>

            <p>
              Building modern web experiences through
              creativity, technology and continuous learning.
            </p>
          </div>

          {/* Social Links */}
          <div className="footer-social">
            <h3>Connect With Me</h3>

            <div className="footer-social-links">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
              >
                GitHub ↗
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
              >
                LinkedIn ↗
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Send me an email"
              >
                Email ↗
              </a>
            </div>
          </div>

          {/* Back to Top */}
          <button
            type="button"
            className="back-to-top"
            onClick={handleBackToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            ↑
          </button>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            © {currentYear} {profile.name}. All rights reserved.
          </p>

          <p>
            Designed & Developed by {profile.name}.
          </p>
        </div>

      </div>
    </footer>
  );
}