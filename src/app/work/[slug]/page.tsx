import { ArrowLeft, ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/interactive/Reveal";
import { SectionLink } from "@/components/layout/SectionLink";
import { buttonVariants } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { StatusBadge, Tag } from "@/components/ui/Tag";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${project.tagline}`,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
    },
  };
}

const TOC = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "architecture", label: "Architecture" },
  { id: "technologies", label: "Technologies" },
  { id: "implementation", label: "Implementation" },
];

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];
  const implementation = project.implementation.filter(Boolean);

  return (
    <article className="relative">
      <div aria-hidden className="bg-blueprint pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <header className="container-page pt-32 md:pt-40">
        <Reveal>
          <SectionLink id="work" className="label-mono group inline-flex items-center gap-2 text-muted transition-colors hover:text-ink">
            <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden />
            All work
          </SectionLink>
        </Reveal>

        <Reveal delay={0.04}>
          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-[12px] text-violet-ink">{project.index}</span>
            <span className="label-mono text-muted">{project.category}</span>
            {project.status && <StatusBadge status={project.status} />}
            {project.year && <span className="font-mono text-[12px] text-muted">{project.year}</span>}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-5 text-[clamp(2.75rem,8vw,6rem)] leading-[0.95] font-semibold tracking-[-0.05em] text-ink">
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted md:text-xl">{project.tagline}</p>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {project.links.repo ? (
              <a href={project.links.repo} target="_blank" rel="noreferrer" className={buttonVariants()}>
                <GitHubIcon className="size-4" /> View repository
              </a>
            ) : project.links.repoPending ? (
              <span className={cn(buttonVariants({ variant: "secondary" }), "pointer-events-none border-dashed text-muted")}>
                <GitHubIcon className="size-4" /> Repository coming soon
              </span>
            ) : null}
            {project.links.demo && (
              <a href={project.links.demo} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "secondary" })}>
                <Globe className="size-4" aria-hidden /> Live demo <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            )}
          </div>
        </Reveal>
      </header>

      <Reveal className="container-page mt-14 md:mt-20" delay={0.1}>
        <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-2/60 p-5 shadow-soft md:p-12">
          <div aria-hidden className="bg-blueprint absolute inset-0 opacity-80" />
          <ProjectPreview kind={project.preview} className="relative mx-auto max-w-4xl" />
        </div>
      </Reveal>

      <div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
        <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-32 grid gap-1 border-l border-line">
            {TOC.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[13.5px] text-muted transition-colors hover:border-violet hover:text-ink">
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-16 lg:col-span-8 lg:col-start-5">
          <Block id="overview" title="Overview">
            <p className="text-xl leading-relaxed tracking-[-0.01em] text-pretty text-ink">{project.overview}</p>
            {project.metrics?.map((m) => (
              <div key={m.label} className="mt-8 flex flex-col gap-2 rounded-2xl border border-[color-mix(in_oklab,var(--violet)_30%,transparent)] bg-surface p-6 sm:flex-row sm:items-center sm:gap-6">
                <span className="label-mono text-muted">{m.label}</span>
                <span className="text-gradient font-mono text-3xl font-semibold tracking-tight">{m.value}</span>
                <span className="text-[14px] leading-snug text-muted sm:ml-auto sm:max-w-[16rem] sm:text-right">{m.note}</span>
              </div>
            ))}
            <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-[14.5px] text-ink-2">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-violet" />
                  {f}
                </li>
              ))}
            </ul>
          </Block>

          <div className="grid gap-6 md:grid-cols-2">
            <Block id="problem" title="Problem" card>
              <p className="leading-relaxed text-pretty text-ink-2">{project.problem}</p>
            </Block>
            <Block id="solution" title="Solution" card accent>
              <p className="leading-relaxed text-pretty text-ink-2">{project.solution}</p>
            </Block>
          </div>

          <Block id="architecture" title="Architecture">
            <ol className="relative grid gap-3">
              <span aria-hidden className="absolute top-5 bottom-5 left-[17px] w-px bg-gradient-to-b from-violet to-cyan opacity-50" />
              {project.architecture.map((step, n) => (
                <li key={step.label} className="relative flex gap-5">
                  <span className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface font-mono text-[11px] text-violet-ink">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 rounded-xl border border-line bg-surface px-5 py-4">
                    <p className="text-[15px] font-semibold tracking-tight text-ink">{step.label}</p>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="technologies" title="Technologies">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <Tag key={s} className="px-3 py-2 text-[12.5px]">
                  {s}
                </Tag>
              ))}
            </div>
          </Block>

          <Block id="implementation" title="Key implementation details">
            <ul className="grid gap-3">
              {implementation.map((d) => (
                <li key={d} className="flex gap-3 text-[15.5px] leading-relaxed text-ink-2">
                  <span aria-hidden className="mt-[10px] h-px w-4 shrink-0 bg-violet" />
                  {d}
                </li>
              ))}
            </ul>
          </Block>

          {project.images && project.images.length > 0 && (
            <div className="grid gap-4">
              {project.images.map((img) => (
                <figure key={img.src} className="overflow-hidden rounded-2xl border border-line bg-surface">
                  <Image src={img.src} alt={img.alt} width={1600} height={1000} sizes="(min-width: 1024px) 66vw, 100vw" className="h-auto w-full" />
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-line">
        <Link
          href={`/work/${next.slug}`}
          data-cursor="Next"
          className="container-page group flex items-center justify-between gap-6 py-14 md:py-20"
        >
          <span>
            <span className="label-mono text-muted">Next project</span>
            <span className="mt-3 block text-[clamp(1.75rem,5vw,3.5rem)] leading-none font-semibold tracking-[-0.04em] text-ink transition-colors group-hover:text-violet-ink">
              {next.title}
            </span>
          </span>
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-line-strong transition-all duration-500 ease-out-expo group-hover:border-ink group-hover:bg-ink group-hover:text-bg">
            <ArrowRight className="size-5" aria-hidden />
          </span>
        </Link>
      </div>
    </article>
  );
}

function Block({
  id,
  title,
  children,
  card,
  accent,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  card?: boolean;
  accent?: boolean;
}) {
  return (
    <Reveal>
      <section
        id={id}
        aria-labelledby={`${id}-h`}
        className={cn(
          "scroll-mt-32",
          card && "h-full rounded-2xl border border-line bg-surface p-6 md:p-7",
          accent && "border-[color-mix(in_oklab,var(--violet)_30%,transparent)]",
        )}
      >
        <h2 id={`${id}-h`} className="label-mono mb-5 flex items-center gap-3 text-muted">
          <span aria-hidden className="h-px w-6 bg-line-strong" />
          {title}
        </h2>
        {children}
      </section>
    </Reveal>
  );
}
