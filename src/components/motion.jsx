// Site animations, based on the ones in AAR Construction.
// The prerendered page is always fully visible. Nothing here hides content
// unless JavaScript is running, and nothing moves with reduced motion on.
import { animate, inView } from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";
import "./motion.css";

export const EASE = [0.22, 1, 0.36, 1];
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isBelowFold = (element) => element.getBoundingClientRect().top > window.innerHeight * 0.9;

// Hides an element that is still below the fold, then plays it once when it scrolls into view.
function useScrollReveal(ref, prepare, play) {
  useBrowserLayoutEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion() || !isBelowFold(element)) return undefined;
    const reset = prepare(element);
    let controls;
    const stop = inView(element, () => {
      controls = play(element);
      controls.then(() => requestAnimationFrame(reset));
    }, { amount: 0.15 });
    return () => {
      stop();
      controls?.stop();
      reset();
    };
  }, []);
}

/** Page title: words slide up from behind a mask, one after another. */
export function RiseTitle({ lines, className = "" }) {
  const titleLines = Array.isArray(lines) ? lines : [lines];
  let index = 0;
  return (
    <h1 className={className} aria-label={titleLines.join(" ")}>
      {titleLines.map((line) => (
        <span className="rise-line" key={line} aria-hidden="true">
          {line.split(" ").map((word, position) => (
            <span key={`${word}-${position}`}>
              {position > 0 && " "}
              <span className="rise-mask">
                <span className="rise-word" style={{ "--rise-index": index++ }}>{word}</span>
              </span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

/** Text and cards: a soft fade up. Use delay to stagger items in a row. */
export function Reveal({ as: Tag = "div", delay = 0, children, ...props }) {
  const ref = useRef(null);
  useScrollReveal(
    ref,
    (element) => {
      element.style.opacity = "0";
      element.style.transform = "translateY(20px)";
      return () => {
        element.style.opacity = "";
        element.style.transform = "";
      };
    },
    (element) => animate(
      element,
      { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] },
      { duration: 0.6, ease: EASE, delay },
    ),
  );
  return <Tag ref={ref} {...props}>{children}</Tag>;
}

/** Images: uncovered from the bottom up. Wrap an img with it. */
export function ImageReveal({ delay = 0, children, className = "" }) {
  const ref = useRef(null);
  useScrollReveal(
    ref,
    (element) => {
      const inner = element.firstElementChild;
      inner.style.clipPath = "inset(100% 0 0 0)";
      return () => { inner.style.clipPath = ""; };
    },
    (element) => animate(
      element.firstElementChild,
      { clipPath: ["inset(100% 0 0 0)", "inset(0% 0 0 0)"] },
      { duration: 1, ease: EASE, delay },
    ),
  );
  return <span ref={ref} className={`image-reveal ${className}`}><span>{children}</span></span>;
}

/** Stats: counts up once. Numbers under 10 stay still, because counting to 3 looks silly. */
export function CountUp({ value }) {
  const ref = useRef(null);
  const match = value.match(/^\d[\d,]*/);
  const target = match ? Number(match[0].replace(/,/g, "")) : 0;

  useEffect(() => {
    const element = ref.current;
    if (target < 10 || reducedMotion()) return undefined;
    const show = (number) => {
      element.textContent = value.replace(match[0], Math.round(number).toLocaleString("en-US"));
    };
    let controls;
    show(0);
    const stop = inView(element, () => {
      controls = animate(0, target, { duration: 1.2, ease: EASE, onUpdate: show });
    }, { amount: 0.5 });
    return () => {
      stop();
      controls?.stop();
      element.textContent = value;
    };
  }, [value, target]);

  return (
    <span className="count-up">
      <span className="count-up-size">{value}</span>
      <span className="count-up-value" ref={ref} aria-hidden="true">{value}</span>
    </span>
  );
}
