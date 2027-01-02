import { animate, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import "./project-cursor.css";

const TEXT = "Read case study";
const TEXT_SPEED = 45; // Pixels per second, moving left.
const ARROW_SPEED = 30; // Pixels per second, moving right.
const COPIES = 8; // Enough repeats to fill the circle with no gap.
const FOLLOW = { stiffness: 1100, damping: 62, mass: 0.6 };

// Arrow colors. They match each project, and stay bright enough to see on black.
const arrowColors = {
  icotyde: "#dccff6",
  "aar-construction": "#ffcc00",
  "tremfya-unmet-need": "#ff9cb3",
  "infusion-locator": "#4db8ee",
  "secure-file-transfer": "#ffb58a",
  melody: "#a0a7ff",
  "gaming-gear": "#7de8cd",
  flarecast: "#f4a9c8",
  qutenza: "#cf8be0",
  "care-pathway-touchscreen": "#ff7a66",
};

function Row({ x, children }) {
  return (
    <div className="project-cursor-row">
      <motion.div className="project-cursor-track" style={{ x }}>
        {Array.from({ length: COPIES }, (_, index) => <span key={index}>{children}</span>)}
      </motion.div>
    </div>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}

/**
 * Swaps the mouse cursor for a circle of scrolling text and arrows over a project image.
 * Mouse only. Touch, keyboard and reduced motion keep the normal behavior.
 */
export function ProjectCursor() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, FOLLOW);
  const y = useSpring(pointerY, FOLLOW);
  const scale = useMotionValue(0);
  const textX = useMotionValue(0);
  const arrowX = useMotionValue(0);
  const circleRef = useRef(null);
  const [slug, setSlug] = useState(null);

  useEffect(() => {
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const mouse = { x: -1, y: -1 };
    let current = null;
    let sizing;
    let tickers = [];

    const stopTickers = () => tickers.forEach((ticker) => ticker.stop());

    // Moving each row by exactly one copy makes the loop seamless.
    const startTickers = () => {
      stopTickers();
      const [text, arrow] = [...circleRef.current.querySelectorAll(".project-cursor-track")]
        .slice(0, 2)
        .map((track) => track.firstElementChild.offsetWidth);
      const loop = { ease: "linear", repeat: Infinity };
      tickers = [
        animate(textX, [0, -text], { ...loop, duration: text / TEXT_SPEED }),
        animate(arrowX, [-arrow, 0], { ...loop, duration: arrow / ARROW_SPEED }),
      ];
    };

    const leave = (instant = false) => {
      if (!current) return;
      current.classList.remove("has-project-cursor");
      current = null;
      sizing?.stop();
      if (instant) {
        stopTickers();
        scale.set(0);
      } else {
        sizing = animate(scale, 0, { duration: 0.18, ease: "easeIn", onComplete: stopTickers });
      }
    };

    const update = (target) => {
      const image = allowed.matches && target instanceof Element
        ? target.closest(".project-link .image-reveal")
        : null;
      if (!image) {
        leave();
        return;
      }
      pointerX.set(mouse.x);
      pointerY.set(mouse.y);
      if (image === current) return;
      if (!current) {
        startTickers();
        // Start at the mouse, not at the last place the circle was.
        [pointerX, x].forEach((value) => value.jump(mouse.x));
        [pointerY, y].forEach((value) => value.jump(mouse.y));
      }
      current?.classList.remove("has-project-cursor");
      current = image;
      current.classList.add("has-project-cursor");
      setSlug(image.closest("a").pathname.split("/").filter(Boolean).pop());
      sizing?.stop();
      sizing = animate(scale, 1, { type: "spring", stiffness: 380, damping: 26 });
    };

    const onMove = (event) => {
      if (event.pointerType !== "mouse") {
        leave();
        return;
      }
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      update(event.target);
    };
    // The page can move under a still mouse.
    const onScroll = () => {
      if (mouse.x >= 0) update(document.elementFromPoint(mouse.x, mouse.y));
    };
    const onLeaveWindow = () => {
      mouse.x = -1;
      leave();
    };
    const onClick = () => leave(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("click", onClick, true);
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onClick, true);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      leave(true);
    };
  }, [arrowX, pointerX, pointerY, scale, textX, x, y]);

  return (
    <motion.div className="project-cursor" style={{ x, y }} aria-hidden="true">
      <motion.div
        ref={circleRef}
        className="project-cursor-circle"
        style={{ x: "-50%", y: "-50%", scale, "--arrow-color": arrowColors[slug] ?? "#ffffff" }}
      >
        <Row x={textX}>{TEXT}</Row>
        <Row x={arrowX}><Arrow /></Row>
        <Row x={textX}>{TEXT}</Row>
        <Row x={arrowX}><Arrow /></Row>
        <Row x={textX}>{TEXT}</Row>
      </motion.div>
    </motion.div>
  );
}
