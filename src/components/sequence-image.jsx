import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import { EASE } from "./motion";
import "./sequence-image.css";

const imagePath = (src) => `/${src.replace(/^\/+/, "")}`;
const clip = ([top, right, bottom, left]) => `inset(${top}% ${right}% ${bottom}% ${left}%)`;

/**
 * Builds a screenshot up in steps, once, when it scrolls into view.
 * "start" is the same image with the animated parts removed. Each step is an area of the
 * finished image: [top, right, bottom, left], in percent from each edge.
 * The finished image is always underneath, so it's what shows if anything goes wrong.
 */
export function SequenceImage({ image, sequence }) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || root.getBoundingClientRect().top < window.innerHeight * 0.9) return undefined;

    const layers = [...root.querySelectorAll(".sequence-step")];
    const images = [...root.querySelectorAll("img")];
    const controls = [];
    let active = true;
    let observer;

    images.forEach((item) => { item.loading = "eager"; });
    Promise.all(images.map((item) => item.decode())).then(() => {
      // Skip it if they scrolled here before the images were ready.
      if (!active || root.getBoundingClientRect().top < window.innerHeight * 0.75) return;
      root.classList.add("is-waiting");
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let delay = 0.2;
        layers.forEach((layer, index) => {
          const { area, duration = 0.6, wipe } = sequence.steps[index];
          const [top, right, , left] = area;
          const keyframes = wipe
            ? { opacity: [1, 1], clipPath: [clip([top, right, 100 - top, left]), clip(area)] }
            : { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] };
          controls.push(animate(layer, keyframes, { duration, delay, ease: wipe ? "easeInOut" : EASE }));
          delay += wipe ? duration + 0.15 : 0.28;
        });
        Promise.all(controls).then(() => {
          if (active) root.classList.remove("is-waiting");
        });
      }, { rootMargin: "0px 0px -45% 0px" });
      observer.observe(root);
    }).catch(() => {});

    return () => {
      active = false;
      observer?.disconnect();
      controls.forEach((control) => control.stop());
      root.classList.remove("is-waiting");
    };
  }, [sequence]);

  return (
    <div ref={ref} className="sequence">
      <img src={imagePath(image.src)} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" />
      <div className="sequence-layers" aria-hidden="true">
        <img src={imagePath(sequence.start)} alt="" loading="lazy" decoding="async" />
        {sequence.steps.map(({ area }) => (
          <img className="sequence-step" key={area.join()} style={{ clipPath: clip(area) }} src={imagePath(image.src)} alt="" loading="lazy" decoding="async" />
        ))}
      </div>
    </div>
  );
}
