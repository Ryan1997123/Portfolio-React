# Copilot prompt: add Flarecast

Before you start: drag the `flarecast` folder from this download into `src/assets/`.

Then paste everything below the line into Copilot.

---

Add a new project to my portfolio. The images are already in src/assets/flarecast/. Use the exact text and names below. Don't change anything else.

1. In src/data/projects.js, add this object to the projects array, right after the velocity project:

```js
  {
    slug: 'flarecast',
    title: 'Flarecast',
    category: 'PRODUCT DESIGN / DATA TOOL',
    type: 'website',
    year: '2026',
    summary: 'Enter a ZIP code and see what could trigger a lung flare near you today.',
    description: 'Flarecast shows people with bronchiectasis, a chronic lung disease, the cold, flu, air quality and temperature conditions in their area. I was the main designer for the results screens, on desktop and mobile.',
    role: 'Main designer for the results screens, desktop and mobile',
    tools: 'Figma, Figma Make',
    heroImage: 'flarecast-hero',
    thumbnail: { mockup: 'responsive', screens: ['flarecast-desktop', 'flarecast-mobile'], url: 'Flarecast' },
    color: 'cyan',
    outcomes: ['Readings twice as large on desktop, from 11px to 22px', 'Four readings in one clear card', 'Three risk levels designed for desktop and mobile'],
    overview: [
      'Flarecast is a tool for people with bronchiectasis, a chronic lung disease. You enter your ZIP code and see the local conditions that can trigger a flare.',
      'This was a data project. It started as a prototype in Figma Make, and our design team brought it into Figma. I was the main designer for the results screens, and my job was to restructure the data so it was accurate and easy to read.',
    ],
    problem: [
      'You came for four answers: cold, flu, air quality and temperature. In the earlier layout, the map and the answers shared one screen. The map took most of the space, and the answers sat in a narrow card beside it, in 11px type.',
      'On a phone, you had to scroll past the map to reach them.',
    ],
    problemImages: [
      { label: 'Before: map and readings share a screen, 11px', image: 'flarecast-compare-before' },
      { label: 'After: readings get their own space, 22px', image: 'flarecast-compare-after' },
    ],
    research: [
      'I designed with three real places that give very different results: Summit Lake, Nevada with high readings, Soldier, Kansas with mixed ones, and Gordon, Nebraska with low ones.',
      'If the layout worked for all three, it could handle what came in between.',
    ],
    processHeading: 'Map first, then your answers.',
    process: [
      'I restructured how the map and the data work together. The map of the whole country is where you start. Once you search your ZIP code, your readings get the full width of the screen.',
      'Each reading shows up twice: as a shape that grows and changes color with the risk, and as plain words beside it. You never have to rely on color alone.',
    ],
    processImages: [
      { label: 'Step 1: the country map', image: 'flarecast-step-map' },
      { label: 'Step 2: your readings', image: 'flarecast-step-results' },
    ],
    solutionHeading: 'Four readings, one card.',
    solution: [
      'The chart, the scale and the four readings now sit together in one wide card, with a timeline underneath to look ahead.',
      'On a phone, the card comes right after the search box. The lowest rating, “Beneficial,” gets a short note, because it isn’t obvious what it means.',
    ],
    finalImageLayout: 'screenshots',
    finalImages: [
      { label: 'High readings: Summit Lake, NV', image: 'flarecast-summit-lake-desktop', device: 'desktop' },
      { label: 'Mixed readings: Soldier, KS', image: 'flarecast-soldier-desktop', device: 'desktop' },
      { label: 'Low readings: Gordon, NE', image: 'flarecast-gordon-desktop', device: 'desktop' },
      { label: 'High readings on mobile', image: 'flarecast-summit-lake-mobile', device: 'phone' },
      { label: 'Mixed readings on mobile', image: 'flarecast-soldier-mobile', device: 'phone' },
      { label: 'Low readings on mobile', image: 'flarecast-gordon-mobile', device: 'phone' },
    ],
  },
```

2. In src/data/project-images.js, add these imports with the others:

```js
import flarecastDesktopThumb from "../assets/flarecast/thumb-desktop.webp";
import flarecastMobileThumb from "../assets/flarecast/thumb-mobile.webp";
```

Add this line inside heroImages:

```js
  "flarecast-hero": flarecastDesktopThumb,
```

Add these lines inside thumbnailImages:

```js
  "flarecast-desktop": flarecastDesktopThumb,
  "flarecast-mobile": flarecastMobileThumb,
```

3. In src/pages/case-study-page.jsx, add these imports with the other image imports:

```js
import flarecastCompareBefore from "../assets/flarecast/compare-before.webp";
import flarecastCompareAfter from "../assets/flarecast/compare-after.webp";
import flarecastStepMap from "../assets/flarecast/step-map.webp";
import flarecastStepResults from "../assets/flarecast/step-results.webp";
import flarecastSummitLakeDesktop from "../assets/flarecast/summit-lake-desktop.webp";
import flarecastSoldierDesktop from "../assets/flarecast/soldier-desktop.webp";
import flarecastGordonDesktop from "../assets/flarecast/gordon-desktop.webp";
import flarecastSummitLakeMobile from "../assets/flarecast/summit-lake-mobile.webp";
import flarecastSoldierMobile from "../assets/flarecast/soldier-mobile.webp";
import flarecastGordonMobile from "../assets/flarecast/gordon-mobile.webp";
```

Add these lines inside caseStudyImages:

```js
  "flarecast-compare-before": flarecastCompareBefore,
  "flarecast-compare-after": flarecastCompareAfter,
  "flarecast-step-map": flarecastStepMap,
  "flarecast-step-results": flarecastStepResults,
  "flarecast-summit-lake-desktop": flarecastSummitLakeDesktop,
  "flarecast-soldier-desktop": flarecastSoldierDesktop,
  "flarecast-gordon-desktop": flarecastGordonDesktop,
  "flarecast-summit-lake-mobile": flarecastSummitLakeMobile,
  "flarecast-soldier-mobile": flarecastSoldierMobile,
  "flarecast-gordon-mobile": flarecastGordonMobile,
```

Add this line inside PRODUCT_TYPES:

```js
  "DATA TOOL": "Interactive data tool",
```

In the same file, find the line that starts with {!project.figmaEmbedAtEnd. It should read as below, so a project with no solution image doesn't show an empty box. If it doesn't match yet, change it to this:

```jsx
{!project.figmaEmbedAtEnd && (project.figmaEmbed || project.solutionImage) && (project.figmaEmbed ? (
```

4. In public/sitemap.xml, add this after the /work/velocity entry:

```xml
  <url>
    <loc>https://www.ryandesigns.io/work/flarecast</loc>
    <lastmod>2026-12-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
```

5. Run npm run build and fix any errors. Then run npm run dev and open /work/flarecast so I can check it on desktop and at phone size. Don't commit or push until I say so.
