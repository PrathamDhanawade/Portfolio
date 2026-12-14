"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

type Mode = "default" | "hover" | "label" | "text";

/**
 * A soft ring that follows the native cursor (which stays visible, so text
 * selection and precise clicks are unaffected). It grows on interactive
 * elements and shows a label for elements with `data-cursor="View"`.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as Element | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setMode("label");
        setLabel(labelled.dataset.cursor ?? "");
        return;
      }
      if (target?.closest("a, button, [role='button'], [role='tab'], [role='option'], label, summary")) {
        setMode("hover");
        return;
      }
      if (target?.closest("input, textarea, [contenteditable='true']")) {
        setMode("text");
        return;
      }
      setMode("default");
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = mode === "label" ? 76 : mode === "hover" ? 44 : mode === "text" ? 6 : 28;

  return (
    <motion.div
      aria-hidden
      data-glass-skip=""
      className="cursor-ring pointer-events-none fixed top-0 left-0 z-[100]"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className={cn(
          "flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-300",
          mode === "label"
            ? "border-ink bg-ink"
            : mode === "hover"
              ? "border-[color-mix(in_oklab,var(--violet)_55%,transparent)] bg-[color-mix(in_oklab,var(--violet)_10%,transparent)]"
              : "border-[color-mix(in_oklab,var(--violet)_55%,transparent)] bg-transparent",
        )}
        animate={{
          width: size,
          height: size,
          opacity: visible && mode !== "text" ? 1 : 0,
          scale: pressed ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        <AnimatePresence>
          {mode === "label" && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="label-mono text-[10px] text-bg"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
