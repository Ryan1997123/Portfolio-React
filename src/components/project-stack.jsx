import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { Children, useEffect, useRef, useState } from "react";
import "./project-stack.css";

const TOP = 20; // Where the first card stops, in pixels from the top of the screen.
const STEP = 14; // How much of each card stays visible above the next one.
const SHRINK = 0.045; // How much a card shrinks each time another one covers it.
const DRIFT = 64; // How far the images travel inside their cards, in pixels.

const clamp = (value) => Math.min(1, Math.max(0, value));

/**
 * Cards that stop at the top of the screen and stack up as you scroll.
 * It only stacks when a whole card fits on the screen. On phones, small windows
 * and with reduced motion turned on, the cards scroll normally.
 */
export function ProjectStack({ children, className = "", ...props }) {
  const ref = useRef(null);
  const [stacked, setStacked] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const check = () => {
      const stack = ref.current;
      if (!stack) return;
      const cards = [...stack.children];
      // Every card takes the height of the tallest, so none shows below the one on top.
      stack.style.removeProperty("--card-height");
      const tallest = Math.max(...cards.map((card) => card.offsetHeight));
      const fits = tallest + TOP + (cards.length - 1) * STEP + 12 <= window.innerHeight;
      const canStack = query.matches && fits;
      if (canStack) stack.style.setProperty("--card-height", `${tallest}px`);
      setStacked(canStack);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(ref.current);
    window.addEventListener("resize", check);
    query.addEventListener("change", check);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", check);
      query.removeEventListener("change", check);
    };
  }, []);

  const update = () => {
    if (!ref.current) return;
    const cards = [...ref.current.children];
    const tops = cards.map((card) => card.getBoundingClientRect().top);

    cards.forEach((card, index) => {
      const inner = card.firstElementChild;
      const image = card.querySelector("img");
      if (!stacked) {
        inner.style.transform = "";
        if (image) image.style.transform = "";
        return;
      }
      // How much of this card each later card has covered, from 0 to 1.
      const covered = tops
        .slice(index + 1)
        .reduce((total, top) => total + clamp(1 - (top - tops[index]) / card.offsetHeight), 0);
      const stop = TOP + index * STEP;
      const entering = clamp((tops[index] - stop) / (window.innerHeight - stop));
      inner.style.transform = covered ? `scale(${1 - covered * SHRINK})` : "";
      if (image) image.style.transform = entering ? `translateY(${entering * DRIFT}px)` : "";
    });
  };

  useMotionValueEvent(scrollY, "change", update);
  useEffect(update, [stacked]);

  return (
    <section ref={ref} className={`project-stack ${stacked ? "is-stacked" : ""} ${className}`} {...props}>
      {Children.map(children, (child, index) => (
        <div className="project-stack-card" style={{ "--stack-top": `${TOP + index * STEP}px` }}>
          <div className="project-stack-inner">{child}</div>
        </div>
      ))}
    </section>
  );
}

/** A figure that scrolls a little slower or faster than the page. Wide screens only. */
export function DriftFigure({ distance, children }) {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const check = () => setEnabled(query.matches);
    check();
    query.addEventListener("change", check);
    return () => query.removeEventListener("change", check);
  }, []);

  return (
    <figure ref={ref}>
      <motion.div style={{ y: enabled ? y : 0 }}>{children}</motion.div>
    </figure>
  );
}
