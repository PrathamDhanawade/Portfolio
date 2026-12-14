import { GlassButton } from "@/components/ui/Glass";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <p className="label-mono text-violet-ink">404 — context not found</p>
      <h1 className="mt-5 text-[clamp(2.5rem,7vw,5rem)] leading-none font-semibold tracking-[-0.05em]">
        This page <span className="font-serif font-normal italic">doesn&apos;t exist.</span>
      </h1>
      <p className="mt-5 max-w-md text-muted">The link may be broken, or the page may have moved.</p>
      <GlassButton href="/" className="mt-9">
        Back to home
      </GlassButton>
    </section>
  );
}
