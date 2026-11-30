import Lenis from "lenis";

let instance: Lenis | null = null;

export function initLenis() {
  if (instance) return instance;
  instance = new Lenis({
    duration: 1.25,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    autoRaf: true,
  });
  return instance;
}

export const getLenis = () => instance;

export function scrollToTarget(target: string | number, offset = 0) {
  if (instance) {
    instance.scrollTo(target as string, { offset, duration: 1.6 });
  } else if (typeof target === "string") {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: target, behavior: "smooth" });
  }
}
