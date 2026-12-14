import { projects } from "@/content/portfolio";
import { Reveal } from "@/components/interactive/Reveal";
import { FeaturedProjectCard, ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Work() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-28 md:py-36">
      <div className="container-page">
        <SectionHeading
          id="work-title"
          index="02"
          label="Selected work"
          title="Ideas turned into *working* systems."
          description="A selection of what I've built across AI engineering, automation, computer vision and analytics. Open any project for the full breakdown."
        />

        <div className="mt-14 grid gap-5 md:mt-20">
          {featured.map((p) => (
            <Reveal key={p.slug}>
              <FeaturedProjectCard project={p} />
            </Reveal>
          ))}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={0.06 * i} className="flex">
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
