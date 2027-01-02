import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import "./project-zoom.css";

const ZOOM = 1.4; // How big the image gets.
const BLUR = 18; // How soft it gets at the end, in pixels.
const HOLD = 0.4; // How long it stays on screen before the page covers it, in screen heights.

/**
 * The main project image stops in the middle of the screen, then grows, blurs and
 * fades while the rest of the page slides over it. On phones, small windows and with
 * reduced motion turned on, it's a normal image.
 */
export function ProjectZoom({ image, children }) {
  const imageRef = useRef(null);
  const sheetRef = useRef(null);
  const [active, setActive] = useState(false);
  const { scrollY } = useScroll();
  const progress = useMotionValue(0);
  const scale = useTransform(progress, [0, 1], [1, ZOOM]);
  const opacity = useTransform(progress, [0.55, 1], [1, 0]);
  const filter = useTransform(progress, (value) => {
    const amount = Math.max(0, (value - 0.3) / 0.7) * BLUR;
    return amount ? `blur(${amount}px)` : "none";
  });
  const visibility = useTransform(progress, (value) => (value === 1 ? "hidden" : "visible"));

  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const check = () => {
      if (!imageRef.current) return;
      const top = (window.innerHeight - imageRef.current.offsetHeight) / 2;
      imageRef.current.style.setProperty("--zoom-top", `${top}px`);
      setActive(query.matches);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(imageRef.current);
    window.addEventListener("resize", check);
    query.addEventListener("change", check);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", check);
      query.removeEventListener("change", check);
    };
  }, []);

  const update = () => {
    if (!imageRef.current || !sheetRef.current) return;
    if (!active) {
      progress.set(0);
      return;
    }
    const height = imageRef.current.offsetHeight;
    const hold = window.innerHeight * HOLD;
    // The gap between the image and the page below it. It goes negative as the page covers the image.
    const gap = sheetRef.current.getBoundingClientRect().top - imageRef.current.getBoundingClientRect().bottom;
    const end = height * 0.9;
    progress.set(Math.min(1, Math.max(0, 1 - (gap + end) / (hold + end))));
  };

  useMotionValueEvent(scrollY, "change", update);
  useEffect(update, [active]);

  return (
    <div className={`project-zoom${active ? " is-active" : ""}`} style={{ "--zoom-hold": `${HOLD * 100}vh` }}>
      <div ref={imageRef} className="project-zoom-image">
        <motion.div style={{ scale, opacity, filter, visibility }}>{image}</motion.div>
      </div>
      <div ref={sheetRef} className="project-zoom-page">{children}</div>
    </div>
  );
}
