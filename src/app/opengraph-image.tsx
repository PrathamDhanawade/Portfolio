import { profile } from "@/content/portfolio";
import { OG_SIZE, renderOg } from "@/lib/og";

export const alt = profile.seo.title;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Portfolio",
    title: profile.name,
    subtitle: "Building intelligence. Automating possibilities.",
  });
}
