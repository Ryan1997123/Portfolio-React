import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import contact from "../data/site/contact.json";
import { SiteShell } from "../components/site-shell";
import { motion, useReducedMotion } from "motion/react";
import { CountUp, EASE, ImageReveal, Reveal, RiseTitle } from "../components/motion";
import { CompareSlider } from "../components/compare-slider";
import { ProjectZoom } from "../components/project-zoom";
import { SequenceImage } from "../components/sequence-image";
import { getPhoneImage } from "../data/phone-images";
import { ReadingProgress } from "../components/reading-progress";
import "./project-case-study-page.css";

const projectFiles = import.meta.glob("../data/site/projects/*.json", {
  eager: true,
  import: "default",
});
const projectsBySlug = new Map(
  Object.values(projectFiles).map((project) => [project.slug, project]),
);

const imagePath = (src) => `/${src.replace(/^\/+/, "")}`;

function ProjectImage({ image, className = "", priority = false }) {
  const phone = getPhoneImage(image.src);
  const picture = (
    <img
      className={className}
      src={imagePath(image.src)}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
  if (!phone) return picture;
  return (
    <picture>
      <source media="(max-width: 639px)" srcSet={imagePath(phone.src)} width={phone.width} height={phone.height} />
      {picture}
    </picture>
  );
}

function ProjectStats({ items }) {
  return (
    <dl className="project-stats">
      {items.map(({ value, label }, index) => (
        <div key={`${value}-${label}`}>
          <dt><CountUp value={value} order={index} /></dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProjectIndexLinks({ items, activeId, lineId }) {
  const reduced = useReducedMotion();
  return (
    <nav aria-label="Project sections">
      {items.map(({ id, index }) => (
        <a
          className={id === activeId ? "is-active" : ""}
          href={`#${id}`}
          key={id}
          aria-current={id === activeId ? "location" : undefined}
        >
          {index}
          {id === activeId && (
            <motion.span
              className="project-index-line"
              layoutId={reduced ? undefined : lineId}
              transition={{ duration: 0.3, ease: EASE }}
            />
          )}
        </a>
      ))}
    </nav>
  );
}

function ProjectIndex({ sections }) {
  const items = sections.filter((section) => section.index);
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    if (!items.length) return undefined;
    const targets = items
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    // The last section can be too short to reach the highlight area.
    const markLastSection = () => {
      const last = targets.at(-1);
      if (!last || last.getBoundingClientRect().bottom > window.innerHeight) return false;
      setActiveId(last.id);
      return true;
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (markLastSection()) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );
    targets.forEach((target) => observer.observe(target));
    window.addEventListener("scroll", markLastSection, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", markLastSection);
    };
  }, [sections]);

  if (!items.length) return null;

  return (
    <>
      <aside className="project-side-index">
        <ProjectIndexLinks items={items} activeId={activeId} lineId="side-index-line" />
      </aside>
      <details className="project-mobile-index">
        <summary>On this page</summary>
        <ProjectIndexLinks items={items} activeId={activeId} lineId="menu-index-line" />
      </details>
    </>
  );
}

function ProjectText({ paragraphs }) {
  return (
    <div className="project-text">
      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </div>
  );
}

function ProjectImages({ block }) {
  return (
    <div className="project-image-grid" style={{ "--image-columns": block.columns || 1 }}>
      {block.items.map((item) => (
        <figure key={item.src}>
          {item.sequence ? (
            <>
              <div className="project-wide-only">
                <SequenceImage image={item} sequence={item.sequence} />
              </div>
              <div className="project-phone-only">
                <ImageReveal><ProjectImage image={item} /></ImageReveal>
              </div>
            </>
          ) : (
            <ImageReveal><ProjectImage image={item} /></ImageReveal>
          )}
          {item.caption && (
            <figcaption>
              {item.caption.title && <strong>{item.caption.title}</strong>}
              {item.caption.text && <span>{item.caption.text}</span>}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

function ProjectSteps({ items }) {
  return (
    <div className="project-steps">
      {items.map(({ title, text }) => (
        <article key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

function ProjectDecisions({ items }) {
  return (
    <div className="project-decisions">
      {items.map((item) => (
        <article className="project-decision" key={item.title}>
          <div className="project-decision-copy">
            <h3>{item.title}</h3>
            <p><strong>Why</strong>{item.why}</p>
            <p><strong>What I gave up</strong>{item.gaveUp}</p>
          </div>
          <ImageReveal><ProjectImage image={item.image} /></ImageReveal>
        </article>
      ))}
    </div>
  );
}

function ProjectButton({ block }) {
  const isExternal = /^https?:\/\//i.test(block.href);
  if (!isExternal && block.href.startsWith("/")) {
    return <Link className="button-primary" to={block.href}>{block.label}</Link>;
  }
  return (
    <a
      className="button-primary"
      href={block.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
    >
      {block.label}
    </a>
  );
}

function ProjectCallout({ block }) {
  return (
    <aside className="project-callout">
      <h3>{block.title}</h3>
      <p>{block.text}</p>
      <a className="button-primary" href={`mailto:${contact.email}`}>{block.button}</a>
    </aside>
  );
}

function ProjectBlock({ block }) {
  switch (block.type) {
    case "text":
      return <ProjectText paragraphs={block.paragraphs} />;
    case "images":
      return <ProjectImages block={block} />;
    case "compare":
      return <CompareSlider before={block.before} after={block.after} />;
    case "steps":
      return <ProjectSteps items={block.items} />;
    case "stats":
      return <ProjectStats items={block.items} />;
    case "decisions":
      return <ProjectDecisions items={block.items} />;
    case "button":
      return <ProjectButton block={block} />;
    case "callout":
      return <ProjectCallout block={block} />;
    default:
      return null;
  }
}

function ProjectSection({ section }) {
  return (
    <section className="project-section" id={section.id}>
      <h2>{section.heading}</h2>
      <div className="project-section-blocks">
        {section.blocks.map((block, index) => (
          <Reveal key={`${section.id}-${block.type}-${index}`}>
            <ProjectBlock block={block} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ProjectCaseStudyPage() {
  const { slug } = useParams();
  const project = projectsBySlug.get(slug);

  if (!project) {
    return (
      <SiteShell>
        <div className="project-not-found site-container">
          <h1>Page not found</h1>
          <Link className="text-link" to="/work">Work</Link>
        </div>
      </SiteShell>
    );
  }

  const indexedSections = project.sections.filter((section) => section.index);

  return (
    <SiteShell>
      <ReadingProgress key={project.slug} slug={project.slug} />
      <article className="project-page site-container">
        <header className="project-header">
          <p className="project-kicker">{project.kicker}</p>
          <RiseTitle lines={project.title} />
          {project.intro && <p className="project-intro">{project.intro}</p>}
          <dl className="project-meta">
            {project.meta.slice(0, 4).map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </header>

        <ProjectZoom
          key={project.slug}
          image={
            <ImageReveal className="project-hero-reveal"><ProjectImage image={project.hero} className="project-hero" priority /></ImageReveal>
          }
        >
        {project.stats?.length > 0 && <ProjectStats items={project.stats} />}

        <div className="project-body-layout">
          <ProjectIndex sections={indexedSections} />
          <div className="project-sections">
            {project.sections.map((section) => (
              <ProjectSection section={section} key={section.id} />
            ))}
          </div>
        </div>

        {project.next && (
          <nav className="project-next" aria-label="Next case study">
            <p>Next case study</p>
            <Link to={`/work/${project.next.slug}`}>
              <strong>{project.next.title}</strong>
              <span>{project.next.name}</span>
            </Link>
          </nav>
        )}
        </ProjectZoom>
      </article>
    </SiteShell>
  );
}