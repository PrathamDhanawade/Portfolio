import { profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const ITEMS = [
  { key: "github", label: "GitHub", Icon: GitHubIcon, href: profile.socials.github },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon, href: profile.socials.linkedin },
] as const;

/**
 * Icon links to GitHub / LinkedIn. Until a URL is set in portfolio.ts the
 * icon shows a muted "coming soon" state rather than a dead link.
 */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {ITEMS.map(({ key, label, Icon, href }) => (
        <li key={key}>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="inline-flex size-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
            >
              <Icon className="size-[18px]" />
            </a>
          ) : (
            <span
              title={`${label} link coming soon`}
              aria-label={`${label} — link coming soon`}
              role="img"
              className="inline-flex size-10 items-center justify-center rounded-full text-muted/50"
            >
              <Icon className="size-[18px]" />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
