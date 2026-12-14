"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { projectsUsing, skills } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassLens } from "@/components/liquid-glass/glass-lens";
import { useGlassReady } from "@/lib/glass";
import { useMediaQuery } from "@/lib/hooks";
import { Reveal } from "@/components/interactive/Reveal";

export function Expertise() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const category = skills[active];
  // The lens needs a fixed track; on small screens the tabs scroll sideways instead.
  const stacked = useMediaQuery("(min-width: 64rem)");
  const glassReady = useGlassReady();

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | null = null;
    if (e.key in keys) next = (active + keys[e.key] + skills.length) % skills.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = skills.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative py-28 md:py-36">
      <div className="container-page">
        <SectionHeading
          id="expertise-title"
          index="03"
          label="Technical expertise"
          title="The *toolkit* behind the work."
          description="Grouped by how I use it. Where a tool appears in a featured project, you can jump straight to it."
        />

        <Reveal className="mt-14 grid grid-cols-1 gap-6 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <div
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            data-glass-host=""
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-1 lg:self-start lg:overflow-visible lg:rounded-[20px] lg:bg-ink/[0.045] lg:p-1.5"
          >
            <GlassLens value={active} orientation="vertical" disabled={!stacked || !glassReady} />
            {skills.map((c, i) => {
              const selected = i === active;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${c.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group relative flex shrink-0 cursor-pointer items-center gap-4 rounded-[14px] px-4 py-3 text-left transition-colors duration-300 select-none lg:py-4",
                    !selected && "hover:bg-surface/50",
                  )}
                >
                  {selected && (
                    <span
                      aria-hidden
                      data-glass-highlight=""
                      className="absolute inset-0 rounded-[14px] bg-surface shadow-soft max-lg:border max-lg:border-line-strong [[data-glass-moving]_&]:opacity-0"
                    />
                  )}
                  <span className={cn("relative z-20 font-mono text-[11px]", selected ? "text-violet-ink" : "text-muted")}>0{i + 1}</span>
                  <span className={cn("relative z-20 text-[14.5px] font-medium tracking-tight whitespace-nowrap", selected ? "text-ink" : "text-ink-2")}>
                    {c.title}
                  </span>
                  <span className="relative z-20 ml-auto hidden font-mono text-[11px] text-muted lg:inline">{c.skills.length}</span>
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[22rem] overflow-hidden rounded-2xl border border-line bg-surface p-6 md:p-9 lg:col-span-8">
            <div aria-hidden className="bg-blueprint absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={category.id}
                role="tabpanel"
                id={`panel-${category.id}`}
                aria-labelledby={`tab-${category.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <p className="label-mono text-muted">{category.title}</p>
                <p className="mt-3 max-w-lg text-lg leading-snug tracking-tight text-ink md:text-xl">{category.description}</p>

                <motion.ul
                  className="mt-9 flex flex-wrap gap-2.5"
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.035 } } }}
                >
                  {category.skills.map((s) => {
                    const used = projectsUsing(s);
                    return (
                      <motion.li
                        key={s}
                        variants={{
                          hidden: { opacity: 0, y: 10, scale: 0.96 },
                          show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
                        }}
                        whileHover={{ y: -2 }}
                        className="group/tag rounded-xl border border-line bg-bg px-4 py-2.5 transition-colors duration-300 hover:border-[color-mix(in_oklab,var(--violet)_40%,transparent)] hover:bg-surface"
                      >
                        <span className="text-[14.5px] font-medium tracking-tight text-ink">{s}</span>
                        {used.length > 0 && (
                          <span className="mt-1.5 flex items-center gap-1 font-mono text-[10.5px] text-muted">
                            <span className="mr-0.5">used in</span>
                            {used.map((p) => (
                              <Link
                                key={p.slug}
                                href={`/work/${p.slug}`}
                                title={p.title}
                                aria-label={`${s} is used in ${p.title}`}
                                className="rounded border border-line px-1 py-px text-violet-ink transition-colors hover:border-violet hover:bg-[color-mix(in_oklab,var(--violet)_10%,transparent)]"
                              >
                                {p.index}
                              </Link>
                            ))}
                          </span>
                        )}
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
