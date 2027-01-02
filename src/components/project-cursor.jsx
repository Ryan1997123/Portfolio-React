import { animate, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import "./project-cursor.css";

const TEXT = "Read case study · Read case study ·\u00a0";
const SPIN = 14;
const DRIFT = 0.1;
const SIZE = { min: 132, max: 176 };
const TRAIL = { stiffness: 320, damping: 26, mass: 0.6 };
const FLOAT = { stiffness: 90, damping: 14, mass: 0.8 };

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

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function visibleArea(image) {
  const box = image.getBoundingClientRect();
  const nextCard = image.closest(".project-stack.is-stacked .project-stack-card")?.nextElementSibling;
  const top = Math.max(0, box.top);
  const bottom = Math.min(window.innerHeight, box.bottom, nextCard?.getBoundingClientRect().top ?? Infinity);
  return { x: box.left + box.width / 2, y: (top + bottom) / 2, height: bottom - top, full: box.height };
}

/**
 * Over a project image, the mouse becomes a dot with a circle trailing behind it, and a
 * round button with turning text floats in the middle. The button fills with the project
 * color when the mouse reaches it. Mouse only. Touch, keyboard and reduced motion keep
 * the normal behavior.
 */
export function ProjectCursor() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const trailX = useSpring(mouseX, TRAIL);
  const trailY = useSpring(mouseY, TRAIL);
  const mouseScale = useMotionValue(0);

  const centerX = useMotionValue(0);
  const centerY = useMotionValue(0);
  const awayX = useMotionValue(0);
  const awayY = useMotionValue(0);
  const driftX = useSpring(awayX, FLOAT);
  const driftY = useSpring(awayY, FLOAT);
  const buttonX = useTransform(() => centerX.get() + driftX.get());
  const buttonY = useTransform(() => centerY.get() + driftY.get());
  const buttonSize = useMotionValue(SIZE.max);
  const buttonScale = useMotionValue(0);
  const spin = useMotionValue(0);

  const buttonRef = useRef(null);
  const [slug, setSlug] = useState(null);

  useEffect(() => {
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const mouse = { x: -1, y: -1 };
    let current = null;
    let buttonShown = false;
    let filled = false;
    let spinning;
    let mouseSizing;
    let buttonSizing;

    const sizeMouse = (to) => {
      mouseSizing?.stop();
      mouseSizing = animate(mouseScale, to, { duration: 0.2, ease: "easeOut" });
    };

    const fillButton = (fill) => {
      if (fill === filled) return;
      filled = fill;
      buttonRef.current?.classList.toggle("is-filled", fill);
      sizeMouse(fill || !current ? 0 : 1);
    };

    const showButton = (show) => {
      if (show === buttonShown) return;
      buttonShown = show;
      buttonSizing?.stop();
      if (show) {
        spinning?.stop();
        spinning = animate(spin, [spin.get() % 360, (spin.get() % 360) + 360], {
          duration: SPIN,
          ease: "linear",
          repeat: Infinity,
        });
        buttonSizing = animate(buttonScale, 1, { type: "spring", stiffness: 260, damping: 20 });
      } else {
        buttonSizing = animate(buttonScale, 0, {
          duration: 0.18,
          ease: "easeIn",
          onComplete: () => spinning?.stop(),
        });
      }
    };

    const leave = (instant = false) => {
      if (!current) return;
      current.classList.remove("has-project-cursor");
      current = null;
      showButton(false);
      fillButton(false);
      sizeMouse(0);
      if (instant) {
        [mouseSizing, buttonSizing, spinning].forEach((animation) => animation?.stop());
        mouseScale.set(0);
        buttonScale.set(0);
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

      mouseX.set(mouse.x);
      mouseY.set(mouse.y);
      const area = visibleArea(image);
      const size = clamp(area.full * 0.4, SIZE.min, SIZE.max);
      centerX.set(area.x);
      centerY.set(area.y);
      awayX.set((area.x - mouse.x) * DRIFT);
      awayY.set((area.y - mouse.y) * DRIFT);

      if (image !== current) {
        if (!current) {
          trailX.jump(mouse.x);
          trailY.jump(mouse.y);
          sizeMouse(1);
        }
        current?.classList.remove("has-project-cursor");
        current = image;
        current.classList.add("has-project-cursor");
        setSlug(image.closest("a").pathname.split("/").filter(Boolean).pop());
        buttonSizing?.stop();
        buttonShown = false;
        buttonScale.set(0);
        driftX.jump(awayX.get());
        driftY.jump(awayY.get());
        buttonSize.set(size);
      }

      showButton(area.height > size + 24);
      const distance = Math.hypot(mouse.x - buttonX.get(), mouse.y - buttonY.get());
      fillButton(buttonShown && distance < size / 2);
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
  }, []);

  return (
    <div className="project-cursor" style={{ "--arrow-color": arrowColors[slug] ?? "#ffffff" }} aria-hidden="true">
      <motion.div className="project-cursor-point" style={{ x: buttonX, y: buttonY }}>
        <motion.div
          ref={buttonRef}
          className="project-cursor-button"
          style={{ x: "-50%", y: "-50%", width: buttonSize, height: buttonSize, scale: buttonScale }}
        >
          <motion.svg className="project-cursor-text" viewBox="0 0 176 176" style={{ rotate: spin }}>
            <path id="project-cursor-ring" d="M88 88m-69 0a69 69 0 1 1 138 0a69 69 0 1 1 -138 0" fill="none" />
            <text textLength="432" lengthAdjust="spacing">
              <textPath href="#project-cursor-ring" textLength="432" lengthAdjust="spacing">{TEXT}</textPath>
            </text>
          </motion.svg>
          <span className="project-cursor-disc">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12h16M13 5l7 7-7 7" />
            </svg>
          </span>
        </motion.div>
      </motion.div>

      <motion.div className="project-cursor-point" style={{ x: trailX, y: trailY }}>
        <motion.div className="project-cursor-trail" style={{ x: "-50%", y: "-50%", scale: mouseScale }} />
      </motion.div>
      <motion.div className="project-cursor-point" style={{ x: mouseX, y: mouseY }}>
        <motion.div className="project-cursor-dot" style={{ x: "-50%", y: "-50%", scale: mouseScale }} />
      </motion.div>
    </div>
  );
}
