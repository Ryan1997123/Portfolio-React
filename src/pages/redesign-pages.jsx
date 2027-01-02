import { Link } from "react-router-dom";
import contact from "../data/site/contact.json";
import pages from "../data/site/pages.json";
import { SiteShell } from "../components/site-shell";
import { CountUp, ImageReveal, Reveal, RiseTitle } from "../components/motion";
import { ProjectLink } from "../components/project-link";
import { DriftFigure, ProjectStack } from "../components/project-stack";
import { Portrait } from "../components/portrait";
import { HomeShapes } from "../components/home-shapes";
import "./redesign-pages.css";

// These match the backgrounds of the project images.
const cardColors = {
  icotyde: "#dccff6",
  "aar-construction": "#ffcc00",
  "tremfya-unmet-need": "#fadcd8",
};

const photoDrift = [14, 44, -14];

const imagePath = (src) => `/${src.replace(/^\/+/, "")}`;

function ContentImage({ image, className = "" }) {
  return (
    <img
      className={className}
      src={imagePath(image.src)}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading="lazy"
      decoding="async"
    />
  );
}

function StatList({ items, className = "" }) {
  return (
    <dl className={`stat-list ${className}`}>
      {items.map(({ value, label }, index) => (
        <div className="stat-item" key={`${value}-${label}`}>
          <dt><CountUp value={value} order={index} /></dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  );
}

function PageSectionHeading({ children, className = "" }) {
  return <h2 className={`section-heading ${className}`}>{children}</h2>;
}

function ProjectCard({ project, className = "" }) {
  return (
    <ProjectLink className={`project-card ${className}`} slug={project.slug}>
      <ImageReveal><ContentImage image={project.image} /></ImageReveal>
      <h3>{project.name}</h3>
      <p>{project.text}</p>
      {project.note && <p className="project-note">{project.note}</p>}
    </ProjectLink>
  );
}

function EditorialSection({ heading, children, className = "" }) {
  return (
    <section className={`editorial-section ${className}`}>
      <PageSectionHeading>{heading}</PageSectionHeading>
      <Reveal className="editorial-content">{children}</Reveal>
    </section>
  );
}

function ExperienceRows({ items }) {
  return (
    <div className="experience-list">
      {items.map(({ company, role, years }) => (
        <div className="experience-row" key={company}>
          <strong>{company}</strong>
          <span>{role}</span>
          <span>{years}</span>
        </div>
      ))}
    </div>
  );
}

export function HomePage() {
  const home = pages.home;

  return (
    <SiteShell>
      <div className="page-container home-page">
        <header className="home-intro home-hero">
          <div>
            <RiseTitle lines={home.title} className="home-title" />
            <p className="page-intro-copy">{home.intro}</p>
          </div>
          <HomeShapes />
        </header>

        <StatList items={home.stats} className="home-stats" />

        <ProjectStack className="home-featured-list" aria-label="Featured projects">
          {home.featured.map((project) => (
            <ProjectLink
              className="home-featured-project"
              data-home-featured={project.slug}
              key={project.slug}
              slug={project.slug}
              style={{ "--card-color": cardColors[project.slug] }}
            >
              <ImageReveal><ContentImage image={project.image} className="home-featured-image" /></ImageReveal>
              <div className="home-featured-copy">
                <h2>{project.headline}</h2>
                <p>{project.body}</p>
                <div className="home-featured-caption">
                  <strong>{project.name}</strong>
                  <span>{project.note}</span>
                  <span className="text-link">{project.linkLabel}</span>
                </div>
              </div>
            </ProjectLink>
          ))}
        </ProjectStack>

        <section className="home-more-projects">
          <PageSectionHeading>{home.more.heading}</PageSectionHeading>
          <div className="project-card-grid project-card-grid-three">
            {home.more.items.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
        </section>

        <EditorialSection heading={home.freelance.heading} className="home-freelance">
          <div className="editorial-paragraphs">
            {home.freelance.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="editorial-links">
            {home.freelance.links.map(({ label, to }) => (
              <Link className="text-link" to={to} key={to}>{label}</Link>
            ))}
          </div>
        </EditorialSection>

        <EditorialSection heading={pages.about.lead.heading} className="home-lead">
          <div className="lead-card-grid">
            {pages.howILead.map((item, index) => (
              <article
                className="lead-card"
                key={item.title}
                style={{ backgroundColor: pages.about.lead.colors[index] }}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </EditorialSection>

        <EditorialSection heading="Experience" className="home-experience">
          <ExperienceRows items={pages.experience} />
        </EditorialSection>
      </div>
    </SiteShell>
  );
}

export function WorkPage() {
  const work = pages.work;

  return (
    <SiteShell>
      <div className="page-container work-page">
        <header className="page-heading-block">
          <RiseTitle lines={work.title} className="page-title" />
          <p className="page-intro-copy">{work.intro}</p>
        </header>

        <section className="work-featured" aria-label={work.featured.name}>
          <ProjectLink className="work-featured-main" slug={work.featured.slug}>
            <ImageReveal>
              {/* Phones get the taller picture from Home, so nothing is cut off. */}
              <picture>
                <source media="(max-width: 639px)" srcSet="/images/home/icotyde.webp" />
                <ContentImage image={work.featured.image} className="work-featured-image" />
              </picture>
            </ImageReveal>
            <div className="work-featured-caption">
              <h2>{work.featured.name}</h2>
              <p>{work.featured.text}</p>
              <p className="project-note">{work.featured.note}</p>
            </div>
          </ProjectLink>
          <div className="work-featured-aside">
            <StatList items={work.featured.stats} />
            <a className="button-primary" href={work.featured.button.href} target="_blank" rel="noreferrer">
              {work.featured.button.label}
            </a>
          </div>
        </section>

        <section className="work-case-studies" aria-label="Case studies">
          <div className="project-card-grid project-card-grid-two">
            {work.caseStudies.map((project) => (
              <ProjectCard project={project} key={project.slug} className="work-project-card" />
            ))}
          </div>
        </section>

        <section className="work-smaller-projects">
          <PageSectionHeading>{work.smaller.heading}</PageSectionHeading>
          <div className="project-card-grid project-card-grid-three">
            {work.smaller.items.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}

export function AboutPage() {
  const about = pages.about;

  return (
    <SiteShell>
      <div className="page-container about-page">
        <header className="page-heading-block about-heading">
          <RiseTitle lines={about.title} className="project-title" />
        </header>

        <section className="about-intro-grid">
          <Portrait alt={about.portrait.alt} className="about-portrait" />
          <div className="about-intro-copy">
            {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <EditorialSection heading={about.lead.heading} className="about-lead">
          <div className="lead-card-grid">
            {pages.howILead.map((item, index) => (
              <article
                className="lead-card"
                key={item.title}
                style={{ backgroundColor: about.lead.colors[index] }}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </EditorialSection>

        <div className="about-text-sections">
          {about.sections.map((section) => (
            <EditorialSection heading={section.heading} key={section.heading}>
              <div className="editorial-paragraphs">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </EditorialSection>
          ))}
        </div>

        <div className="about-photo-grid">
          {about.photos.map((photo, index) => (
            <DriftFigure key={photo.src} distance={photoDrift[index % photoDrift.length]}>
              <ContentImage image={photo} />
              <figcaption>{photo.caption}</figcaption>
            </DriftFigure>
          ))}
        </div>

        <EditorialSection heading="Experience" className="about-experience">
          <ExperienceRows items={pages.experience} />
        </EditorialSection>
      </div>
    </SiteShell>
  );
}

function ResumeLink({ item }) {
  if (item.to) return <Link className="text-link" to={item.to}>{item.label}</Link>;
  return <a className="text-link" href={item.href} target="_blank" rel="noreferrer">{item.label}</a>;
}

export function ResumePage() {
  const resume = pages.resume;

  return (
    <SiteShell>
      <div className="page-container resume-page">
        <header className="resume-heading">
          <div className="page-heading-block">
            <RiseTitle lines={resume.title} className="page-title" />
            <p className="page-intro-copy">{resume.intro}</p>
            <div className="resume-contact-links">
              <span>{contact.location}</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={contact.linkedin.href} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={contact.github.href} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
          <a className="button-primary" href="/Ryan-Monaghan-Resume.pdf" download>
            Download PDF
          </a>
        </header>

        <EditorialSection heading="Experience" className="resume-experience">
          <div className="resume-experience-list">
            {resume.experience.map((job) => (
              <article className="resume-job" key={job.company}>
                <div className="resume-job-heading">
                  <h3>{job.company}</h3>
                  <span>{job.years}</span>
                </div>
                <p className="resume-role">{job.role}</p>
                <p>{job.summary}</p>
                <ul>
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                {job.links.length > 0 && (
                  <div className="editorial-links">
                    {job.links.map((item) => <ResumeLink key={item.label} item={item} />)}
                  </div>
                )}
              </article>
            ))}
          </div>
        </EditorialSection>

        <EditorialSection heading="Skills" className="resume-skills">
          <div className="skills-grid">
            {resume.skills.map((group) => (
              <section key={group.title}>
                <h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            ))}
          </div>
        </EditorialSection>

        <EditorialSection heading="Speaking" className="resume-speaking">
          <div>
            <h3>{resume.speaking.title}</h3>
            <p>{resume.speaking.text}</p>
          </div>
        </EditorialSection>

        <EditorialSection heading="Education" className="resume-education">
          <div>
            <h3>{resume.education.title}</h3>
            <p>{resume.education.text}</p>
          </div>
        </EditorialSection>

        <EditorialSection heading="Languages" className="resume-languages">
          <p>{resume.languages}</p>
        </EditorialSection>
      </div>
    </SiteShell>
  );
}

export function ContactPage() {
  const page = contact;

  return (
    <SiteShell showFooter={false}>
      <div className="page-container contact-page">
        <section className="contact-intro">
          <div>
            <RiseTitle lines={page.title} className="page-title" />
            <p className="page-intro-copy">{page.intro}</p>
            <a className="contact-email" href={`mailto:${page.email}`}>{page.email}</a>
          </div>
          <Portrait alt={page.portrait.alt} className="contact-portrait" />
        </section>

        <section className="contact-cards" aria-label="Ways to connect">
          {page.cards.map((card) => (
            <article className="contact-card" key={card.title} style={{ backgroundColor: card.color }}>
              <h2>{card.title}</h2>
              <p>{card.text}</p>
              {card.to ? (
                <Link className="button-primary" to={card.to}>{card.button}</Link>
              ) : (
                <a className="button-primary" href={`mailto:${page.email}?subject=${encodeURIComponent(card.mailtoSubject)}`}>
                  {card.button}
                </a>
              )}
            </article>
          ))}
        </section>

        <dl className="contact-details">
          <div><dt>Phone</dt><dd><a href={page.phone.href}>{page.phone.label}</a></dd></div>
          <div><dt>Based in</dt><dd>{page.location}</dd></div>
          <div><dt>LinkedIn</dt><dd><a href={page.linkedin.href} target="_blank" rel="noreferrer">{page.linkedin.label}</a></dd></div>
          <div><dt>GitHub</dt><dd><a href={page.github.href} target="_blank" rel="noreferrer">{page.github.label}</a></dd></div>
          <div><dt>Instagram</dt><dd><a href={page.instagram.href} target="_blank" rel="noreferrer">{page.instagram.label}</a></dd></div>
        </dl>
      </div>
    </SiteShell>
  );
}

export function NotFoundPage() {
  return (
    <SiteShell>
      <div className="page-container not-found-page">
        <h1>Page not found</h1>
        <Link className="text-link" to="/work">Work</Link>
      </div>
    </SiteShell>
  );
}