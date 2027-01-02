import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import "./compare-slider.css";

const imagePath = (src) => `/${src.replace(/^\/+/, "")}`;

/** Before and after, with a handle to drag. Works with a mouse, touch and the arrow keys. */
export function CompareSlider({ before, after }) {
  const ref = useRef(null);
  const hint = useRef(null);
  const [position, setPosition] = useState(50);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  // One small move back and forth, so people notice that it drags.
  useEffect(() => {
    if (!inView || reduced) return undefined;
    hint.current = animate(50, [50, 64, 36, 50], {
      duration: 1.8,
      delay: 0.3,
      ease: "easeInOut",
      onUpdate: setPosition,
    });
    return () => hint.current?.stop();
  }, [inView, reduced]);

  const stopHint = () => hint.current?.stop();

  return (
    <figure className="compare">
      <div ref={ref} className="compare-frame" style={{ "--position": `${position}%` }}>
        <img src={imagePath(after.src)} width={after.width} height={after.height} alt={after.alt} loading="lazy" decoding="async" />
        <img className="compare-before" src={imagePath(before.src)} width={before.width} height={before.height} alt={before.alt} loading="lazy" decoding="async" />
        <span className="compare-label" aria-hidden="true">Before</span>
        <span className="compare-label compare-label-after" aria-hidden="true">After</span>
        <span className="compare-line" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
        <input
          type="range"
          min="0"
          max="100"
          step="0.5"
          value={position}
          aria-label="Compare before and after"
          aria-valuetext={`${Math.round(position)}% before, ${Math.round(100 - position)}% after`}
          onPointerDown={stopHint}
          onKeyDown={stopHint}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>
      {(before.text || after.text) && (
        <figcaption>
          {before.text && <span><strong>Before</strong>{before.text}</span>}
          {after.text && <span><strong>After</strong>{after.text}</span>}
        </figcaption>
      )}
    </figure>
  );
}
