"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { introAlreadySeen, markIntroDone } from "@/lib/intro";
import { profile } from "@/content/portfolio";

const DURATION = 650;

/** Short intro (≤ 0.7s), first visit per session only. Hidden by CSS otherwise. */
export function Loader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (introAlreadySeen()) {
      markIntroDone();
      const id = window.setTimeout(() => setShow(false), 0);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      markIntroDone();
      setShow(false);
    }, DURATION);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          data-glass-skip=""
          className="intro-loader fixed inset-0 z-[200] flex items-center justify-center bg-bg"
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          aria-hidden
        >
          <motion.div
            className="flex w-56 flex-col items-center gap-5"
            exit={{ y: -12, opacity: 0, transition: { duration: 0.35 } }}
          >
            <div className="flex size-10 items-center justify-center rounded-xl border border-line-strong bg-surface font-mono text-sm font-semibold tracking-tight shadow-soft">
              {profile.initials}
            </div>
            <div className="h-px w-full overflow-hidden bg-line">
              <div
                className="h-full origin-left bg-gradient-to-r from-violet to-cyan"
                style={{ animation: `pd-load ${DURATION}ms cubic-bezier(0.65,0,0.35,1) forwards` }}
              />
            </div>
            <p className="label-mono text-muted">initializing context…</p>
          </motion.div>
          <style>{`@keyframes pd-load{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
