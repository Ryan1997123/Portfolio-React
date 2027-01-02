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

export function SiteShell({ children, showFooter = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const location = useLocation();
  const reduced = useReducedMotion();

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

  return (
    <div className="site-shell">
      <a className="site-skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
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