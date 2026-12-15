import { useId } from "react";

/**
 * The site mark: a solid P with a spark (AI) cut into its bowl, followed by a
 * violet → cyan dot. The letter uses currentColor, so it follows the theme.
 */
export const LOGO = {
  viewBox: "0 0 32 32",
  letter:
    "M9 6.5h8a7 7 0 0 1 0 14h-3.6V25a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2zM17.2 9.3q.45 3.45 3.9 3.95q-3.45.5-3.9 3.95q-.45-3.45-3.9-3.95q3.45-.5 3.9-3.95z",
  dot: { cx: 23.5, cy: 25, r: 2.2 },
  from: "#6d4aff",
  to: "#06b6d4",
} as const;

export function Logo({ className }: { className?: string }) {
  const id = `logo-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox={LOGO.viewBox} className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={LOGO.from} />
          <stop offset="1" stopColor={LOGO.to} />
        </linearGradient>
      </defs>
      <path fill="currentColor" fillRule="evenodd" d={LOGO.letter} />
      <circle {...LOGO.dot} fill={`url(#${id})`} />
    </svg>
  );
}
