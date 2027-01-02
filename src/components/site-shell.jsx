import { List, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./motion";
import contact from "../data/site/contact.json";
import "./site-shell.css";

const navigation = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

const projectNavColors = {
  icotyde: "#a0a7ff",
  "aar-construction": "#ffcc00",
  "tremfya-unmet-need": "#ff9cb3",
  "infusion-locator": "#0075b0",
  "secure-file-transfer": "#ffd6bf",
  melody: "#a0a7ff",
  "gaming-gear": "#7de8cd",
  flarecast: "#f4a9c8",
  qutenza: "#5b1a6b",
  "care-pathway-touchscreen": "#f8dfda",
};

// These two are dark, so they need white text.
const darkNavColors = ["#0075b0", "#5b1a6b"];

const featuredNavColors = {
  icotyde: "#a0a7ff",
  "aar-construction": "#ffcc00",
  "tremfya-unmet-need": "#ff9cb3",
};

export function SiteShell({ children, showFooter = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [navColor, setNavColor] = useState("#ffffff");
  const menuButtonRef = useRef(null);
  const location = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    let lastY = window.scrollY;

    const updateHeader = () => {
      if (menuOpen) {
        setHeaderHidden(false);
        lastY = window.scrollY;
        return;
      }

      const currentY = window.scrollY;
      const delta = currentY - lastY;
      if (Math.abs(delta) > 8) {
        if (delta > 0 && currentY > 80) setHeaderHidden(true);
        if (delta < 0) setHeaderHidden(false);
        lastY = currentY;
      }
    };

    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, [menuOpen]);

  useEffect(() => {
    if (location.pathname === "/") {
      setNavColor("#ffffff");
      const featured = [...document.querySelectorAll("[data-home-featured]")];
      if (!featured.length) return undefined;

      const updateFeaturedColor = () => {
        const viewportMarker = window.innerHeight * 0.42;
        let active = null;

        // The cards stack, so the last one to pass the marker is the one on top.
        featured.forEach((item) => {
          const rect = item.getBoundingClientRect();
          if (rect.top < viewportMarker && rect.bottom > 90) active = item.dataset.homeFeatured;
        });

        setNavColor(active ? (featuredNavColors[active] || "#ffffff") : "#ffffff");
      };

      updateFeaturedColor();
      window.addEventListener("scroll", updateFeaturedColor, { passive: true });
      window.addEventListener("resize", updateFeaturedColor);
      return () => {
        window.removeEventListener("scroll", updateFeaturedColor);
        window.removeEventListener("resize", updateFeaturedColor);
      };
    }

    const projectMatch = location.pathname.match(/^\/work\/([^/?#]+)/);
    setNavColor(projectMatch ? (projectNavColors[projectMatch[1]] || "#ffffff") : "#ffffff");
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) setHeaderHidden(false);
  }, [menuOpen]);

  return (
    <div
      className="site-shell"
      style={{ "--nav-color": navColor, "--nav-ink": darkNavColors.includes(navColor) ? "#ffffff" : "#0e1216" }}
    >
      <a className="site-skip-link" href="#main-content">
        Skip to content
      </a>
      <header className={`site-header${headerHidden ? " is-hidden" : ""}${menuOpen ? " is-menu-open" : ""}`}>
        <div className="site-container site-header-inner">
          <Link className="site-wordmark" to="/">
            Ryan Monaghan
          </Link>
          <button
            ref={menuButtonRef}
            className="site-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <List size={22} aria-hidden="true" />}
          </button>
          <nav
            id="primary-navigation"
            className={`site-navigation${menuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map(({ href, label }) => (
              <NavLink
                key={href}
                to={href}
                className={({ isActive }) => `site-navigation-link${isActive ? " is-active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.span
                        className="site-navigation-line"
                        layoutId={reduced ? undefined : "site-navigation-line"}
                        transition={{ duration: 0.35, ease: EASE }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main id="main-content" className="site-main" tabIndex={-1}>
        {children}
      </main>
      {showFooter && <SiteFooter />}
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer site-container">
      <h2>{contact.closingLine}</h2>
      <a className="site-footer-email" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      <nav className="site-footer-links" aria-label="Footer links">
        <a href={contact.linkedin.href} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={contact.github.href} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <Link to="/resume">Resume</Link>
        <Link to="/photography">Photography</Link>
      </nav>
    </footer>
  );
}