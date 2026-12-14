# Pratham Dhanawade — Portfolio

Personal portfolio for an AI Engineer, Automation Builder and Full-Stack AI Developer.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion (Framer Motion) · Lenis · cmdk · Radix Dialog · next-themes · Lucide

---

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run build`     | Production build (includes type check) |
| `npm run start`     | Serve the production build             |
| `npm run lint`      | ESLint (Next.js core-web-vitals + TS)  |
| `npm run typecheck` | TypeScript only                        |

Requires Node.js 20.9 or newer.

---

## Editing content: one file

Everything on the site comes from **[`src/content/portfolio.ts`](src/content/portfolio.ts)**: profile, links, about text, projects, skills and the journey timeline. That includes the hero, project pages, command palette, terminal, sitemap and metadata.

- `null` means *not provided yet*. Empty links show a "coming soon" state instead of a broken link.
- Search the file for `TODO` to find everything still waiting on real details.
- Wrap a word in `*asterisks*` in a heading to render it in the italic serif accent, e.g. `"A little about what I *build.*"`.

### Adding a project

Add an object to the `projects` array. The `slug` becomes the URL (`/work/<slug>`), and the page, metadata, Open Graph image, sitemap entry, palette entry and terminal command are created automatically. `preview` picks one of the built-in diagrams: `context`, `automation`, `vision` or `analytics`.

### Adding screenshots (e.g. Power BI)

1. Put images in `public/projects/`, e.g. `public/projects/powerbi-overview.png`.
2. In the project, add `images: [{ src: "/projects/powerbi-overview.png", alt: "Sales overview dashboard" }]`.

Images are served through `next/image`, so they're resized and converted to AVIF/WebP automatically.

### Résumé

Put `resume.pdf` in `public/` and set `resumeUrl: "/resume.pdf"`. A "Open résumé" action then appears in the command palette.

---

## Project structure

```
src/
  app/                 routes, metadata, OG images, sitemap, robots
    work/[slug]/       project case-study pages (pre-built at build time)
  content/             portfolio.ts (edit me) + types.ts
  components/
    layout/            Navbar, Footer, theme, smooth scroll, back-to-top
    sections/          Hero, About, Work, Expertise, Journey, Terminal, Contact
    interactive/       Command palette, terminal, cursor, loader, reveal, magnetic, toasts
    projects/          Project cards
    visuals/           Context Core canvas, workflow + project diagrams
    ui/                Buttons, tags, headings, icons
  lib/                 hooks, scroll + event helpers
```

---

## Interactions

- **Ctrl+K / ⌘K**: command palette (sections, projects, theme, copy email, links)
- **Terminal** section: `help`, `about`, `projects`, `project <name>`, `open <name>`, `skills`, `experience`, `contact`, `goto <section>`, `theme`, `history`, `clear`. ↑/↓ for history, Tab to autocomplete.
- Light/dark theme toggle (light by default; the choice is remembered)
- Smooth scrolling, scroll reveals, magnetic CTAs, custom cursor ring (mouse only)
- Short intro loader, once per browser session

Everything respects `prefers-reduced-motion`: animations are reduced or removed, smooth scrolling and the cursor ring turn off, and the hero canvas renders a still frame.

---

## Deploy to Vercel

1. Push this folder to a GitHub repository:
   ```bash
   git init && git add -A && git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository. Vercel detects Next.js automatically; no build settings need changing.
3. Under **Environment Variables**, add
   `NEXT_PUBLIC_SITE_URL` = your production URL (e.g. `https://prathamdhanawade.com` or `https://<project>.vercel.app`).
   This is used for canonical URLs, the sitemap and Open Graph images.
4. Click **Deploy**. Every push to `main` redeploys; pull requests get preview URLs.
5. Optional: add a custom domain under **Project → Settings → Domains**, then update `NEXT_PUBLIC_SITE_URL` and redeploy.

Or with the CLI: `npm i -g vercel`, then `vercel` and `vercel --prod`.
