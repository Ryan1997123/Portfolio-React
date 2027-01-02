import pages from "./data/site/pages.json";
import contact from "./data/site/contact.json";

const projectFiles = import.meta.glob("./data/site/projects/*.json", {
  eager: true,
  import: "default",
});
const projects = Object.values(projectFiles);

export const SITE_URL = "https://www.ryandesigns.io";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/ryan-monaghan-social-preview.png`;

const staticPages = {
  "/": {
    title: "Ryan Monaghan, product designer in New York",
    description: pages.home.intro,
  },
  "/about": {
    title: "About | Ryan Monaghan",
    description: pages.about.paragraphs.join(" "),
  },
  "/work": {
    title: "Work | Ryan Monaghan",
    description: pages.work.intro,
  },
  "/photography": {
    title: "Photography | Ryan Monaghan",
    description: "Photos I have taken along the way, from places I have visited to details I did not want to forget.",
  },
  "/resume": {
    title: "Resume | Ryan Monaghan",
    description: pages.resume.intro,
  },
  "/contact": {
    title: "Contact | Ryan Monaghan",
    description: contact.intro,
  },
};

export const SEO_ROUTES = [
  "/",
  "/work",
  "/about",
  "/resume",
  "/contact",
  "/photography",
  ...projects.map((project) => `/work/${project.slug}`),
];

function normalizePathname(value) {
  const pathname = (value || "/").split(/[?#]/)[0];
  if (pathname === "/") return pathname;
  return pathname.replace(/\/+$/, "") || "/";
}

export function getPageMetadata(value) {
  const pathname = normalizePathname(value);
  const projectSlug = pathname.startsWith("/work/")
    ? pathname.slice("/work/".length)
    : null;
  const project = projectSlug ? projects.find((item) => item.slug === projectSlug) : null;
  const staticPage = staticPages[pathname];
  const isIndexable = Boolean(staticPage || project);
  const projectDescription = project?.intro || project?.sections
    .flatMap((section) => section.blocks)
    .find((block) => block.type === "text")?.paragraphs?.[0] || "";

  const page = project
    ? {
        title: `${project.kicker} | Ryan Monaghan`,
        description: projectDescription,
      }
    : staticPage || {
        title: "Page not found | Ryan Monaghan",
        description: "",
      };

  return {
    ...page,
    pathname,
    canonical: `${SITE_URL}${pathname === "/" ? "/" : pathname}`,
    image: SOCIAL_IMAGE_URL,
    imageAlt: "Ryan Monaghan. I design products, and I can build them too.",
    ogType: project ? "article" : "website",
    project,
    robots: isIndexable
      ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      : "noindex, nofollow",
  };
}

export function getStructuredData(metadata) {
  const websiteId = `${SITE_URL}/#website`;
  const personId = `${SITE_URL}/#person`;
  const webpageId = `${metadata.canonical}#webpage`;
  const graph = [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${SITE_URL}/`,
      name: "Ryan Monaghan Portfolio",
      description: pages.home.intro,
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Ryan Monaghan",
      url: `${SITE_URL}/`,
      image: SOCIAL_IMAGE_URL,
      jobTitle: pages.resume.experience[0].role,
      address: {
        "@type": "PostalAddress",
        addressLocality: "New York",
        addressRegion: "NY",
        addressCountry: "US",
      },
      knowsAbout: [
        "Product Design",
        "UX Research",
        "UI Design",
        "Design Systems",
        "React",
        "Front-End Development",
      ],
    },
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: metadata.canonical,
      name: metadata.title,
      description: metadata.description,
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      inLanguage: "en-US",
    },
  ];

  if (metadata.project) {
    graph.push({
      "@type": "CreativeWork",
      name: metadata.project.title,
      description: metadata.description,
      url: metadata.canonical,
      mainEntityOfPage: { "@id": webpageId },
      author: { "@id": personId },
      image: SOCIAL_IMAGE_URL,
      keywords: metadata.project.kicker,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}