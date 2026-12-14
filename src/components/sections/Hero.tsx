"use client";

import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { ArrowDown, ArrowRight, Command } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { profile } from "@/content/portfolio";
import { openPalette } from "@/lib/events";
import { isMac, useIsClient } from "@/lib/hooks";
import { useIntroDone } from "@/lib/intro";
import { scrollToId } from "@/lib/scroll";
import { parseAccent } from "@/lib/utils";
import { Magnetic } from "@/components/interactive/Magnetic";
import { buttonVariants } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";

const ContextCore = dynamic(() => import("@/components/visuals/ContextCore"), {
  ssr: false,
  loading: () => null,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const line: Variants = {
  hidden: { y: "130%" },
  show: { y: "0%", transition: { duration: 1, ease: EASE } },
};
const fade: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/** "Building *Intelligence.*" → ["Building", "*Intelligence.*"]: one word per line. */
const headlineLines = profile.headline.flatMap((sentence) => sentence.match(/\*[^*]+\*|\S+/g) ?? []);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  const client = useIsClient();
  const mac = client && isMac();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const state = ready ? "show" : "hidden";

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Backdrop: blueprint grid fading out from the core, plus a soft tint */}
      <div
        aria-hidden
        className="bg-blueprint pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_45%,black,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] -z-10 h-[42rem] w-[42rem] rounded-full opacity-60 blur-3xl [background:radial-gradient(closest-side,color-mix(in_oklab,var(--violet)_18%,transparent),transparent)] dark:opacity-80"
      />

      <div className="container-page relative grid min-h-[100svh] grid-rows-[1fr_auto] pt-28 pb-8 md:pt-32">
        {/* Visual */}
        <motion.div
          style={{ y: visualY, scale: visualScale, opacity: visualOpacity }}
          className="pointer-events-none absolute top-16 right-[-38%] -z-10 h-[26rem] w-[26rem] opacity-60 sm:right-[-20%] sm:h-[32rem] sm:w-[32rem] lg:top-1/2 lg:right-[-6%] lg:h-[min(46rem,82vh)] lg:w-[58%] lg:-translate-y-1/2 lg:opacity-100"
        >
          <motion.div
            className="size-full"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 1.6, ease: EASE, delay: 0.15 }}
          >
            <ContextCore className="size-full [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_78%)]" />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: textY }}
          variants={container}
          initial="hidden"
          animate={state}
          className="relative z-10 flex flex-col justify-center"
        >
          <motion.div variants={fade} className="flex flex-wrap items-center gap-3">
            <span className="glass inline-flex items-center gap-2 rounded-full border border-line py-1.5 pr-3.5 pl-2.5 text-[12.5px] text-ink-2 shadow-soft">
              <span className="relative flex size-2">
                {profile.availability.open && (
                  <span className="animate-ping-soft absolute inset-0 rounded-full bg-emerald-500" />
                )}
                <span
                  className={`relative size-2 rounded-full ${profile.availability.open ? "bg-emerald-500" : "bg-muted"}`}
                />
              </span>
              {profile.availability.label}
            </span>
          </motion.div>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(3rem,9.2vw,5.75rem)] leading-[0.92] font-semibold tracking-[-0.055em] text-ink md:mt-9"
          >
            <span className="sr-only">{profile.headline.map((h) => h.replace(/\*/g, "")).join(" ")}</span>
            <span aria-hidden className="block">
              {headlineLines.map((l, i) => (
                <span key={i} className="-mb-[0.16em] block overflow-hidden pb-[0.22em]">
                  <motion.span variants={line} className="block will-change-transform">
                    {parseAccent(l).map((part, j) =>
                      part.accent ? (
                        <span key={j} className="text-gradient pr-[0.06em] font-serif font-normal tracking-[-0.025em] italic">
                          {part.text}
                        </span>
                      ) : (
                        <span key={j}>{part.text}</span>
                      ),
                    )}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p variants={fade} className="label-mono mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-ink-2">
            {profile.roles.map((r, i) => (
              <span key={r} className="inline-flex items-center gap-2.5">
                {i > 0 && (
                  <span aria-hidden className="text-violet">
                    /
                  </span>
                )}
                {r}
              </span>
            ))}
          </motion.p>

          <motion.p
            variants={fade}
            className="mt-5 max-w-[34rem] text-[16.5px] leading-relaxed text-pretty text-muted md:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div variants={fade} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <button type="button" onClick={() => scrollToId("work")} className={buttonVariants({ size: "lg" })}>
                View my work
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
              </button>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToId("contact")}
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                Let&apos;s connect
              </button>
            </Magnetic>
            <span aria-hidden className="mx-1 hidden h-6 w-px bg-line-strong sm:block" />
            <SocialLinks />
          </motion.div>
        </motion.div>

        {/* Bottom meta bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="relative z-10 mt-12 flex items-center justify-between border-t border-line pt-5"
        >
          <button
            type="button"
            onClick={() => scrollToId("about")}
            className="label-mono group inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
          >
            <ArrowDown className="size-3.5 transition-transform duration-500 group-hover:translate-y-0.5" aria-hidden />
            Scroll to explore
          </button>
          <button
            type="button"
            onClick={openPalette}
            className="label-mono hidden items-center gap-2 text-muted transition-colors hover:text-ink sm:inline-flex"
          >
            Press
            <kbd className="inline-flex items-center gap-0.5 rounded border border-line bg-surface px-1.5 py-0.5 text-[10px] text-ink-2 normal-case">
              {mac ? <Command className="size-2.5" aria-hidden /> : "Ctrl"} K
            </kbd>
            to navigate
          </button>
        </motion.div>
      </div>
    </section>
  );
}
