/**
 * Types for everything in `portfolio.ts`.
 * A value of `null` means "not provided yet": the UI hides it or shows a
 * neutral "coming soon" state instead of a broken link.
 */

export type Url = string | null;

export interface Profile {
  name: string;
  firstName: string;
  initials: string;
  /** Short identity labels shown in the hero ticker. */
  roles: string[];
  /** Headline lines. Wrap a word in *asterisks* to render it in the serif accent. */
  headline: [string, string];
  intro: string;
  availability: {
    open: boolean;
    label: string;
  };
  email: string | null;
  socials: {
    github: Url;
    linkedin: Url;
  };
  resumeUrl: Url;
  /** Production URL, used for SEO and Open Graph. */
  siteUrl: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface Principle {
  title: string;
  body: string;
}

export interface About {
  title: string;
  paragraphs: string[];
  principles: Principle[];
  /** Short factual readouts. No metrics. */
  facts: { label: string; value: string }[];
}

export type ProjectStatus = "completed" | "in-progress" | "ongoing";
export type ProjectPreview = "context" | "automation" | "vision" | "analytics";

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  /** Context needed to read the number honestly, e.g. evaluation set size. */
  note: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  /** `null` hides the status badge. */
  status: ProjectStatus | null;
  year: string | null;
  summary: string;
  stack: string[];
  features: string[];
  overview: string;
  problem: string;
  solution: string;
  architecture: ArchitectureStep[];
  implementation: string[];
  /** Verified results only. Shown on the card and case study. */
  metrics?: ProjectMetric[];
  links: {
    repo: Url;
    demo: Url;
    /** Show "Repository coming soon" while `repo` is null. */
    repoPending?: boolean;
  };
  preview: ProjectPreview;
  featured?: boolean;
  /** Optional screenshots in /public, e.g. "/projects/powerbi-1.png". */
  images?: { src: string; alt: string }[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export type JourneyKind = "Education" | "Certification" | "Work";

export interface JourneyItem {
  kind: JourneyKind;
  title: string;
  organization: string | null;
  period: string | null;
  current?: boolean;
  description: string;
  highlights: string[];
}

export interface Portfolio {
  profile: Profile;
  about: About;
  projects: Project[];
  skills: SkillCategory[];
  journey: JourneyItem[];
}
