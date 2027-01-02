// Project images that have their own phone version, stacked so nobody has to scroll sideways.
// The phone file sits next to the original, with "-phone" at the end of its name.
const phoneImages = {
  "images/projects/aar-construction/03-audit-board.webp": { width: 1050, height: 3264 },
  "images/projects/aar-construction/04-mark-and-jen-russo.webp": { width: 1050, height: 6714 },
  "images/projects/aar-construction/05-catherine-hale.webp": { width: 1050, height: 6774 },
  "images/projects/aar-construction/06-james-reyes.webp": { width: 1050, height: 6900 },
  "images/projects/aar-construction/07-james-architect.webp": { width: 1050, height: 3756 },
  "images/projects/aar-construction/08-card-sort.webp": { width: 1050, height: 2718 },
  "images/projects/aar-construction/09-sitemap.webp": { width: 1050, height: 2964 },
  "images/projects/aar-construction/11-user-flow.webp": { width: 1050, height: 6813 },
  "images/projects/care-pathway-touchscreen/01-booth-drawing.webp": { width: 1050, height: 2082 },
  "images/projects/care-pathway-touchscreen/02-how-it-works-annotated.webp": { width: 1050, height: 1656 },
  "images/projects/care-pathway-touchscreen/03-blocks-growing.webp": { width: 1050, height: 1656 },
  "images/projects/flarecast/01-earlier-layout-annotated.webp": { width: 1050, height: 2508 },
  "images/projects/flarecast/07-results-card-annotated.webp": { width: 1050, height: 1806 },
  "images/projects/gaming-gear/01-research-questions.webp": { width: 1050, height: 993 },
  "images/projects/gaming-gear/02-store-comparison.webp": { width: 1050, height: 2346 },
  "images/projects/gaming-gear/05-samantha-buys-gear-for-herself-and-her-s.webp": { width: 1050, height: 1659 },
  "images/projects/gaming-gear/06-jake-upgrades-his-streaming-setup.webp": { width: 1050, height: 1527 },
  "images/projects/gaming-gear/07-app-map.webp": { width: 1050, height: 3093 },
  "images/projects/gaming-gear/08-rough-prototype.webp": { width: 1050, height: 1947 },
  "images/projects/gaming-gear/09-finished-flow.webp": { width: 1050, height: 1947 },
  "images/projects/icotyde/01-treatment-steps.webp": { width: 1050, height: 1761 },
  "images/projects/infusion-locator/01-layout-annotated.webp": { width: 1050, height: 1947 },
  "images/projects/melody/01-early-ideas-four-screens.webp": { width: 1050, height: 2043 },
  "images/projects/melody/02-app-map.webp": { width: 1050, height: 2439 },
  "images/projects/melody/03-sharing-a-song-in-wireframes.webp": { width: 1050, height: 2043 },
  "images/projects/qutenza/01-what-stays-and-what-changes.webp": { width: 1050, height: 1551 },
  "images/projects/qutenza/04-four-options.webp": { width: 1050, height: 843 },
  "images/projects/secure-file-transfer/03-layout-annotated.webp": { width: 1050, height: 2061 },
  "images/projects/tremfya-unmet-need/01-layout-annotated.webp": { width: 1050, height: 2106 },
  "images/projects/tremfya-unmet-need/02-early-diagnosis.webp": { width: 1050, height: 2166 },
  "images/projects/tremfya-unmet-need/03-structural-damage.webp": { width: 1050, height: 2121 },
  "images/projects/tremfya-unmet-need/05-phones.webp": { width: 1050, height: 1905 },
};

export function getPhoneImage(src) {
  const size = phoneImages[src.replace(/^\/+/, "")];
  return size && { src: src.replace(/\.webp$/, "-phone.webp"), ...size };
}
