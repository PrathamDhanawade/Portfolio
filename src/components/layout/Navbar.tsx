"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Command, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { profile } from "@/content/portfolio";
import { openPalette } from "@/lib/events";
import { isMac, useIsClient } from "@/lib/hooks";
import { getScrollTarget, subscribeScrollTarget } from "@/lib/scroll";
import { cn, SECTIONS } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { GlassPane } from "@/components/ui/Glass";
import { Logo } from "@/components/ui/Logo";
import { GlassLens } from "@/components/liquid-glass/glass-lens";
import { useGlassReady } from "@/lib/glass";
import { SectionLink } from "./SectionLink";
import { ThemeToggle } from "./ThemeToggle";

/**
 * The section under the reading line (47.5% down the viewport). An observer watching a thin band
 * at that line says when a section edge crosses it; the sections are then measured, so the answer
 * comes from where the page is, not from the order events arrive in (that goes wrong when the page
 * scrolls fast). Nothing runs on ordinary scroll frames.
 */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const measure = () => {
      const line = window.innerHeight * 0.475;
      const hit = els.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= line && r.bottom > line;
      });
      setActive(hit?.id ?? null);
    };
    const io = new IntersectionObserver(measure, { rootMargin: "-47.5% 0px -52.5% 0px" });
    els.forEach((el) => io.observe(el));
    window.addEventListener("resize", measure);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [enabled]);
  return enabled ? active : null;
}

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const passing = useActiveSection(onHome);
  // While a click scrolls the page, show where it is going, not each section it passes:
  // the glass then travels once, straight to the destination.
  const heading = useSyncExternalStore(subscribeScrollTarget, getScrollTarget, () => null);
  const active = onHome && heading ? heading : passing;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const client = useIsClient();
  const mac = client && isMac();
  const glassReady = useGlassReady();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <nav
        aria-label="Main"
        data-glass-skip=""
        className="relative isolate mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3 md:px-4"
      >
        <AnimatePresence>
          {scrolled && (
            <motion.div
              className="glass absolute inset-0 -z-10 rounded-[inherit]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            />
          )}
        </AnimatePresence>
        <SectionLink id="top" className="group flex items-center gap-2.5 rounded-lg" aria-label={`${profile.name} — home`}>
          <span className="flex size-8 items-center justify-center rounded-lg border border-line-strong bg-surface shadow-soft transition-transform duration-500 ease-out-expo group-hover:rotate-[-8deg]">
            <Logo className="size-[22px]" />
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">{profile.name}</span>
        </SectionLink>

        {/* The active section's pill is a liquid glass lens: it travels as you scroll or click. */}
        <ul data-glass-host="" className="relative isolate hidden items-center gap-0.5 rounded-full bg-ink/[0.045] p-1 lg:flex">
          <GlassLens value={active} orientation="horizontal" disabled={!glassReady} />
          {SECTIONS.map((s) => {
            const current = active === s.id;
            return (
              <li key={s.id}>
                <SectionLink
                  id={s.id}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "group/nav relative flex h-8 items-center rounded-full px-3.5 text-[13px] transition-colors duration-200 select-none [[data-glass-moving]_&]:transition-none",
                    current ? "text-ink [[data-glass-traveling]_&]:text-muted" : "text-muted hover:text-ink",
                  )}
                >
                  {/* What the lens slides between. Hidden from assistive tech: the link is what they read. */}
                  <span aria-hidden role="tab" className="absolute inset-0 rounded-full">
                    {current && (
                      <span
                        data-glass-highlight=""
                        className="absolute inset-0 rounded-full bg-surface shadow-soft [[data-glass-moving]_&]:opacity-0"
                      />
                    )}
                  </span>
                  {/* Clicks pass through the label to the layer above, then bubble up to the link. */}
                  <span className="pointer-events-none relative z-20">{s.label}</span>
                </SectionLink>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={openPalette}
            className="hidden h-8 items-center gap-2 rounded-full border border-line bg-surface/70 pr-1.5 pl-3 text-[12px] text-muted transition-colors hover:border-line-strong hover:text-ink sm:inline-flex"
            aria-label="Open command palette"
          >
            Search
            <kbd className="inline-flex items-center gap-0.5 rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-ink-2">
              {mac ? <Command className="size-2.5" aria-hidden /> : "Ctrl"}
              <span>K</span>
            </kbd>
          </button>
          <ThemeToggle />
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="inline-flex size-9 items-center justify-center rounded-full text-ink-2 hover:bg-surface-2 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-4" aria-hidden />
              </button>
            </Dialog.Trigger>
            <AnimatePresence>
              {open && (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild>
                    <motion.div
                      className="fixed inset-0 z-[60] bg-bg/60 backdrop-blur-sm"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  </Dialog.Overlay>
                  <Dialog.Content asChild>
                    <motion.div
                      data-glass-skip=""
                      className="fixed inset-x-3 top-3 isolate z-[61] rounded-2xl p-3"
                      initial={{ opacity: 0, y: -12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <GlassPane tint={0.8} blur={10} />
                      <div className="flex items-center justify-between px-2 pb-2">
                        <Dialog.Title className="label-mono text-muted">Navigate</Dialog.Title>
                        <Dialog.Description className="sr-only">Site sections and links</Dialog.Description>
                        <Dialog.Close asChild>
                          <button
                            type="button"
                            className="inline-flex size-9 items-center justify-center rounded-full hover:bg-surface-2"
                            aria-label="Close menu"
                          >
                            <X className="size-4" aria-hidden />
                          </button>
                        </Dialog.Close>
                      </div>
                      <ul className="grid gap-0.5">
                        {SECTIONS.map((s, i) => (
                          <li key={s.id}>
                            <SectionLink
                              id={s.id}
                              onNavigate={() => setOpen(false)}
                              className="flex items-baseline justify-between rounded-xl px-3 py-3 text-2xl font-medium tracking-tight hover:bg-surface-2"
                            >
                              {s.label}
                              <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                            </SectionLink>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-2 flex items-center gap-2 border-t border-line px-2 pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            openPalette();
                          }}
                          className="label-mono rounded-full border border-line px-3 py-2 text-ink-2"
                        >
                          Command palette
                        </button>
                        {profile.socials.github && (
                          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="ml-auto inline-flex size-9 items-center justify-center rounded-full hover:bg-surface-2">
                            <GitHubIcon className="size-4" />
                          </a>
                        )}
                        {profile.socials.linkedin && (
                          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="inline-flex size-9 items-center justify-center rounded-full hover:bg-surface-2">
                            <LinkedInIcon className="size-4" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              )}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
