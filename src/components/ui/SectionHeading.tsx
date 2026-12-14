import { AccentText } from "./AccentText";
import { Reveal } from "@/components/interactive/Reveal";
import { cn } from "@/lib/utils";

interface Props {
  index: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
  id?: string;
}

/** `[02] — Selected work` label + large heading, used by every section. */
export function SectionHeading({ index, label, title, description, className, id }: Props) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal>
        <p className="label-mono flex items-center gap-3 text-muted">
          <span className="text-violet-ink">[{index}]</span>
          <span aria-hidden className="h-px w-8 bg-line-strong" />
          {label}
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2
          id={id}
          className="mt-5 text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-ink"
        >
          <AccentText text={title} gradient />
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted md:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
