import { profile } from "@/content/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Year } from "./Year";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium tracking-tight">{profile.name}</p>
          <p className="label-mono mt-1 text-muted">AI Engineer / Automation Builder</p>
        </div>
        <div className="flex items-center gap-5">
          {profile.socials.github && (
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
            >
              <GitHubIcon className="size-4" /> GitHub
            </a>
          )}
          {profile.socials.linkedin && (
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
            >
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
          )}
          <p className="font-mono text-[12px] text-muted">
            © <Year /> {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
