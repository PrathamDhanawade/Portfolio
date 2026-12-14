import type Lenis from "lenis";

/**
 * A tiny shared handle to the Lenis instance so any component can trigger a
 * smooth scroll without prop drilling. Falls back to native scrolling when
 * Lenis is disabled (touch devices, reduced motion).
 */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

export function scrollToId(id: string) {
  if (id === "top") {
    if (instance) instance.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset: -80, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}
