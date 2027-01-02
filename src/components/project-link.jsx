import { Link, useNavigate } from "react-router-dom";

const heroPath = (slug) => `/images/projects/${slug}/hero.webp`;

const wait = (time) => new Promise((resolve) => setTimeout(resolve, time));

// Waits for the project page to render, and gives its main image a moment to load.
async function projectPageReady() {
  for (let tries = 0; tries < 60; tries += 1) {
    const hero = document.querySelector(".project-hero");
    if (hero) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      await Promise.race([hero.decode().catch(() => {}), wait(400)]);
      return;
    }
    await wait(10);
  }
}

/** A project card link. Its image grows into the main image on the project page. */
export function ProjectLink({ slug, children, className = "", ...props }) {
  const navigate = useNavigate();

  const preload = () => {
    new Image().src = heroPath(slug);
  };

  const open = (event) => {
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    const image = event.currentTarget.querySelector("img");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Without support, or with reduced motion, the link works like any other link.
    if (event.defaultPrevented || newTab || reduced || !image || !document.startViewTransition) return;

    event.preventDefault();
    image.style.viewTransitionName = "project-image";
    const transition = document.startViewTransition(() => {
      navigate(`/work/${slug}`);
      return projectPageReady();
    });
    transition.ready.catch(() => {});
    transition.finished.catch(() => {}).then(() => {
      image.style.viewTransitionName = "";
    });
  };

  return (
    <Link
      className={`project-link ${className}`}
      to={`/work/${slug}`}
      onClick={open}
      onPointerEnter={preload}
      onFocus={preload}
      {...props}
    >
      {children}
    </Link>
  );
}
