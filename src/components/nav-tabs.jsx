import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./nav-tabs.css";

// The color that slides under the mouse on each tab, when the nav is white.
const hoverColors = {
  "/work": "#a0a7ff",
  "/about": "#ffcc00",
  "/resume": "#7de8cd",
  "/contact": "#ff9cb3",
};

/** The main nav links as tabs. One pill marks the current page, and a second one follows the mouse. */
export function NavTabs({ items, colored, onNavigate }) {
  const [hovered, setHovered] = useState(null);
  const reduced = useReducedMotion();
  const slide = reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 };

  return (
    <div className={`nav-tabs${colored ? " is-colored" : ""}`} onPointerLeave={() => setHovered(null)}>
      {items.map(({ href, label }) => (
        <NavLink
          key={href}
          to={href}
          className={({ isActive }) => `site-navigation-link nav-tab${isActive ? " is-active" : ""}`}
          onClick={onNavigate}
          onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(href)}
          onFocus={(event) => event.target.matches(":focus-visible") && setHovered(href)}
          onBlur={() => setHovered(null)}
        >
          {({ isActive }) => (
            <>
              <AnimatePresence>
                {hovered === href && !isActive && (
                  <motion.span
                    className="nav-tab-pill is-hover"
                    layoutId="nav-tab-hover"
                    style={{ borderRadius: 999, "--tab-color": hoverColors[href] }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={slide}
                  />
                )}
              </AnimatePresence>
              {isActive && (
                <motion.span
                  className="nav-tab-pill is-current"
                  layoutId="nav-tab-current"
                  style={{ borderRadius: 999 }}
                  transition={slide}
                />
              )}
              <span className="nav-tab-label">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
}
