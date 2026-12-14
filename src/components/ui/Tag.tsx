import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px] leading-none text-ink-2",
        className,
      )}
    >
      {children}
    </span>
  );
}

const STATUS_COPY = {
  completed: "Completed",
  "in-progress": "In progress",
  ongoing: "Ongoing",
} as const;

export function StatusBadge({ status }: { status: keyof typeof STATUS_COPY }) {
  return (
    <span className="label-mono inline-flex items-center gap-1.5 text-muted">
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          status === "completed" ? "bg-cyan" : "bg-violet",
        )}
      />
      {STATUS_COPY[status]}
    </span>
  );
}
