import { animate, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import "./project-cursor.css";

const TEXT = "Read case study";
const SPEED = 70; // How fast the text scrolls, in pixels per second.
const COPIES = 3; // Enough repeats to fill the label with no gap.
const FOLLOW = { stiffness: 1100, damping: 62, mass: 0.6 };

/**
 * Swaps the mouse cursor for a label with scrolling text while it's over a project image.
 * Mouse only. Touch, keyboard and reduced motion keep the normal behavior.
 */
export function ProjectCursor() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, FOLLOW);
  const y = useSpring(pointerY, FOLLOW);
  const scale = useMotionValue(0.5);
  const opacity = useMotionValue(0);
  const tickerX = useMotionValue(0);
  const copyRef = useRef(null);

  useEffect(() => {
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const mouse = { x: -1, y: -1 };
    let current = null;
    let controls = [];
    let ticker;

    const startTicker = () => {
      const width = copyRef.current.offsetWidth;
      ticker?.stop();
      tickerX.set(0);
      ticker = animate(tickerX, -width, { duration: width / SPEED, ease: "linear", repeat: Infinity });
    };

    const leave = (instant = false) => {
      if (!current) return;
      current.classList.remove("has-project-cursor");
      current = null;
      controls.forEach((control) => control.stop());
      if (instant) {
        ticker?.stop();
        opacity.set(0);
        scale.set(0.5);
      } else {
        controls = [
          animate(opacity, 0, { duration: 0.12, onComplete: () => ticker?.stop() }),
          animate(scale, 0.5, { duration: 0.16, ease: "easeIn" }),
        ];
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
        startTicker();
        // Start at the mouse, not at the last place the label was.
        [pointerX, x].forEach((value) => value.jump(mouse.x));
        [pointerY, y].forEach((value) => value.jump(mouse.y));
      }
      current?.classList.remove("has-project-cursor");
      current = image;
      current.classList.add("has-project-cursor");
      controls.forEach((control) => control.stop());
      controls = [
        animate(opacity, 1, { duration: 0.12 }),
        animate(scale, 1, { type: "spring", stiffness: 480, damping: 26 }),
      ];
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
  }, [opacity, pointerX, pointerY, scale, tickerX, x, y]);

  return (
    <motion.div className="project-cursor" style={{ x, y }} aria-hidden="true">
      <motion.div className="project-cursor-label" style={{ x: "-50%", y: "-50%", scale, opacity }}>
        <motion.div className="project-cursor-track" style={{ x: tickerX }}>
          {Array.from({ length: COPIES }, (_, index) => (
            <span key={index} ref={index === 0 ? copyRef : undefined}>{TEXT}</span>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
