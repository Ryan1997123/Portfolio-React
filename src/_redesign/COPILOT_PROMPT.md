# Portfolio redesign: prompts for GitHub Copilot

**How to use this**

1. Make the Portfolio-React repo **private** on GitHub first (Settings > General > Danger Zone).
2. In your project, create a branch: `git checkout -b redesign`
3. Copy this whole folder into the root of the project and name it `_redesign`.
4. Add `_redesign/` to `.gitignore`, so the screenshots never get committed.
5. Open Copilot Chat in **Agent** mode. Paste the prompts below one at a time, in order.
6. After each one, run `npm run dev`, look at the page, and commit before you move on.

Don't merge into `main` until you've checked everything. `main` is your live site.

---

## Prompt 1: Remove the passwords and clean up

```
You are working in my portfolio: React 19, Vite 8, Tailwind 4, React Router 7, hosted on Vercel, with a prerender step in scripts/prerender.mjs. Use JavaScript and JSX, not TypeScript. We are on the "redesign" branch. Never touch main.

I'm replacing the whole design. First, remove what the new site doesn't use.

1. Remove the password gate completely:
   - Delete the PasswordGate component, the PROJECT_PASSWORD constant, the sessionStorage unlock logic and every "protected: true" flag.
   - Don't move the password anywhere else. Don't put it in an environment variable, a comment or a commit message, and don't repeat it in your reply.
2. Delete the old resume PDF in src/assets/resume. It has the old password printed in it. Copy _redesign/files/Ryan-Monaghan-Resume.pdf to public/Ryan-Monaghan-Resume.pdf to replace it.
3. Remove dark mode and the language switcher: ThemeContext, ThemeSwitcher, LanguageContext, LanguageSwitcher and everything that uses them. For text that came from a translation, keep the English version.
4. Keep the Photography page and its photos for now. Remove nothing under src/assets/photography.
5. Show me a list of the other asset folders in src/assets that the new site won't need: old project images, old fonts and any prompt files. Wait for my OK, then delete them.

At the end, search the whole project for "password", "protected", "unlock", "PasswordGate", "useTheme" and "useLanguage". Show me anything that's left. Then run npm run build and fix any errors.
```

---

## Prompt 2: Set up the new design

```
Read _redesign/data/pages.json, _redesign/data/contact.json and one file in _redesign/data/projects. Look at the screenshots in _redesign/reference. They show the finished desktop design, and your job is to match them closely.

Set up the foundation:

1. Copy _redesign/data to src/data/site and _redesign/images to public/images. Image paths in the data look like "images/home/icotyde.webp", so put a "/" in front when you render them.
2. Install @fontsource-variable/funnel-display and @fontsource-variable/funnel-sans. Remove the fonts we no longer use.
3. Set these design tokens in the Tailwind theme in src/index.css:

   Colors
   - ink #0e1216 (text, buttons), muted #525b66 (labels, captions), line #dde0e6 (thin lines), page #ffffff
   - yellow #ffcc00, purple #a0a7ff, green #6dedbe (cards)

   Type: Funnel Display at weight 500 for headings and big numbers. Funnel Sans for everything else.
   - Page title (Work, Resume, Contact): 96px, letter-spacing -3%, line-height 1.08
   - Project and About title: 84px, -3%, 1.08
   - Home title and closing line: 72px, -3%, 1.08
   - Stat number: 56px. Featured headline: 52px, -2%. Section heading: 40px, -2%.
   - Intro 24px at 1.45. Project body 21px at 1.5. Other body 20px. Caption title 20px semibold. Caption and footer 17px. Nav and labels 16px.
   - Use clamp() so the large sizes shrink on phones: 96 and 84 go down to 44, 72 down to 40, 52 down to 34, 56 down to 40, 40 down to 30. Body text never goes below 17px.

   Layout
   - Content is 1312px wide at most, with 64px side margins (32px on tablets, 20px on phones).
   - Image corners are 4px. Buttons are ink pills: 56px tall, 32px side padding, 17px medium white text.

4. Build a shared layout:
   - Header: "Ryan Monaghan" on the left links home. Work, About, Resume and Contact are on the right. The current page is underlined and medium weight. On phones the links stay visible if they fit. Otherwise, use a simple menu button that works with a keyboard.
   - Footer on every page except Contact: "Hiring, or have a project?", then the email as an underlined mailto link, then LinkedIn, GitHub, Resume and Photography. Get the addresses from contact.json.
   - A "Skip to content" link, visible focus outlines, one h1 per page, and the correct landmarks.

Keep motion very light: a soft fade when a page opens, and none at all when the visitor prefers reduced motion. Remove motion-plus if nothing uses it anymore.

Rules for the whole project:
- Use the text in the data files exactly as written. Don't rewrite, shorten or add any copy.
- Don't invent projects, numbers, quotes or links.
- Don't add gradients, shadows, icons or decorations that aren't in the screenshots.
```

---

## Prompt 3: Build Home, Work, About, Resume and Contact

```
Build these five pages from src/data/site/pages.json and contact.json. Match _redesign/reference/home.jpg, work.jpg, about.jpg, resume.jpg and contact.jpg.

Home (/)
- Title on two lines, intro, then four stats in a row.
- Three featured projects: image on the left (672 wide), and headline, body, project name, note and link on the right. The name, note and link line up with the bottom of the image.
- "More projects": three cards in a row.
- "Freelance", "How I lead" and "Experience": heading in a left column, content starting 336px to the right of it.

Work (/work)
- ICOTYDE full width, with its three stats beside the text and a "Visit the live site" button.
- Six case studies in a two-column grid.
- "Smaller projects" has three cards in a row.

About (/about)
- Title, round portrait beside two paragraphs, then "How I lead" as three colored cards (the colors are in the data), then the text sections, then three photos with captions, then Experience.

Resume (/resume), a new route
- "Download PDF" links to /Ryan-Monaghan-Resume.pdf with the download attribute.
- Make the experience points a real list.

Contact (/contact)
- Title, text, large email link, portrait, two colored cards, then rows for phone, location, LinkedIn, GitHub and Instagram.
- "See my resume" goes to /resume. "Email me about a project" opens an email with the subject "Freelance project".

The whole image and the project name should both open the project, but give screen readers only one link for each card.

On screens under 900px: everything stacks into one column, stats become two per row, image comes before text, and the left-column headings sit above their content. There should be no sideways scrolling at 360px wide.
```

---

## Prompt 4: Build the project pages

```
Build one template at /work/:slug that renders any file in src/data/site/projects. Don't write a separate component for each project. Match the project screenshots in _redesign/reference, mainly tremfya-unmet-need.jpg and aar-construction.jpg.

Top of the page, in this order: kicker (20px semibold), title, intro (can be null), a row of up to four label and value pairs, hero image, then the four stats if the file has them.

Layout from the hero down: a 180px index on the left, with the content starting 216px in, up to 1096px wide. Body text is 780px wide at most. Leave 100px between sections.

Index:
- List every section that has an "index" value and link it to that section's id.
- It uses position: sticky and stays in view while you scroll. The current section is semibold ink with a 2px ink line on its left. The others are muted with a light line. Use IntersectionObserver.
- Clicking scrolls smoothly (or jumps, with reduced motion) and updates the URL hash. Add scroll-margin-top so headings aren't cut off.
- Under 1100px wide, hide the side index and show an "On this page" details menu above the content.

Each section has a heading and a list of blocks. Support these types:
- text: paragraphs
- images: 1, 2 or 3 columns with a 24px gap. Each item can have a caption with a title and text, or only text. Use figure and figcaption.
- steps: short title and text columns under the image above
- stats: large numbers with labels
- decisions: title, "Why" and "What I gave up" on the left, image on the right
- button: link button. Outside links open in a new tab.
- callout: dark panel (#0e1216) with white text. Its button is a mailto link to the email in contact.json.

If a file has "next", show a "Next case study" link above the footer.

Images marked "dense": true have small text in them. On phones, put them in a box that scrolls sideways, with the image at least 760px wide. Make the box reachable by keyboard and give it a label. All images use the width, height and alt from the data. The hero loads right away and everything else loads lazily.

If the slug doesn't exist, show a simple "Page not found" with a link to Work. Use it for unknown routes too, instead of showing Home.
```

---

## Prompt 5: Links, search and final checks

```
Finish the site so it's ready to preview.

1. Update src/seo.js, src/entry-server.jsx and scripts/prerender.mjs so every new page is prerendered: /, /work, /about, /resume, /contact, /photography and the ten project pages. Write the titles and descriptions from the text in the data files. Make the sitemap list only these pages, and delete the old public/sitemap.xml if the build creates a new one.
2. In vercel.json, add a rewrite for /resume like the existing ones, and add these redirects so old links still work:
   - permanent: /work/velocity to /work/icotyde
   - permanent: /work/imaavy-caregiver-resource to /work/infusion-locator
   - permanent: /work/itp-animated-banner to /work
   - permanent: /work/sibos-tote-bag to /work
   - permanent: /work/lilly-alzheimers-digital-panels to /work/care-pathway-touchscreen
   - permanent: /work/gl-hcp-ectrims-booth to /work
3. Restyle the Photography page with the new header, footer, fonts and colors. Keep its photos, the full-size viewer and its keyboard support.
4. Delete code, styles, images and packages that nothing uses anymore.
5. Run npm run lint and npm run build, and fix every error.
6. Check each page at 360, 768, 1100 and 1440px wide for cut-off text, overlaps and sideways scrolling.
7. Check that every link works, every image loads, each page works with only a keyboard, and text contrast passes WCAG AA.
8. Search the project and the dist folder for "password", "PROJECT_PASSWORD" and "figma.com/embed" or "embed.figma.com". None of them should be there.

Give me a short list of what you checked, what you fixed and anything that still needs me. Don't merge or push to main.
```

---

## Before you go live

- [ ] The repo is private.
- [ ] If you used the old site password anywhere else, change it there. Deleting it from the code doesn't remove it from the repo's history.
- [ ] Any Figma files that were embedded on the old site are no longer shared with anyone who has the link. The Secure File Transfer file matters most.
- [ ] You've read the resume PDF from start to finish.
- [ ] Push the `redesign` branch. If Vercel is connected to the repo, it makes a preview link for the branch. Check it on your phone.
- [ ] When you're happy, merge `redesign` into `main`. That makes it live.
