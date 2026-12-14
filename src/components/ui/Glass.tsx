"use client";

import Link from "next/link";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { GlassLayer, type GlassOptics } from "@/components/liquid-glass/glass-layer";
import { useGlassReady } from "@/lib/glass";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonVariants } from "./Button";

/**
 * The site's wrappers around Liquid Glass (MIT, github.com/bilalgursen/liquid-glass).
 * Customise here, not in components/liquid-glass (see NOTICE.md there). Until the glass is
 * ready, and without WebGL2, every surface keeps its plain CSS look.
 */

/** Softer shading than the kit's default, so clear glass stays bright on an off-white page. */
const CLEAR: GlassOptics = { inner: 0.45, fresnel: 0.6, saturation: 1.4, shadow: 0.7 };
/** A hairline rim, so frosted glass has an edge on a light page too. */
const PANE: GlassOptics = { borderColor: "#2a1a78", borderAlpha: 0.13, borderWidth: 1, dark: { borderColor: "#ffffff", borderAlpha: 0.24 } };

/**
 * What a button or orb pictures behind itself: the nearest marked ancestor, else the page. Mark a
 * small box around glass that sits in an animated area, or it pictures the page on every scroll.
 */
const BACKDROP = "[data-glass-backdrop]";

type GlassButtonProps = ButtonVariants & { className?: string; children: React.ReactNode } & (
    | ({ href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">)
    | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  );

/** A button, or a link when `href` is set. `primary` is solid tinted glass, the rest is clear. */
export function GlassButton({ variant = "primary", size, className, children, ...props }: GlassButtonProps) {
  const ready = useGlassReady();
  const shared = {
    "data-glass-host": "",
    className: cn(buttonVariants({ variant, size }), className),
  };
  const content = (
    <>
      {/* Must stay the first child of the host. */}
      <GlassLayer material={variant === "primary" ? "tinted" : "clear"} tint={0.55} backdrop={BACKDROP} disabled={!ready} optics={variant === "primary" ? undefined : CLEAR} />
      {children}
    </>
  );
  if (props.href !== undefined) {
    if (props.href.startsWith("/")) {
      return (
        <Link {...props} {...shared}>
          {content}
        </Link>
      );
    }
    return (
      <a {...props} {...shared}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" {...props} {...shared}>
      {content}
    </button>
  );
}

/**
 * Frosted glass behind a surface's content. The parent needs `relative isolate` and
 * `data-glass-skip`, so the glass doesn't picture the surface's own content behind itself.
 *
 * Not for bars that stay on screen while the page scrolls: the glass would picture the page
 * again on every frame. Those use the CSS `glass` utility, which the browser composites.
 */
export function GlassPane({ className, tint, blur = 5 }: { className?: string; tint?: number; blur?: number }) {
  const ready = useGlassReady();
  const shape = "pointer-events-none absolute inset-0 -z-10 rounded-[inherit]";
  if (!ready) return <div aria-hidden className={cn("glass", shape, className)} />;
  return (
    <GlassCard
      aria-hidden
      tint={tint}
      blur={blur}
      optics={PANE}
      className={cn(shape, "[&>span]:shadow-soft!", className)}
    />
  );
}

/** Small round glass arrow on a project card; it answers the whole card's hover. */
export function GlassOrb({ className, trigger, children }: { className?: string; trigger?: string; children: React.ReactNode }) {
  const ready = useGlassReady();
  return (
    <span
      aria-hidden
      data-glass-host=""
      className={cn("inline-flex items-center justify-center rounded-full border border-line bg-glass text-ink", className)}
    >
      <GlassLayer tint={0.45} backdrop={BACKDROP} disabled={!ready} optics={CLEAR} trigger={trigger} pull={false} />
      {children}
    </span>
  );
}
