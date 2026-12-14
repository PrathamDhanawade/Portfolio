import type { ProjectPreview as PreviewKind } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Original SVG previews for each project. Flow lines animate with CSS
 * (paused by the global reduced-motion rule) and speed up on card hover.
 * The previews illustrate structure only; they show no data or metrics.
 */
export function ProjectPreview({ kind, className }: { kind: PreviewKind; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <style>{FLOW_CSS}</style>
      {kind === "context" && <ContextArchitecture />}
      {kind === "automation" && <AutomationFlow />}
      {kind === "vision" && <VisionPreview />}
      {kind === "analytics" && <AnalyticsPreview />}
    </div>
  );
}

const FLOW_CSS = `
@keyframes pp-flow { to { stroke-dashoffset: -24; } }
.pp-flow { stroke-dasharray: 3 5; animation: pp-flow 1.6s linear infinite; }
.group:hover .pp-flow { animation-duration: .7s; }
@keyframes pp-blink { 0%,100% { opacity: .35 } 50% { opacity: 1 } }
.pp-blink { animation: pp-blink 2.4s ease-in-out infinite; }
@keyframes pp-bar { 0%,100% { transform: scaleY(.35) } 50% { transform: scaleY(1) } }
.pp-bar { transform-box: fill-box; transform-origin: center; animation: pp-bar 1.2s ease-in-out infinite; }
`;

function Box({
  x,
  y,
  w = 76,
  label,
  sub,
  accent,
}: {
  x: number;
  y: number;
  w?: number;
  label: string;
  sub?: string;
  accent?: boolean;
}) {
  const h = sub ? 40 : 28;
  return (
    <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
      <rect
        width={w}
        height={h}
        rx={7}
        fill="var(--surface)"
        stroke={accent ? "var(--violet)" : "var(--line-strong)"}
        strokeOpacity={accent ? 0.7 : 1}
      />
      <text x={w / 2} y={sub ? 16 : h / 2} textAnchor="middle" dominantBaseline="central" className="fill-ink font-mono text-[10px]">
        {label}
      </text>
      {sub && (
        <text x={w / 2} y={29} textAnchor="middle" dominantBaseline="central" className="fill-muted font-mono text-[8px]">
          {sub}
        </text>
      )}
    </g>
  );
}

function Flow({ d, strong }: { d: string; strong?: boolean }) {
  return (
    <>
      <path d={d} fill="none" stroke="var(--line-strong)" strokeWidth={1} />
      <path d={d} fill="none" stroke={strong ? "var(--cyan)" : "var(--violet)"} strokeWidth={1.25} className="pp-flow" />
    </>
  );
}

function LaneLabel({ y, children }: { y: number; children: string }) {
  return (
    <text x={14} y={y} className="fill-muted font-mono text-[8.5px] tracking-[0.12em] uppercase">
      {children}
    </text>
  );
}

function ContextArchitecture() {
  return (
    <svg viewBox="0 0 560 270" className="h-auto w-full" role="img" aria-label="ContextOS architecture: PDFs are ingested, embedded and stored in pgvector on Supabase; queries use hybrid retrieval fused with RRF and reranking with evidence, combined with long-term and episodic memory and a knowledge graph, and are served to AI clients over MCP.">
      <LaneLabel y={30}>Ingestion</LaneLabel>
      <LaneLabel y={160}>Retrieval</LaneLabel>

      {/* Lane 1 */}
      <Flow d="M 78 72 L 104 72" />
      <Flow d="M 178 72 L 200 72" />
      <Flow d="M 274 72 L 306 72" />
      <Flow d="M 376 72 L 424 72" />
      {/* store → hybrid */}
      <Flow d="M 340 98 C 340 140, 166 130, 166 182" />
      {/* Lane 2 */}
      <Flow d="M 78 200 L 128 200" />
      <Flow d="M 204 200 L 238 200" />
      <Flow d="M 314 200 L 362 200" />
      {/* memory → mcp */}
      <Flow d="M 470 94 C 470 140, 400 140, 400 180" />
      <Flow d="M 438 200 L 474 200" strong />

      {/* Docs stack */}
      <g transform="translate(22 52)">
        <rect x={8} y={-6} width={44} height={40} rx={5} fill="var(--surface-2)" stroke="var(--line-strong)" />
        <rect x={4} y={-2} width={44} height={40} rx={5} fill="var(--surface-2)" stroke="var(--line-strong)" />
        <rect x={0} y={2} width={44} height={40} rx={5} fill="var(--surface)" stroke="var(--line-strong)" />
        {[12, 19, 26].map((y) => (
          <line key={y} x1={8} x2={y === 26 ? 26 : 36} y1={y} y2={y} stroke="var(--line-strong)" />
        ))}
      </g>
      <Box x={141} y={72} label="ingest" sub="PDF" />
      <Box x={237} y={72} label="embed" />

      {/* pgvector cylinder */}
      <g transform="translate(306 46)">
        <path d="M0 8 v36 a34 8 0 0 0 68 0 v-36" fill="var(--surface)" stroke="var(--violet)" strokeOpacity={0.7} />
        <ellipse cx={34} cy={8} rx={34} ry={8} fill="var(--surface)" stroke="var(--violet)" strokeOpacity={0.7} />
        <text x={34} y={30} textAnchor="middle" className="fill-ink font-mono text-[10px]">
          pgvector
        </text>
        <text x={34} y={42} textAnchor="middle" className="fill-muted font-mono text-[8px]">
          supabase
        </text>
      </g>

      <Box x={472} y={72} w={104} label="memory" sub="long-term · episodic" accent />

      {/* Knowledge graph cluster */}
      <g className="pp-blink">
        {[
          [520, 128],
          [540, 146],
          [512, 156],
          [532, 166],
        ].map(([cx, cy], i, arr) => (
          <g key={i}>
            {i > 0 && <line x1={arr[0][0]} y1={arr[0][1]} x2={cx} y2={cy} stroke="var(--line-strong)" />}
            <circle cx={cx} cy={cy} r={3} fill={i === 0 ? "var(--violet)" : "var(--ink-2)"} />
          </g>
        ))}
      </g>
      <line x1={494} y1={94} x2={516} y2={124} stroke="var(--line-strong)" strokeDasharray="2 3" />
      <text x={548} y={186} textAnchor="end" className="fill-muted font-mono text-[8px]">
        knowledge graph
      </text>

      <Box x={44} y={200} w={68} label="query" />
      <Box x={166} y={200} label="hybrid" sub="RRF fusion" w={84} />
      <Box x={276} y={200} label="rerank" sub="evidence" />
      <Box x={400} y={200} label="MCP" sub="context server" accent />
      <g transform="translate(476 186)">
        <rect width={72} height={28} rx={14} fill="var(--ink)" />
        <text x={36} y={14} textAnchor="middle" dominantBaseline="central" className="fill-bg font-mono text-[10px]">
          AI client
        </text>
      </g>
      <text x={276} y={252} textAnchor="middle" className="fill-muted font-mono text-[8px]">
        LLM inference via Groq
      </text>
    </svg>
  );
}

function AutomationFlow() {
  const candles: [number, number, number][] = [
    [0, 22, 14],
    [9, 16, 18],
    [18, 24, 10],
    [27, 10, 20],
    [36, 6, 14],
  ];
  return (
    <svg viewBox="0 0 420 240" className="h-auto w-full" role="img" aria-label="Automation pipeline: stock market data from the web is processed with Python, populates Adobe After Effects templates and is rendered into finished videos.">
      <LaneLabel y={36}>Data → Video pipeline</LaneLabel>

      <Flow d="M 92 120 L 116 120" />
      <Flow d="M 178 120 L 202 120" />
      <Flow d="M 290 120 L 314 120" strong />

      {/* Market data */}
      <g transform="translate(20 88)">
        <rect width={72} height={64} rx={9} fill="var(--surface)" stroke="var(--line-strong)" />
        <g transform="translate(14 14)">
          {candles.map(([x, y, h], i) => (
            <g key={i}>
              <line x1={x + 3} x2={x + 3} y1={y - 3} y2={y + h + 3} stroke="var(--ink-2)" strokeOpacity={0.5} />
              <rect x={x} y={y} width={6} height={h} rx={1} fill={i % 2 ? "var(--cyan)" : "var(--violet)"} opacity={0.85} />
            </g>
          ))}
        </g>
        <text x={36} y={80} textAnchor="middle" className="fill-muted font-mono text-[8.5px]">
          market data
        </text>
      </g>

      <Box x={147} y={120} w={62} label="python" sub="integrate" accent />

      {/* After Effects template with layers */}
      <g transform="translate(204 86)">
        <rect x={10} y={-8} width={76} height={56} rx={7} fill="var(--surface-2)" stroke="var(--line-strong)" />
        <rect x={5} y={-4} width={76} height={56} rx={7} fill="var(--surface-2)" stroke="var(--line-strong)" />
        <rect width={76} height={56} y={0} rx={7} fill="var(--surface)" stroke="var(--violet)" strokeOpacity={0.7} />
        <rect x={10} y={12} width={30} height={5} rx={2.5} fill="var(--ink-2)" opacity={0.5} />
        <rect x={10} y={23} width={46} height={9} rx={2} fill="var(--violet)" opacity={0.8} className="pp-blink" />
        <rect x={10} y={38} width={24} height={5} rx={2.5} fill="var(--line-strong)" />
        <text x={38} y={70} textAnchor="middle" className="fill-muted font-mono text-[8.5px]">
          AE template
        </text>
      </g>

      {/* Render + output video */}
      <g transform="translate(318 92)">
        <rect width={84} height={56} rx={9} fill="var(--ink)" />
        <path d="M 36 18 L 52 28 L 36 38 Z" fill="var(--bg)" />
        <rect x={10} y={46} width={64} height={3} rx={1.5} fill="var(--bg)" opacity={0.2} />
        <rect x={10} y={46} width={44} height={3} rx={1.5} fill="var(--cyan)" />
        <text x={42} y={74} textAnchor="middle" className="fill-muted font-mono text-[8.5px]">
          rendered video
        </text>
      </g>
    </svg>
  );
}

const HAND: [number, number][] = [
  [0, 0],
  [-26, -16], [-40, -36], [-50, -54], [-58, -70],
  [-14, -50], [-16, -78], [-17, -98], [-18, -114],
  [0, -54], [0, -86], [0, -108], [0, -126],
  [14, -50], [16, -80], [17, -100], [18, -116],
  [26, -42], [32, -64], [36, -80], [38, -94],
];
const BONES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20], [0, 17],
];

function VisionPreview() {
  return (
    <svg viewBox="0 0 420 240" className="h-auto w-full" role="img" aria-label="Sign language to speech: a hand gesture image is classified by a TensorFlow model, converted to text, then to speech.">
      {/* Camera frame */}
      <g transform="translate(24 24)">
        <rect width={170} height={192} rx={10} fill="var(--surface-2)" stroke="var(--line-strong)" />
        {[
          "M 10 26 V 10 H 26",
          "M 144 10 H 160 V 26",
          "M 10 166 V 182 H 26",
          "M 144 182 H 160 V 166",
        ].map((d) => (
          <path key={d} d={d} stroke="var(--violet)" strokeWidth={1.5} fill="none" />
        ))}
        <g transform="translate(85 168)">
          {BONES.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={HAND[a][0]} y1={HAND[a][1]} x2={HAND[b][0]} y2={HAND[b][1]} stroke="var(--ink-2)" strokeOpacity={0.5} />
          ))}
          {HAND.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 0 ? 3.5 : 2.4} fill={i % 4 === 0 ? "var(--violet)" : "var(--ink)"} />
          ))}
        </g>
        <text x={12} y={-8} className="fill-muted font-mono text-[8.5px] tracking-[0.12em] uppercase">
          image input
        </text>
      </g>

      <Flow d="M 200 120 L 232 120" />
      <Box x={272} y={92} w={76} label="model" sub="tensorflow" accent />
      <Flow d="M 272 114 L 272 136" />
      <Box x={272} y={152} w={76} label="text" />
      <Flow d="M 310 152 L 336 152" strong />

      {/* Speech waveform */}
      <g transform="translate(344 134)">
        {[10, 22, 14, 30, 18, 26, 12, 20].map((h, i) => (
          <rect
            key={i}
            x={i * 7}
            y={18 - h / 2}
            width={3.5}
            height={h}
            rx={1.75}
            fill="var(--cyan)"
            className="pp-bar"
            style={{ animationDelay: `${i * 0.09}s` }}
          />
        ))}
        <text x={0} y={52} className="fill-muted font-mono text-[8.5px] tracking-[0.12em] uppercase">
          speech
        </text>
      </g>
    </svg>
  );
}

function AnalyticsPreview() {
  const bars = [46, 64, 38, 80, 58, 92, 70];
  return (
    <svg viewBox="0 0 420 240" className="h-auto w-full" role="img" aria-label="Illustrative dashboard layout with KPI tiles, a bar chart and a trend line.">
      <rect x={16} y={16} width={388} height={208} rx={12} fill="var(--surface)" stroke="var(--line-strong)" />
      {/* KPI tiles */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${32 + i * 124} 32)`}>
          <rect width={108} height={44} rx={8} fill="var(--surface-2)" />
          <rect x={10} y={10} width={36} height={5} rx={2.5} fill="var(--line-strong)" />
          <rect x={10} y={23} width={i === 1 ? 64 : 52} height={11} rx={3} fill={i === 0 ? "var(--violet)" : "var(--ink-2)"} opacity={i === 0 ? 0.85 : 0.5} />
        </g>
      ))}
      {/* Bars */}
      <g transform="translate(32 92)">
        <rect width={176} height={116} rx={8} fill="var(--surface-2)" />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={14 + i * 22}
            y={104 - h}
            width={12}
            height={h}
            rx={3}
            fill={i === 5 ? "var(--violet)" : "var(--ink-2)"}
            opacity={i === 5 ? 0.9 : 0.28}
            className="origin-bottom transition-opacity duration-500 group-hover:opacity-70"
          />
        ))}
      </g>
      {/* Trend */}
      <g transform="translate(220 92)">
        <rect width={168} height={116} rx={8} fill="var(--surface-2)" />
        <path d="M 12 92 C 36 86, 44 60, 66 64 S 100 40, 118 46 S 146 22, 156 20 L 156 104 L 12 104 Z" fill="var(--cyan)" opacity={0.12} />
        <path d="M 12 92 C 36 86, 44 60, 66 64 S 100 40, 118 46 S 146 22, 156 20" fill="none" stroke="var(--cyan-ink)" strokeWidth={1.6} />
        <circle cx={156} cy={20} r={3.5} fill="var(--cyan)" className="pp-blink" />
      </g>
    </svg>
  );
}
