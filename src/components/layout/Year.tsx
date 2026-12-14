"use client";

/** Current year, computed in the browser so it never goes stale after a static build. */
export function Year() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
