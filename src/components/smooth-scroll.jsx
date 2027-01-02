import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "lenis/dist/lenis.css";

/**
 * The same soft scroll as the AAR Construction site.
 * Mouse and trackpad only. Phones, tablets and reduced motion keep the normal scroll.
 */
export function SmoothScroll() {
  const lenisRef = useRef(null);
  const { pathname, search } = useLocation();

  useEffect(() => {
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const stop = () => {
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
    const update = () => {
      stop();
      if (!allowed.matches) return;
      lenisRef.current = new Lenis({
        autoRaf: true,
        anchors: true,
        duration: 1.1,
        easing: (time) => 1 - (1 - time) ** 4,
      });
    };
    update();
    allowed.addEventListener("change", update);
    return () => {
      allowed.removeEventListener("change", update);
      stop();
    };
  }, []);

  // A new page always starts at the top, even if the last one was still gliding.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname, search]);

  return null;
}
