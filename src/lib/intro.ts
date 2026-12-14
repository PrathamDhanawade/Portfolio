"use client";

import { useSyncExternalStore } from "react";
import { INTRO_KEY as KEY } from "./intro-script";

/**
 * Tracks whether the intro loader has finished, so the hero can start its
 * entrance right as the loader leaves.
 *
 * `data-intro="seen"` is set before paint by an inline script when the loader
 * already ran this session (or the user prefers reduced motion), and CSS hides
 * the loader in that case. `data-intro="done"` is set when it finishes now.
 */
const listeners = new Set<() => void>();

export function markIntroDone() {
  const root = document.documentElement;
  if (root.dataset.intro !== "seen") root.dataset.intro = "done";
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {}
  listeners.forEach((l) => l());
}

export function introAlreadySeen() {
  return document.documentElement.dataset.intro === "seen";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => {
      const v = document.documentElement.dataset.intro;
      return v === "seen" || v === "done";
    },
    () => false,
  );
}
