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

/**
 * Where a scroll started by `scrollToId` is heading, or null once it has arrived. The navbar
 * shows the destination straight away instead of every section the page passes on the way.
 */
let heading: string | null = null;
const listeners = new Set<() => void>();
let release: (() => void) | null = null;

function setHeading(id: string | null) {
  if (heading === id) return;
  heading = id;
  listeners.forEach((l) => l());
}

export const getScrollTarget = () => heading;
export function subscribeScrollTarget(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const DURATION = 1.2;

/** Clears the destination when the scroll arrives, is taken over by the user, or after a timeout. */
function track(id: string) {
  release?.();
  setHeading(id);
  const done = () => {
    window.clearTimeout(timer);
    for (const e of ["wheel", "touchstart", "keydown", "scrollend"] as const) window.removeEventListener(e, onUser);
    release = null;
    setHeading(null);
  };
  // A wheel, touch or key press during the scroll hands control back to the user.
  const onUser = (e: Event) => {
    if (e.type !== "scrollend" || !instance) done();
  };
  const timer = window.setTimeout(done, DURATION * 1000 + 600);
  for (const e of ["wheel", "touchstart", "keydown"] as const) window.addEventListener(e, onUser, { passive: true });
  // Native smooth scrolling (no Lenis) says when it ends.
  if (!instance) window.addEventListener("scrollend", onUser);
  release = done;
  return done;
}

export function scrollToId(id: string) {
  if (id === "top") {
    const done = track("top");
    if (instance) instance.scrollTo(0, { duration: DURATION, onComplete: done });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const done = track(id);
  if (instance) instance.scrollTo(el, { offset: -80, duration: DURATION, onComplete: done });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}
