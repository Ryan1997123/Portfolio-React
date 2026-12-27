# Copilot prompt: AAR Construction case study

**Before you paste:** unzip this kit and copy its `src/assets/aar` folder into your repo at `src/assets/aar` (13 images). Then open Copilot Chat in **Agent** mode and paste everything below the line.

---

Add a new case study, "AAR Construction", to this portfolio site (Vite + React, plain JSX). Case studies are data-driven: `src/pages/case-study-page.jsx` renders every entry in `src/data/projects.js`. Do not create a new page, route or component, and do not add or change any CSS.

The images are already in `src/assets/aar/`. If any are missing, stop and tell me.

Only edit these three files:
1. `src/data/projects.js`
2. `src/data/project-images.js`
3. `src/pages/case-study-page.jsx`

## Step 1: `src/data/projects.js`

Insert this object as the FIRST item in the `projects` array, so it leads the Work page and the Home list, and its next project is ICOTYDE withMe HCP. Use the copy exactly as written. Do not add `protected`; this project is public.

```js
  {
    slug: 'aar-construction',
    title: 'AAR Construction',
    category: 'PRODUCT DESIGN / RESPONSIVE WEBSITE',
    type: 'website',
    year: '2026',
    summary: 'A full website redesign for a New York general contractor, from first meeting to live site.',
    description: 'AAR Construction is a family-owned general contractor serving New York City, Yonkers, and Westchester. I redesigned and built their website, replacing a single dated page with a full site that puts their work first.',
    role: 'UX/UI design, user research, and front-end development',
    thumbnail: { mockup: 'responsive', screens: ['aar-desktop', 'aar-mobile'], url: 'aarconstructioncorp.com' },
    liveUrl: 'https://www.aarconstructioncorp.com/',
    color: 'cyan',
    outcomes: ['One-page site rebuilt as a full website', 'Clear paths for three audiences', '11 projects in one portfolio'],
    overview: [
      'AAR Construction is a family-owned general contractor serving New York City, Yonkers, and Westchester.',
      'I redesigned and built their website, replacing a single dated page with a full site that puts their work first.',
    ],
    problem: [
      'Homeowners want to see finished homes and ask for an estimate. Architects and developers want proof that AAR can build from their drawings.',
      'The old site put everyone on one page, and it wasn’t responsive.',
    ],
    research: [
      'I audited the old site, then created three personas and mapped their journeys: a homeowner couple, a high-end New York City client, and an architect.',
      'That work shaped the user flow and sitemap.',
    ],
    researchImages: [
      { label: 'User flow', image: 'aar-user-flow' },
      { label: 'Sitemap', image: 'aar-sitemap' },
    ],
    processHeading: 'From wireframes to one clear direction.',
    process: [
      'I wireframed the main pages, then designed three visual directions for the client to compare.',
      'After they chose one, their feedback made it simpler: separate bid and estimate forms became a single inquiry form.',
    ],
    processImages: [
      { label: 'Low-fidelity wireframe', image: 'aar-wireframe-home' },
      { label: 'Three visual directions', image: 'aar-visual-directions' },
    ],
    solutionHeading: 'A site that shows the work first.',
    solution: [
      'Residential, Commercial, and Professionals each have their own page, and all three lead to the same inquiry form.',
      'Large project photos do most of the talking. I designed every page for desktop and mobile.',
    ],
    solutionImage: 'One inquiry form for every audience',
    solutionImageKey: 'aar-inquiry-form',
    finalImageLayout: 'screenshots',
    finalImages: [
      { label: 'Residential', image: 'aar-residential-desktop', device: 'desktop' },
      { label: 'Portfolio', image: 'aar-portfolio-desktop', device: 'desktop' },
      { label: 'Professionals', image: 'aar-professionals-desktop', device: 'desktop' },
      { label: 'Home on mobile', image: 'aar-home-mobile', device: 'phone' },
      { label: 'Project page on mobile', image: 'aar-project-mobile', device: 'phone' },
      { label: 'Inquiry form on mobile', image: 'aar-inquiry-mobile', device: 'phone' },
    ],
  },
```

## Step 2: `src/data/project-images.js`

Add these imports next to the other thumbnail imports:

```js
import aarDesktopThumb from "../assets/aar/thumb-desktop.webp";
import aarMobileThumb from "../assets/aar/thumb-mobile.webp";
```

Add these keys to `thumbnailImages`:

```js
  "aar-desktop": aarDesktopThumb,
  "aar-mobile": aarMobileThumb,
```

## Step 3: `src/pages/case-study-page.jsx`

a) Add these imports with the other image imports:

```js
import aarUserFlow from "../assets/aar/user-flow.webp";
import aarSitemap from "../assets/aar/sitemap.webp";
import aarWireframeHome from "../assets/aar/wireframe-home.webp";
import aarVisualDirections from "../assets/aar/visual-directions.webp";
import aarInquiryForm from "../assets/aar/inquiry-form.webp";
import aarResidentialDesktop from "../assets/aar/residential-desktop.webp";
import aarPortfolioDesktop from "../assets/aar/portfolio-desktop.webp";
import aarProfessionalsDesktop from "../assets/aar/professionals-desktop.webp";
import aarHomeMobile from "../assets/aar/home-mobile.webp";
import aarProjectMobile from "../assets/aar/project-mobile.webp";
import aarInquiryMobile from "../assets/aar/inquiry-mobile.webp";
```

b) Add these keys to `caseStudyImages`:

```js
  "aar-user-flow": aarUserFlow,
  "aar-sitemap": aarSitemap,
  "aar-wireframe-home": aarWireframeHome,
  "aar-visual-directions": aarVisualDirections,
  "aar-inquiry-form": aarInquiryForm,
  "aar-residential-desktop": aarResidentialDesktop,
  "aar-portfolio-desktop": aarPortfolioDesktop,
  "aar-professionals-desktop": aarProfessionalsDesktop,
  "aar-home-mobile": aarHomeMobile,
  "aar-project-mobile": aarProjectMobile,
  "aar-inquiry-mobile": aarInquiryMobile,
```

c) Let a project set its own section 04 and 05 headings. In `CaseStudyPage`, change the hook line to:

```js
const { lang, t, translateProject } = useLanguage();
```

Then replace the two generic headings, keeping the `motion.h2` elements around them:

- `{t("processSub")}` becomes `{(lang === "en" && project.processHeading) || t("processSub")}`
- `{t("solutionSub")}` becomes `{(lang === "en" && project.solutionHeading) || t("solutionSub")}`

Projects without these fields must look exactly as they do now.

## Rules

- Don't touch the password gate, other projects, translations, `seo.js` or the prerender script. The page title, meta description, sitemap entry and prerendered page are generated from `projects.js`.
- Don't rename, resize or re-crop the images. The user flow, sitemap, wireframe and visual directions images have empty space at the bottom on purpose, because the red caption bar covers it.
- Don't add numbers, results or claims that aren't in the copy above.
- Japanese and Korean fall back to English for this project, as they do for Melody.

## Check before you finish

1. `npm run build` passes and creates `dist/work/aar-construction.html`.
2. `/work/aar-construction` opens without a password.
3. The hero shows the browser and phone mockup with aarconstructioncorp.com, and "View live website" opens the AAR site in a new tab.
4. Role, Product type and Project outcomes sit in one row on desktop.
5. Section 04 reads "From wireframes to one clear direction." and section 05 reads "A site that shows the work first."
6. All images load, and clicking one opens the lightbox.
7. AAR is first on `/work`, under the Websites filter, and in the Home project list.
8. `/work/gaming-gear` still shows its original section 04 and 05 headings.
9. There is no sideways scrolling at 390px wide.

Compare with `reference/desktop.png` and `reference/mobile.png` from the kit if I attach them. When you're done, list what you changed.
