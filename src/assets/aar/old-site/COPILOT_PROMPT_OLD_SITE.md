# Copilot prompt: add the old website to the AAR case study

**Before you paste:** copy the two images from this kit, `old-site-desktop.webp` and `old-site-mobile.webp`, straight into `src/assets/aar/` in your repo. Then open Copilot Chat in **Agent** mode and paste everything below the line.

---

The AAR Construction case study is already in this portfolio. Add two "before" images of the client's old website to section 02, The Challenge. Don't create new components, and don't add or change any CSS.

The images are already at `src/assets/aar/old-site-desktop.webp` and `src/assets/aar/old-site-mobile.webp`. If either is missing, stop and tell me.

Only edit these two files.

## Step 1: `src/data/projects.js`

In the `aar-construction` entry, add this right after the `problem` array. Don't change any other copy.

```js
    problemImages: [
      { label: 'Old site: one page for everyone', image: 'aar-old-site-desktop' },
      { label: 'Old site: cut off on phones', image: 'aar-old-site-mobile' },
    ],
```

## Step 2: `src/pages/case-study-page.jsx`

a) Add these imports next to the other AAR imports:

```js
import aarOldSiteDesktop from "../assets/aar/old-site-desktop.webp";
import aarOldSiteMobile from "../assets/aar/old-site-mobile.webp";
```

b) Add these keys to `caseStudyImages`, next to the other `aar-` keys:

```js
  "aar-old-site-desktop": aarOldSiteDesktop,
  "aar-old-site-mobile": aarOldSiteMobile,
```

c) Section 02 is the `<CaseStudySection number="02" ... />` that uses `body={project.problem}`. It is self-closing today. Give it the same image grid that section 03 has:

```jsx
          <CaseStudySection
            number="02"
            title={t("challenge").replace(/^02 \/ /, "")}
            body={project.problem}
            index={1}
            prefersReducedMotion={prefersReducedMotion}
          >
            <CaseStudyImageGrid
              items={project.problemImages}
              project={project}
              prefersReducedMotion={prefersReducedMotion}
              onOpen={openLightbox}
            />
          </CaseStudySection>
```

`CaseStudyImageGrid` returns nothing when there are no items, so every other project stays the same.

## Check before you finish

1. `npm run build` passes.
2. `/work/aar-construction` shows both old-site images side by side in section 02, with red caption bars, and each opens in the lightbox.
3. `/work/gaming-gear` section 02 is still text only.
4. There is no sideways scrolling at 390px wide.

Don't crop or resize the images. The space at the bottom is there because the caption bar covers it. When you're done, list what you changed.
