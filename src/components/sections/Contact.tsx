"use client";

import { ArrowUpRight, Copy, Mail } from "lucide-react";
import { profile } from "@/content/portfolio";
import { copyText } from "@/lib/events";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/interactive/Magnetic";
import { Reveal } from "@/components/interactive/Reveal";
import { buttonVariants } from "@/components/ui/Button";
import { GlassButton, GlassPane } from "@/components/ui/Glass";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function Contact() {
  const { email } = profile;
  const channels = [
    {
      label: "Email",
      Icon: Mail,
      href: email ? `mailto:${email}` : null,
      value: email ?? "Coming soon",
    },
    {
      label: "LinkedIn",
      Icon: LinkedInIcon,
      href: profile.socials.linkedin,
      value: profile.socials.linkedin ? strip(profile.socials.linkedin) : "Coming soon",
    },
    {
      label: "GitHub",
      Icon: GitHubIcon,
      href: profile.socials.github,
      value: profile.socials.github ? strip(profile.socials.github) : "Coming soon",
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38rem] [background:radial-gradient(ellipse_32%_46%_at_30%_62%,color-mix(in_oklab,var(--violet)_20%,transparent),transparent),radial-gradient(ellipse_32%_46%_at_70%_66%,color-mix(in_oklab,var(--cyan)_18%,transparent),transparent),radial-gradient(ellipse_60%_55%_at_50%_100%,color-mix(in_oklab,var(--violet)_14%,transparent),transparent)]"
      />
      <div aria-hidden className="bg-blueprint pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_55%_60%_at_50%_70%,black,transparent)]" />

      <div className="container-page text-center">
        <Reveal>
          <p className="label-mono flex items-center justify-center gap-3 text-muted">
            <span className="text-violet-ink">[06]</span>
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            Contact
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="contact-title"
            className="mx-auto mt-6 max-w-4xl text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] font-semibold tracking-[-0.05em] text-balance text-ink"
          >
            Have an idea?{" "}
            <span className="text-gradient pr-[0.06em] font-serif font-normal tracking-[-0.02em] italic">Let&apos;s build it.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-pretty text-muted md:text-lg">
            Whether it&apos;s an AI product, an automation that saves your team hours, or a role where I can build — I&apos;d like to hear about it.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div data-glass-backdrop="" className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {email ? (
              <>
                <Magnetic>
                  <GlassButton href={`mailto:${email}`} size="lg">
                    <Mail className="size-4" aria-hidden />
                    Start a conversation
                  </GlassButton>
                </Magnetic>
                <GlassButton variant="secondary" size="lg" onClick={() => copyText(email, "Email copied")}>
                  <Copy className="size-4" aria-hidden />
                  Copy email
                </GlassButton>
              </>
            ) : profile.socials.linkedin ? (
              <Magnetic>
                <GlassButton href={profile.socials.linkedin} target="_blank" rel="noreferrer" size="lg">
                  <LinkedInIcon className="size-4" />
                  Message me on LinkedIn
                </GlassButton>
              </Magnetic>
            ) : (
              <span className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "pointer-events-none text-muted")}>
                Contact details coming soon
              </span>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <ul className="mx-auto mt-16 grid max-w-4xl gap-3 text-left md:grid-cols-3">
            {channels.map(({ label, Icon, href, value }) => {
              const inner = (
                <>
                  <span className="flex items-center justify-between">
                    <Icon className="size-4 text-ink-2" aria-hidden />
                    {href && (
                      <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" aria-hidden />
                    )}
                  </span>
                  <span className="label-mono mt-6 block text-muted">{label}</span>
                  <span className={cn("mt-1 block truncate text-[14px] font-medium", href ? "text-ink" : "text-muted")}>{value}</span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      data-glass-skip=""
                      className="group relative isolate block rounded-2xl p-5 transition-transform duration-500 ease-out-expo hover:-translate-y-1"
                    >
                      <GlassPane tint={0.42} />
                      {inner}
                    </a>
                  ) : (
                    <div className="block rounded-2xl border border-dashed border-line-strong p-5" aria-label={`${label}: coming soon`}>
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
