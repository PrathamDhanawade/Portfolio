"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { lazy, Suspense } from "react";
import { useGlassControlsReady } from "@/lib/glass";
import { useIsClient } from "@/lib/hooks";
import { cn } from "@/lib/utils";

// Liquid Glass UI's switch (MIT, github.com/bilalgursen/liquid-glass). Its code and renderer load
// only once the glass is ready to draw; meanwhile the plain switch, which works the same, shows.
const GlassSwitch = lazy(() => import("@/components/liquid-glass/controls/Switch").then((m) => ({ default: m.Switch })));

/**
 * Accent of the track while on: a colour, or "top|…|bottom" for a gradient (not a CSS variable).
 * Dark: a periwinkle blue that holds over the upper half, deepening to violet at the bottom.
 */
const ACCENT = { light: "#6d4aff", dark: "#8fa2ff|#7b8cff|#5a3fc4" };
const css = (accent: string) => (accent.includes("|") ? `linear-gradient(180deg, ${accent.split("|").join(", ")})` : accent);

/**
 * The look before the glass is ready, and for good where it can't run: the same size and
 * colours as the glass switch, so nothing moves when one replaces the other.
 */
function PlainSwitch({ on, onToggle }: { on: boolean; onToggle?: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Dark mode"
      onClick={onToggle}
      className="relative h-[22px] w-[50px] shrink-0 cursor-pointer rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]"
      style={{ background: on ? css(ACCENT.dark) : "#c6c5c9" }}
    >
      <span
        aria-hidden
        className="absolute top-[1.5px] left-[1.5px] h-[19px] w-[30px] rounded-full bg-white shadow-[0_2px_6px_rgb(0_0_0/0.18)] transition-transform duration-300 ease-out-expo"
        style={{ transform: on ? "translateX(17px)" : "none" }}
      />
    </button>
  );
}

/**
 * The sun and moon sit in the track; the knob covers the current mode's, so the one showing is
 * where the switch goes. Drawn over the switch, never under the knob, and ignored by the pointer.
 */
function Signs({ dark }: { dark: boolean }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-10">
      <Sun
        className={cn("absolute top-1/2 left-[5px] size-2.5 -translate-y-1/2 text-white transition-opacity duration-300", dark ? "opacity-100 delay-150" : "opacity-0")}
      />
      <Moon
        className={cn("absolute top-1/2 right-[5px] size-2.5 -translate-y-1/2 text-[#3a3d45] transition-opacity duration-300", dark ? "opacity-0" : "opacity-100 delay-150")}
      />
    </span>
  );
}

/** Light / dark switch with the two signs inside its track. */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsClient();
  const ready = useGlassControlsReady();
  const dark = mounted && resolvedTheme === "dark";
  const set = (next: boolean) => setTheme(next ? "dark" : "light");

  return (
    <div className={cn("relative flex items-center", className)}>
      {!mounted ? (
        <span aria-hidden className="block h-[22px] w-[50px] rounded-full bg-[#c6c5c9]" />
      ) : ready ? (
        // The kit's switch labels itself; the label is kept for screen readers only.
        <Suspense fallback={<PlainSwitch on={dark} onToggle={() => set(!dark)} />}>
          <div className="flex [&_label]:sr-only">
            <GlassSwitch checked={dark} onChange={set} label="Dark mode" color={dark ? ACCENT.dark : ACCENT.light} size="sm" />
          </div>
        </Suspense>
      ) : (
        <PlainSwitch on={dark} onToggle={() => set(!dark)} />
      )}
      {mounted && <Signs dark={dark} />}
    </div>
  );
}
