import { getProject, projects } from "@/content/portfolio";
import { OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Project case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderOg({
    eyebrow: project ? `Project ${project.index} · ${project.category}` : "Project",
    title: project?.title ?? "Project",
    subtitle: project?.tagline ?? "",
  });
}
