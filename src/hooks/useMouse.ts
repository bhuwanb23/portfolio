import { useEffect, useRef } from "react";

/** Shared, non-reactive mouse position (normalized 0..1 and px). */
export const mouse = { x: 0.5, y: 0.5, px: 0, py: 0 };

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      mouse.px = e.clientX;
      mouse.py = e.clientY;
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
    },
    { passive: true }
  );
}

/** Sets --mx/--my on the element for spotlight effects. */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);
  return ref;
}
