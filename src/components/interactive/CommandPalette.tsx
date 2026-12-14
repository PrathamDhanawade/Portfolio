"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import {
  ArrowRight,
  AtSign,
  FileText,
  FolderGit2,
  Hash,
  Moon,
  Sun,
  SquareTerminal,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { profile, projects } from "@/content/portfolio";
import { copyText, emit, EVENTS } from "@/lib/events";
import { getLenis, scrollToId } from "@/lib/scroll";
import { SECTIONS } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { GlassPane } from "@/components/ui/Glass";

/** Ctrl+K / ⌘K command palette. Every item performs a real action. */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(EVENTS.openPalette, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(EVENTS.openPalette, onOpen);
    };
  }, []);

  // Pause smooth scrolling while open so the page doesn't move behind the dialog.
  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open]);

  const run = (fn: () => void) => {
    setOpen(false);
    // Let the dialog close (and restore focus) before acting.
    window.setTimeout(fn, 60);
  };

  const goSection = (id: string) => {
    if (pathname === "/") scrollToId(id);
    else router.push(`/#${id}`);
  };

  const dark = resolvedTheme === "dark";

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-bg/40" />
        <Dialog.Content
          aria-describedby={undefined}
          data-glass-skip=""
          className="fixed top-[14vh] left-1/2 isolate z-[81] w-[calc(100vw-1.5rem)] max-w-xl -translate-x-1/2 rounded-3xl outline-none"
        >
          <GlassPane tint={0.78} blur={10} />
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <Command label="Command palette" loop>
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Hash className="size-4 text-muted" aria-hidden />
        <Command.Input
          placeholder="Search sections, projects, actions…"
          className="h-14 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
        />
        <kbd className="hidden rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
          ESC
        </kbd>
      </div>
      <Command.List data-lenis-prevent className="max-h-[min(60vh,26rem)] overflow-y-auto p-2 [&_[cmdk-group-heading]]:label-mono [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:text-muted">
        <Command.Empty className="px-3 py-10 text-center text-sm text-muted">No results.</Command.Empty>

        <Command.Group heading="Navigate">
          {SECTIONS.map((s) => (
            <Item key={s.id} onSelect={() => run(() => goSection(s.id))} icon={<ArrowRight />} keywords={["go", "section"]}>
              {s.label}
            </Item>
          ))}
        </Command.Group>

        <Command.Group heading="Projects">
          {projects.map((p) => (
            <Item
              key={p.slug}
              value={`${p.title} ${p.category}`}
              onSelect={() => run(() => router.push(`/work/${p.slug}`))}
              icon={<FolderGit2 />}
              hint={p.index}
            >
              {p.title}
            </Item>
          ))}
        </Command.Group>

        <Command.Group heading="Actions">
          <Item
            onSelect={() => run(() => (pathname === "/" ? emit(EVENTS.focusTerminal) : router.push("/#terminal")))}
            icon={<SquareTerminal />}
            keywords={["shell", "cli", "console"]}
          >
            Open terminal
          </Item>
          <Item onSelect={() => run(() => setTheme(dark ? "light" : "dark"))} icon={dark ? <Sun /> : <Moon />} keywords={["dark", "light", "mode"]}>
            Switch to {dark ? "light" : "dark"} theme
          </Item>
          {profile.email && (
            <Item onSelect={() => run(() => copyText(profile.email!, "Email copied"))} icon={<AtSign />} keywords={["mail", "contact"]}>
              Copy email address
            </Item>
          )}
          {profile.resumeUrl && (
            <Item onSelect={() => run(() => window.open(profile.resumeUrl!, "_blank", "noopener"))} icon={<FileText />} keywords={["cv"]}>
              Open résumé
            </Item>
          )}
        </Command.Group>

        {(profile.socials.github || profile.socials.linkedin) && (
          <Command.Group heading="Links">
            {profile.socials.github && (
              <Item onSelect={() => run(() => window.open(profile.socials.github!, "_blank", "noopener"))} icon={<GitHubIcon />}>
                GitHub
              </Item>
            )}
            {profile.socials.linkedin && (
              <Item onSelect={() => run(() => window.open(profile.socials.linkedin!, "_blank", "noopener"))} icon={<LinkedInIcon />}>
                LinkedIn
              </Item>
            )}
          </Command.Group>
        )}
      </Command.List>
      <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[10.5px] text-muted">
        <span>↑↓ navigate · ↵ select</span>
        <span>{profile.name}</span>
      </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Item({
  children,
  icon,
  hint,
  ...props
}: React.ComponentProps<typeof Command.Item> & { icon: React.ReactNode; hint?: string }) {
  return (
    <Command.Item
      {...props}
      className="group flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-2 transition-colors data-[disabled=true]:hidden data-[selected=true]:bg-ink/[0.07] data-[selected=true]:text-ink"
    >
      <span className="flex size-4 items-center justify-center text-muted group-data-[selected=true]:text-violet [&_svg]:size-4">
        {icon}
      </span>
      <span className="flex-1">{children}</span>
      {hint && <span className="font-mono text-[11px] text-muted">{hint}</span>}
    </Command.Item>
  );
}
