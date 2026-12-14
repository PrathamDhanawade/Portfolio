"use client";

import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { about, journey, profile, projects, skills } from "@/content/portfolio";
import { EVENTS } from "@/lib/events";
import { scrollToId } from "@/lib/scroll";
import { SECTIONS } from "@/lib/utils";

type LineKind = "in" | "out" | "err" | "sys";
type Line = { id: number; kind: LineKind; node: ReactNode };

const COMMANDS: { name: string; usage?: string; desc: string }[] = [
  { name: "help", desc: "List available commands" },
  { name: "about", desc: "Who I am and what I build" },
  { name: "whoami", desc: "The short version" },
  { name: "projects", desc: "List featured projects" },
  { name: "project", usage: "project <name|number>", desc: "Details for one project" },
  { name: "open", usage: "open <name|number>", desc: "Open a project's case study" },
  { name: "skills", desc: "Technical expertise by category" },
  { name: "experience", desc: "Education and work journey" },
  { name: "contact", desc: "How to reach me" },
  { name: "goto", usage: "goto <section>", desc: "Scroll to a section" },
  { name: "theme", usage: "theme [light|dark]", desc: "Switch colour theme" },
  { name: "history", desc: "Show command history" },
  { name: "clear", desc: "Clear the terminal" },
];

const SUGGESTED = ["help", "about", "projects", "skills", "experience", "contact"];

const findProject = (q: string) => {
  const s = q.trim().toLowerCase();
  if (!s) return undefined;
  return projects.find(
    (p) =>
      p.slug === s ||
      p.index === s.padStart(2, "0") ||
      p.title.toLowerCase() === s ||
      p.slug.startsWith(s) ||
      p.title.toLowerCase().startsWith(s),
  );
};

const Accent = ({ children }: { children: ReactNode }) => <span className="text-violet-ink">{children}</span>;
const Dim = ({ children }: { children: ReactNode }) => <span className="text-muted">{children}</span>;
const Heading = ({ children }: { children: ReactNode }) => (
  <div className="mt-1 text-[11px] tracking-[0.08em] text-cyan-ink uppercase">{children}</div>
);

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noreferrer"
      className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-violet"
    >
      {children}
    </a>
  );
}

export function Terminal() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const [lines, setLines] = useState<Line[]>(() => [
    {
      id: -1,
      kind: "sys",
      node: (
        <>
          <div>
            Welcome to <Accent>{profile.name.toLowerCase().replace(" ", "-")}.sh</Accent> — an interactive way to explore this
            portfolio.
          </div>
          <div>
            <Dim>Type</Dim> <Accent>help</Accent> <Dim>to see what you can do, or tap a command below.</Dim>
          </div>
        </>
      ),
    },
  ]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [lines]);

  useEffect(() => {
    const onFocus = () => {
      scrollToId("terminal");
      window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener(EVENTS.focusTerminal, onFocus);
    return () => window.removeEventListener(EVENTS.focusTerminal, onFocus);
  }, []);

  const push = (...items: Omit<Line, "id">[]) =>
    setLines((prev) => [...prev, ...items.map((l) => ({ ...l, id: idRef.current++ }))]);

  const run = (raw: string) => {
    const input = raw.trim();
    const echo = {
      kind: "in" as const,
      node: (
        <>
          <span className="text-violet-ink">❯</span> {input}
        </>
      ),
    };
    if (!input) {
      push(echo);
      return;
    }
    setHistory((h) => [...h, input]);
    setCursor(null);

    const [cmd, ...args] = input.split(/\s+/);
    const arg = args.join(" ");
    const out = (node: ReactNode) => push(echo, { kind: "out", node });
    const err = (node: ReactNode) => push(echo, { kind: "err", node });

    switch (cmd.toLowerCase()) {
      case "help":
        return out(
          <div className="grid gap-0.5">
            {COMMANDS.map((c) => (
              <div key={c.name} className="grid grid-cols-[minmax(0,11rem)_1fr] gap-3 max-sm:grid-cols-1 max-sm:gap-0">
                <Accent>{c.usage ?? c.name}</Accent>
                <Dim>{c.desc}</Dim>
              </div>
            ))}
            <div className="mt-2">
              <Dim>Tips: ↑/↓ for history · Tab to autocomplete · Ctrl+L to clear</Dim>
            </div>
          </div>,
        );
      case "about":
        return out(
          <div className="grid gap-2">
            <div>{profile.intro}</div>
            {about.paragraphs.map((p) => (
              <div key={p} className="text-ink-2">
                {p}
              </div>
            ))}
          </div>,
        );
      case "whoami":
        return out(
          <>
            <Accent>{profile.name}</Accent> <Dim>—</Dim> {profile.roles.join(" / ")}
          </>,
        );
      case "projects":
      case "ls":
        return out(
          <div className="grid gap-1">
            {projects.map((p) => (
              <div key={p.slug} className="grid grid-cols-[2.5rem_minmax(0,14rem)_1fr] gap-2 max-sm:grid-cols-[2.5rem_1fr]">
                <Dim>{p.index}</Dim>
                <Accent>{p.slug}</Accent>
                <span className="text-ink-2 max-sm:col-start-2">{p.tagline}</span>
              </div>
            ))}
            <div className="mt-1">
              <Dim>
                Try <Accent>project contextos</Accent> or <Accent>open 01</Accent>
              </Dim>
            </div>
          </div>,
        );
      case "project":
      case "cat": {
        const p = findProject(arg);
        if (!p) return err(<>Project not found. Run <Accent>projects</Accent> to list them.</>);
        return out(
          <div className="grid gap-1.5">
            <div>
              <Dim>{p.index}</Dim> <span className="font-semibold text-ink">{p.title}</span> <Dim>· {p.category}</Dim>
            </div>
            <div className="text-ink-2">{p.summary}</div>
            <Heading>Stack</Heading>
            <div className="text-ink-2">{p.stack.join(" · ")}</div>
            <Heading>Features</Heading>
            <div className="text-ink-2">{p.features.map((f) => `• ${f}`).join("   ")}</div>
            {p.metrics?.map((m) => (
              <div key={m.label}>
                <Heading>Result</Heading>
                <div className="text-ink-2">
                  {m.label}: <Accent>{m.value}</Accent> <Dim>({m.note})</Dim>
                </div>
              </div>
            ))}
            {p.links.repo && (
              <div>
                <Dim>repo </Dim>
                <ExtLink href={p.links.repo}>{p.links.repo.replace(/^https?:\/\//, "")}</ExtLink>
              </div>
            )}
            <div className="mt-1">
              <Dim>
                Run <Accent>open {p.slug}</Accent> for the full case study.
              </Dim>
            </div>
          </div>,
        );
      }
      case "open": {
        const p = findProject(arg);
        if (!p) return err(<>Project not found. Run <Accent>projects</Accent> to list them.</>);
        out(<Dim>Opening {p.title}…</Dim>);
        window.setTimeout(() => router.push(`/work/${p.slug}`), 350);
        return;
      }
      case "skills":
        return out(
          <div className="grid gap-2">
            {skills.map((c) => (
              <div key={c.id}>
                <Heading>{c.title}</Heading>
                <div className="text-ink-2">{c.skills.join(" · ")}</div>
              </div>
            ))}
          </div>,
        );
      case "experience":
      case "journey":
        return out(
          <div className="grid gap-2">
            {journey.map((j) => (
              <div key={j.title}>
                <div>
                  <Accent>{j.kind.toLowerCase()}</Accent> <span className="font-semibold text-ink">{j.title}</span>
                  {j.organization && <Dim> · {j.organization}</Dim>}
                  {j.period && <Dim> · {j.period}</Dim>}
                  {j.current && <span className="text-cyan-ink"> · current</span>}
                </div>
                <div className="text-ink-2">{j.description}</div>
              </div>
            ))}
          </div>,
        );
      case "contact": {
        const rows: [string, ReactNode][] = [
          ["email", profile.email ? <ExtLink href={`mailto:${profile.email}`}>{profile.email}</ExtLink> : <Dim>coming soon</Dim>],
          ["linkedin", profile.socials.linkedin ? <ExtLink href={profile.socials.linkedin}>{profile.socials.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</ExtLink> : <Dim>coming soon</Dim>],
          ["github", profile.socials.github ? <ExtLink href={profile.socials.github}>{profile.socials.github.replace(/^https?:\/\//, "")}</ExtLink> : <Dim>coming soon</Dim>],
        ];
        return out(
          <div className="grid gap-0.5">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[5.5rem_1fr]">
                <Accent>{k}</Accent>
                <span>{v}</span>
              </div>
            ))}
          </div>,
        );
      }
      case "goto":
      case "cd": {
        const target = arg.toLowerCase().replace(/^[#/~]+/, "");
        const section = SECTIONS.find((s) => s.id === target || s.label.toLowerCase() === target);
        if (target === "top" || target === "home" || target === "") {
          out(<Dim>Scrolling to top…</Dim>);
          return scrollToId("top");
        }
        if (!section) return err(<>Unknown section. Try: {SECTIONS.map((s) => s.id).join(", ")}</>);
        out(<Dim>Scrolling to {section.label}…</Dim>);
        return scrollToId(section.id);
      }
      case "theme": {
        const next = arg === "light" || arg === "dark" ? arg : resolvedTheme === "dark" ? "light" : "dark";
        setTheme(next);
        return out(<Dim>Theme set to {next}.</Dim>);
      }
      case "history":
        return out(
          history.length ? (
            <div className="grid">
              {history.map((h, i) => (
                <div key={i}>
                  <Dim>{String(i + 1).padStart(3, " ")}</Dim> {h}
                </div>
              ))}
            </div>
          ) : (
            <Dim>No history yet.</Dim>
          ),
        );
      case "clear":
        setLines([]);
        return;
      case "echo":
        return out(arg);
      case "sudo":
        return err(<>Permission denied — but I&apos;m happy to talk about access. Run <Accent>contact</Accent>.</>);
      default:
        return err(
          <>
            Command not found: {cmd}. Type <Accent>help</Accent> for a list.
          </>,
        );
    }
  };

  const complete = () => {
    const parts = value.split(/\s+/);
    if (parts.length <= 1) {
      const matches = COMMANDS.map((c) => c.name).filter((n) => n.startsWith(parts[0].toLowerCase()));
      if (matches.length === 1) setValue(matches[0] + " ");
      else if (matches.length > 1) push({ kind: "sys", node: <Dim>{matches.join("   ")}</Dim> });
      return;
    }
    const [cmd, partial = ""] = parts;
    const pool =
      cmd === "goto" || cmd === "cd" ? SECTIONS.map((s) => s.id as string) : cmd === "project" || cmd === "open" ? projects.map((p) => p.slug) : cmd === "theme" ? ["light", "dark"] : [];
    const matches = pool.filter((n) => n.startsWith(partial.toLowerCase()));
    if (matches.length === 1) setValue(`${cmd} ${matches[0]}`);
    else if (matches.length > 1) push({ kind: "sys", node: <Dim>{matches.join("   ")}</Dim> });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      if (!history.length) return;
      e.preventDefault();
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      if (cursor === null) return;
      e.preventDefault();
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue("");
      } else {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === "Tab") {
      if (!value.trim()) return; // let Tab move focus when empty
      e.preventDefault();
      complete();
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-lift">
      <div className="flex items-center justify-between border-b border-line bg-surface-2/60 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="font-mono text-[12px] text-muted">pratham@portfolio: ~</span>
        </div>
        <span className="label-mono hidden text-muted sm:inline">interactive</span>
      </div>

      <div
        ref={scrollRef}
        data-lenis-prevent
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
        className="h-[20rem] overflow-y-auto px-4 py-4 font-mono text-[12.5px] leading-relaxed text-ink md:h-[24rem] md:px-5"
      >
        <div role="log" aria-live="polite" aria-label="Terminal output" className="grid gap-2.5">
          {lines.map((l) => (
            <div
              key={l.id}
              className={
                l.kind === "err" ? "text-[#c2410c] dark:text-[#fb923c]" : l.kind === "in" ? "text-ink" : "text-ink"
              }
            >
              {l.node}
            </div>
          ))}
        </div>
        <label className="mt-2.5 flex items-center gap-2">
          <span className="text-violet-ink" aria-hidden>
            ❯
          </span>
          <span className="sr-only">Terminal command</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            enterKeyHint="send"
            placeholder="type a command…"
            className="min-w-0 flex-1 bg-transparent text-ink caret-violet outline-none placeholder:text-muted/70"
          />
        </label>
      </div>

      <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-line px-4 py-3">
        {SUGGESTED.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              run(c);
              inputRef.current?.focus({ preventScroll: true });
            }}
            className="shrink-0 rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-ink-2 transition-colors hover:border-[color-mix(in_oklab,var(--violet)_45%,transparent)] hover:text-violet-ink"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
