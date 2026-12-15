import { ImageResponse } from "next/og";
import { profile } from "@/content/portfolio";
import { LOGO } from "@/components/ui/Logo";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared Open Graph card renderer (used by the site and each project page). */
export function renderOg({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fafaf8",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(109,74,255,0.16), transparent 45%), radial-gradient(circle at 75% 85%, rgba(6,182,212,0.12), transparent 40%)",
          color: "#0e0f12",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "1.5px solid rgba(14,15,18,0.15)",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="40" height="40" viewBox={LOGO.viewBox}>
              <defs>
                <linearGradient id="og-logo" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor={LOGO.from} />
                  <stop offset="1" stopColor={LOGO.to} />
                </linearGradient>
              </defs>
              <path fill="#0e0f12" fillRule="evenodd" d={LOGO.letter} />
              <circle {...LOGO.dot} fill="url(#og-logo)" />
            </svg>
          </div>
          <div style={{ fontSize: 22, letterSpacing: 3, textTransform: "uppercase", color: "#5f636e" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{title}</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#5f636e", maxWidth: 900, lineHeight: 1.35 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: "#3a3d45" }}>
          <div style={{ width: 64, height: 4, borderRadius: 2, backgroundImage: "linear-gradient(90deg,#6d4aff,#06b6d4)" }} />
          {profile.roles.join("  /  ")}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
