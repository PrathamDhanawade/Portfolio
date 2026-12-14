import { Reveal } from "@/components/interactive/Reveal";
import { Terminal } from "@/components/interactive/Terminal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const HINTS = [
  ["projects", "list everything I've built"],
  ["project contextos", "dig into one project"],
  ["goto contact", "jump anywhere on the page"],
  ["theme dark", "switch the colour theme"],
];

export function TerminalSection() {
  return (
    <section id="terminal" aria-labelledby="terminal-title" className="relative py-28 md:py-36">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-4">
          <SectionHeading
            id="terminal-title"
            index="05"
            label="Explorer"
            title="Prefer the *command line?*"
            description="Explore the whole portfolio from a terminal. It reads the same data as the rest of the site."
          />
          <Reveal delay={0.1}>
            <dl className="mt-10 grid gap-3 font-mono text-[12.5px]">
              {HINTS.map(([cmd, desc]) => (
                <div key={cmd} className="flex flex-wrap items-baseline gap-x-3">
                  <dt className="text-violet-ink">{cmd}</dt>
                  <dd className="text-muted">{desc}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal className="min-w-0 lg:col-span-8" delay={0.05}>
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
