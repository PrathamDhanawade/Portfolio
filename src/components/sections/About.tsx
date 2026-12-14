import { about } from "@/content/portfolio";
import { Reveal } from "@/components/interactive/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkflowDiagram } from "@/components/visuals/WorkflowDiagram";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-36">
      <div className="container-page">
        <SectionHeading id="about-title" index="01" label="About" title={about.title} />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xl leading-[1.5] tracking-[-0.01em] text-pretty text-ink md:text-[1.375rem]">
                {about.paragraphs[0]}
              </p>
            </Reveal>
            {about.paragraphs.slice(1).map((p, i) => (
              <Reveal key={p} delay={0.05 * (i + 1)}>
                <p className="mt-5 text-base leading-relaxed text-pretty text-muted md:text-[17px]">{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <dl className="mt-10 grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-surface">
                {about.facts.map((f, i) => (
                  <div
                    key={f.label}
                    className={`p-4 ${i % 2 === 0 ? "border-r border-line" : ""} ${i < about.facts.length - 2 ? "border-b border-line" : ""}`}
                  >
                    <dt className="label-mono text-muted">{f.label}</dt>
                    <dd className="mt-1.5 text-[14px] font-medium tracking-tight text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={0.05}>
            <figure className="relative overflow-hidden rounded-2xl border border-line bg-surface-2/50 p-4 md:p-6">
              <div aria-hidden className="bg-blueprint pointer-events-none absolute inset-0 opacity-70" />
              <figcaption className="label-mono relative flex items-center justify-between text-muted">
                <span>fig. 01 — complex → simple</span>
                <span className="hidden sm:inline">scroll</span>
              </figcaption>
              <div className="relative mt-4">
                <WorkflowDiagram />
              </div>
            </figure>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-5">
          {about.principles.map((p, i) => (
            <li key={p.title} className="group relative bg-bg p-6 transition-colors duration-500 hover:bg-surface">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-violet to-cyan transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
              />
              <Reveal delay={0.04 * i}>
                <span className="font-mono text-[11px] text-violet-ink">0{i + 1}</span>
                <h3 className="mt-6 text-[15px] font-semibold tracking-tight text-ink">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
