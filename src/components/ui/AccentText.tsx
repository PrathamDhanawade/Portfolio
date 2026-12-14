import { parseAccent } from "@/lib/utils";

/** Renders text, putting *starred* words in the italic serif accent. */
export function AccentText({ text, gradient = false }: { text: string; gradient?: boolean }) {
  return (
    <>
      {parseAccent(text).map((part, i) =>
        part.accent ? (
          <span
            key={i}
            className={`font-serif font-normal italic tracking-[-0.01em] ${gradient ? "text-gradient pr-[0.08em]" : ""}`}
          >
            {part.text}
          </span>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}
