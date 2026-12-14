"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Scroll-linked figure: scattered manual inputs untangle into a clean
 * pipeline that flows through an AI workflow into a single result.
 */

type Pt = { x: number; y: number };
const INPUTS: { label: string; chaos: Pt; order: Pt }[] = [
  { label: "docs", chaos: { x: 210, y: 70 }, order: { x: 70, y: 60 } },
  { label: "email", chaos: { x: 90, y: 250 }, order: { x: 70, y: 120 } },
  { label: "sheets", chaos: { x: 250, y: 290 }, order: { x: 70, y: 180 } },
  { label: "APIs", chaos: { x: 60, y: 110 }, order: { x: 70, y: 240 } },
  { label: "notes", chaos: { x: 170, y: 175 }, order: { x: 70, y: 300 } },
];
const HUB: Pt = { x: 330, y: 180 };
const OUT: Pt = { x: 492, y: 180 };
const TANGLE: [number, number][] = [
  [0, 2],
  [1, 4],
  [3, 0],
  [2, 3],
  [4, 0],
  [1, 2],
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const at = (i: number, t: number): Pt => ({
  x: lerp(INPUTS[i].chaos.x, INPUTS[i].order.x, t),
  y: lerp(INPUTS[i].chaos.y, INPUTS[i].order.y, t),
});

function InputNode({ i, p }: { i: number; p: MotionValue<number> }) {
  const x = useTransform(p, (t) => at(i, t).x);
  const y = useTransform(p, (t) => at(i, t).y);
  const rotate = useTransform(p, [0, 1], [(i % 2 ? -1 : 1) * (6 + i * 3), 0]);
  return (
    <motion.g style={{ x, y, rotate }}>
      <rect x={-34} y={-14} width={68} height={28} rx={7} fill="var(--surface)" stroke="var(--line-strong)" />
      <text textAnchor="middle" dominantBaseline="central" className="fill-ink-2 font-mono text-[11px]">
        {INPUTS[i].label}
      </text>
    </motion.g>
  );
}

function FeedEdge({ i, p }: { i: number; p: MotionValue<number> }) {
  const d = useTransform(p, (t) => {
    const a = at(i, t);
    const sx = a.x + 34;
    // Chaotic control points settle into a smooth S-curve.
    const wild = (1 - t) * (i % 2 ? 120 : -120);
    const c1 = { x: lerp(sx + 40, sx + 110, t), y: a.y + wild };
    const c2 = { x: lerp(HUB.x - 40, HUB.x - 100, t), y: HUB.y - wild * 0.6 };
    return `M ${sx} ${a.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${HUB.x - 44} ${HUB.y}`;
  });
  const opacity = useTransform(p, [0, 1], [0.35, 1]);
  return <motion.path d={d} fill="none" stroke="url(#wf-grad)" strokeWidth={1.25} style={{ opacity }} />;
}

function TangleEdge({ a, b, p }: { a: number; b: number; p: MotionValue<number> }) {
  const d = useTransform(p, (t) => {
    const pa = at(a, t);
    const pb = at(b, t);
    const mx = (pa.x + pb.x) / 2 + (1 - t) * 40;
    const my = (pa.y + pb.y) / 2 - (1 - t) * 50;
    return `M ${pa.x} ${pa.y} Q ${mx} ${my}, ${pb.x} ${pb.y}`;
  });
  const opacity = useTransform(p, [0, 0.6], [0.9, 0]);
  return <motion.path d={d} fill="none" stroke="var(--line-strong)" strokeDasharray="3 4" style={{ opacity }} />;
}

export function WorkflowDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "center 0.45"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 });
  const done = useMotionValue(1);
  const p = reduced ? done : smooth;

  const hubScale = useTransform(p, [0.5, 1], [0.86, 1]);
  const hubGlow = useTransform(p, [0.6, 1], [0, 1]);
  const outLength = useTransform(p, [0.7, 1], [0, 1]);
  const outOpacity = useTransform(p, [0.8, 1], [0, 1]);
  const chaosLabel = useTransform(p, [0, 0.4], [1, 0]);
  const orderLabel = useTransform(p, [0.6, 1], [0, 1]);

  return (
    <div ref={ref} className="relative">
      <svg viewBox="0 0 560 360" className="h-auto w-full" role="img" aria-labelledby="wf-title">
        <title id="wf-title">
          Scattered inputs — docs, email, sheets, APIs and notes — untangle into an AI workflow that produces a single result.
        </title>
        <defs>
          <linearGradient id="wf-grad" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--violet)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--violet)" />
          </linearGradient>
          <linearGradient id="wf-out" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--violet)" />
            <stop offset="100%" stopColor="var(--cyan)" />
          </linearGradient>
          <radialGradient id="wf-hub-glow">
            <stop offset="0%" stopColor="var(--violet)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--violet)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {TANGLE.map(([a, b]) => (
          <TangleEdge key={`${a}-${b}`} a={a} b={b} p={p} />
        ))}
        {INPUTS.map((_, i) => (
          <FeedEdge key={i} i={i} p={p} />
        ))}

        {/* Hub */}
        <motion.circle cx={HUB.x} cy={HUB.y} r={86} fill="url(#wf-hub-glow)" style={{ opacity: hubGlow }} />
        <motion.g style={{ scale: hubScale, x: HUB.x, y: HUB.y }}>
          <rect x={-44} y={-30} width={88} height={60} rx={12} fill="var(--surface)" stroke="var(--violet)" strokeOpacity={0.6} />
          <text y={-6} textAnchor="middle" className="fill-ink text-[12px] font-semibold">
            AI workflow
          </text>
          <text y={11} textAnchor="middle" className="fill-muted font-mono text-[9.5px]">
            reason · act
          </text>
        </motion.g>

        {/* Output */}
        <motion.path
          d={`M ${HUB.x + 44} ${HUB.y} L ${OUT.x - 40} ${OUT.y}`}
          stroke="url(#wf-out)"
          strokeWidth={1.5}
          fill="none"
          style={{ pathLength: outLength }}
        />
        <motion.g style={{ opacity: outOpacity, x: OUT.x, y: OUT.y }}>
          <rect x={-40} y={-16} width={80} height={32} rx={16} fill="var(--ink)" />
          <text textAnchor="middle" dominantBaseline="central" className="fill-bg font-mono text-[11px]">
            result ✓
          </text>
        </motion.g>

        {INPUTS.map((_, i) => (
          <InputNode key={i} i={i} p={p} />
        ))}

        <motion.text x={20} y={344} className="fill-muted font-mono text-[10px] tracking-[0.08em] uppercase" style={{ opacity: chaosLabel }}>
          before — manual, scattered
        </motion.text>
        <motion.text x={20} y={344} className="fill-muted font-mono text-[10px] tracking-[0.08em] uppercase" style={{ opacity: orderLabel }}>
          after — one automated flow
        </motion.text>
      </svg>
    </div>
  );
}
