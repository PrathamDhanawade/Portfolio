"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { setLenis } from "@/lib/scroll";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";

/** Lenis smooth scrolling for mouse/trackpad users. Native scroll otherwise. */
export function SmoothScroll() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!fine || reduced) return;
    const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, anchors: { offset: -96 } });
    setLenis(lenis);
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, [fine, reduced]);

  return null;
}
