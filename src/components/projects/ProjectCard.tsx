"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";
import { GlassOrb } from "@/components/ui/Glass";
import { StatusBadge, Tag } from "@/components/ui/Tag";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";

/** Pointer-following spotlight, written straight to CSS variables (no re-renders). */
const spotlight = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const SPOT =
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100 before:[background:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_oklab,var(--violet)_9%,transparent),transparent_70%)]";

export function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="View"
      onPointerMove={spotlight}
      className={cn(
        "group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-surface shadow-soft transition-[border-color,box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-line-strong hover:shadow-lift lg:grid-cols-12",
        SPOT,
      )}
    >
      <div className="relative flex flex-col p-6 md:p-9 lg:col-span-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[12px] text-violet-ink">{project.index}</span>
          {project.status && <StatusBadge status={project.status} />}
        </div>
        <p className="label-mono mt-8 text-muted">{project.category}</p>
        <h3 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] leading-none font-semibold tracking-[-0.04em] text-ink">
          {project.title}
        </h3>
        <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-pretty text-muted">{project.summary}</p>

        {project.metrics?.map((m) => (
          <div key={m.label} className="mt-7 rounded-xl border border-line bg-bg/60 px-4 py-3">
            <div className="flex items-baseline gap-3">
              <span className="label-mono shrink-0 text-muted">{m.label}</span>
              <span className="text-gradient font-mono text-[17px] font-semibold tracking-tight whitespace-nowrap">{m.value}</span>
            </div>
            <p className="mt-1 text-[12.5px] leading-snug text-muted">{m.note}</p>
          </div>
        ))}

        <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2 text-[13.5px] text-ink-2">
          {project.features.slice(0, 6).map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span aria-hidden className="mt-[7px] size-1 shrink-0 rounded-full bg-violet" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-1.5 lg:mt-auto lg:pt-10">
          {project.stack.slice(0, 7).map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
        <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
          Read case study
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>

      <div className="relative border-t border-line bg-surface-2/60 p-4 md:p-8 lg:col-span-7 lg:border-t-0 lg:border-l">
        <div data-glass-backdrop="" className="absolute inset-0">
          <div aria-hidden className="bg-blueprint absolute inset-0 opacity-80" />
          <GlassOrb trigger=".group" className="absolute top-5 right-5 size-11">
            <ArrowUpRight className="size-[18px]" />
          </GlassOrb>
        </div>
        <div className="relative flex h-full items-center">
          <ProjectPreview kind={project.preview} className="w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.015]" />
        </div>
      </div>
    </Link>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="View"
      onPointerMove={spotlight}
      className={cn(
        "group relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-soft transition-[border-color,box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-line-strong hover:shadow-lift",
        SPOT,
      )}
    >
      <div className="relative border-b border-line bg-surface-2/60 p-5">
        <div data-glass-backdrop="" className="absolute inset-0 z-10">
          <div aria-hidden className="bg-blueprint absolute inset-0 -z-10 opacity-80" />
          <GlassOrb trigger=".group" className="absolute top-4 right-4 size-10">
            <ArrowUpRight className="size-4" />
          </GlassOrb>
        </div>
        <ProjectPreview kind={project.preview} className="relative transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]" />
      </div>
      <div className="relative flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[12px] text-violet-ink">{project.index}</span>
          {project.status && <StatusBadge status={project.status} />}
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-ink">{project.title}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-pretty text-muted">{project.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-1.5 pt-0 md:mt-auto md:pt-6">
          {project.stack.slice(0, 4).map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
