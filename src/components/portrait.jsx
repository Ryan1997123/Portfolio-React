import { useInView } from "motion/react";
import { useRef } from "react";
import "./portrait.css";

/** Black and white until you hover, then color. On touch screens it turns to color once it's in view. */
export function Portrait({ alt, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <div ref={ref} className={`portrait ${inView ? "is-in-view" : ""} ${className}`}>
      <img src="/images/about/portrait-gray.webp" width={870} height={1026} alt={alt} decoding="async" />
      <img
        className="portrait-color"
        src="/images/about/portrait-color.webp"
        width={870}
        height={1026}
        alt=""
        decoding="async"
      />
    </div>
  );
}
