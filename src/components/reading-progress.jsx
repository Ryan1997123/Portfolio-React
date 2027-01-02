import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import "./reading-progress.css";

/** A bar at the top of a project page that fills as you read. It follows the scroll with a soft spring. */
export function ReadingProgress({ slug }) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className={`reading-progress is-${slug}`}
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
      aria-hidden="true"
    />
  );
}
