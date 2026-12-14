"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { BriefcaseBusiness, GraduationCap, ScrollText } from "lucide-react";
import { useRef } from "react";
import { journey } from "@/content/portfolio";
import type { JourneyKind } from "@/content/types";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/interactive/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICONS: Record<JourneyKind, typeof GraduationCap> = {
  Education: GraduationCap,
  Certification: ScrollText,
  Work: BriefcaseBusiness,
};

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.75", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-28 md:py-36">
      <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="journey-title"
              index="04"
              label="Experience & journey"
              title="From engineering *foundations* to AI systems."
              description="Computer engineering, creative technology and data analytics, now coming together in AI engineering and automation."
            />
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-7 lg:col-start-6">
          {/* Track + animated progress */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[19px] w-px bg-line" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute top-2 bottom-2 left-[19px] w-px origin-top bg-gradient-to-b from-violet via-violet to-cyan"
          />

          {journey.map((item, i) => {
            const Icon = ICONS[item.kind];
            return (
              <li key={`${item.title}-${i}`} className="relative pb-12 pl-16 last:pb-0">
                <span
                  className={cn(
                    "absolute top-0 left-0 flex size-10 items-center justify-center rounded-full border bg-surface",
                    item.current ? "border-[color-mix(in_oklab,var(--violet)_55%,transparent)] text-violet-ink" : "border-line-strong text-ink-2",
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                  {item.current && (
                    <span aria-hidden className="animate-ping-ring absolute inset-0 rounded-full border border-violet" />
                  )}
                </span>

                <Reveal delay={0.04 * i}>
                  <div className="group rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-500 hover:border-line-strong hover:shadow-soft md:p-7">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="label-mono text-muted">{item.kind}</span>
                      {item.current && (
                        <span className="label-mono rounded-full bg-[color-mix(in_oklab,var(--violet)_10%,transparent)] px-2 py-0.5 text-violet-ink">
                          Current
                        </span>
                      )}
                      {item.period && <span className="ml-auto font-mono text-[12px] text-muted">{item.period}</span>}
                    </div>
                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-ink">{item.title}</h3>
                    {item.organization && <p className="mt-1 text-[15px] text-ink-2">{item.organization}</p>}
                    <p className="mt-3 text-[15px] leading-relaxed text-pretty text-muted">{item.description}</p>
                    {item.highlights.length > 0 && (
                      <ul className="mt-4 grid gap-1.5 text-[14px] text-ink-2">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex gap-2">
                            <span aria-hidden className="mt-[8px] size-1 shrink-0 rounded-full bg-violet" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
