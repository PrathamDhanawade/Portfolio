"use client";

import { useEffect, useRef } from "react";

/**
 * "Context Core": an original, lightweight canvas visual.
 *
 * Outer nodes stand for documents and signals. Labelled inner nodes are the
 * stages of a retrieval pipeline. Every so often a "query" pulse travels from
 * an outer node through the pipeline into the core: the idea behind ContextOS.
 *
 * - No dependencies, one canvas, DPR capped at 2.
 * - Pauses offscreen and when the tab is hidden.
 * - Static frame when the user prefers reduced motion.
 */

type Node = {
  baseAngle: number;
  radius: number; // 0..1 of field radius
  speed: number;
  size: number;
  label?: string;
  x: number;
  y: number;
  ox: number; // pointer displacement
  oy: number;
  glow: number;
  links: number[];
};

type Pulse = {
  path: number[]; // node indices, last one is the core (-1)
  seg: number;
  t: number;
  speed: number;
};

const STAGES = ["ingest", "embed", "retrieve", "rerank", "memory", "mcp"];
const OUTER_COUNT = 34;

function readColors(el: HTMLElement) {
  const cs = getComputedStyle(el);
  const v = (name: string) => cs.getPropertyValue(name).trim();
  return {
    ink: v("--ink") || "#0e0f12",
    muted: v("--muted") || "#5f636e",
    line: v("--line-strong") || "rgba(14,15,18,.15)",
    violet: v("--violet") || "#6d4aff",
    cyan: v("--cyan") || "#06b6d4",
    surface: v("--surface") || "#ffffff",
    font: v("--font-geist-mono") || "ui-monospace, monospace",
    dark: document.documentElement.classList.contains("dark"),
  };
}

// Deterministic PRNG so server/client and every visit look the same.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildNodes(): Node[] {
  const rand = mulberry32(7);
  const nodes: Node[] = [];
  // Inner labelled pipeline ring
  STAGES.forEach((label, i) => {
    nodes.push({
      baseAngle: (i / STAGES.length) * Math.PI * 2 - Math.PI / 2,
      radius: 0.42,
      speed: 0.018,
      size: 3.2,
      label,
      x: 0,
      y: 0,
      ox: 0,
      oy: 0,
      glow: 0,
      links: [],
    });
  });
  // Outer field
  for (let i = 0; i < OUTER_COUNT; i++) {
    nodes.push({
      baseAngle: rand() * Math.PI * 2,
      radius: 0.62 + rand() * 0.38,
      speed: (rand() < 0.5 ? -1 : 1) * (0.006 + rand() * 0.014),
      size: 1.2 + rand() * 1.4,
      x: 0,
      y: 0,
      ox: 0,
      oy: 0,
      glow: 0,
      links: [],
    });
  }
  return nodes;
}

export default function ContextCore({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = buildNodes();
    const stageCount = STAGES.length;
    let colors = readColors(canvas);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cx = 0;
    let cy = 0;
    let R = 0;
    let time = 0;
    let last = performance.now();
    let raf = 0;
    let running = false;
    let visible = true;
    let nextPulse = 0.6;
    const pulses: Pulse[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let coreGlow = 0;

    const positionNodes = () => {
      for (const n of nodes) {
        const a = n.baseAngle + time * n.speed;
        const wobble = n.label ? 0 : Math.sin(time * 0.6 + n.baseAngle * 3) * 0.015;
        n.x = cx + Math.cos(a) * (n.radius + wobble) * R;
        n.y = cy + Math.sin(a) * (n.radius + wobble) * R * 0.86;
      }
    };

    const computeLinks = () => {
      // Outer nodes link to their nearest stage + nearest outer neighbour.
      for (let i = stageCount; i < nodes.length; i++) {
        const n = nodes[i];
        let best = 0;
        let bestD = Infinity;
        for (let s = 0; s < stageCount; s++) {
          const d = (nodes[s].x - n.x) ** 2 + (nodes[s].y - n.y) ** 2;
          if (d < bestD) {
            bestD = d;
            best = s;
          }
        }
        let near = -1;
        let nearD = Infinity;
        for (let j = stageCount; j < nodes.length; j++) {
          if (j === i) continue;
          const d = (nodes[j].x - n.x) ** 2 + (nodes[j].y - n.y) ** 2;
          if (d < nearD) {
            nearD = d;
            near = j;
          }
        }
        n.links = near >= 0 && nearD < (R * 0.34) ** 2 ? [best, near] : [best];
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = width / 2;
      cy = height / 2;
      R = Math.min(width, height / 0.86) * 0.46;
      positionNodes();
      computeLinks();
      if (!running) draw();
    };

    const spawnPulse = () => {
      const start = stageCount + Math.floor(Math.random() * OUTER_COUNT);
      const stage = nodes[start].links[0] ?? 0;
      const hops = 1 + Math.floor(Math.random() * 3);
      const path = [start, stage];
      for (let h = 1; h < hops; h++) path.push((stage + h) % stageCount);
      path.push(-1);
      pulses.push({ path, seg: 0, t: 0, speed: 0.9 + Math.random() * 0.5 });
    };

    const pos = (i: number) => (i === -1 ? { x: cx, y: cy } : { x: nodes[i].x + nodes[i].ox, y: nodes[i].y + nodes[i].oy });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const { violet, cyan, line, muted, dark } = colors;

      // Soft core aura
      const aura = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.75);
      aura.addColorStop(0, hexA(violet, dark ? 0.22 : 0.14));
      aura.addColorStop(0.5, hexA(cyan, dark ? 0.07 : 0.05));
      aura.addColorStop(1, hexA(cyan, 0));
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Orbit guides
      ctx.lineWidth = 1;
      ctx.strokeStyle = line;
      ctx.globalAlpha = 0.6;
      for (const r of [0.42, 0.7, 1]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * R, r * R * 0.86, 0, 0, Math.PI * 2);
        ctx.setLineDash(r === 0.42 ? [] : [2, 6]);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // Links
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = stageCount; i < nodes.length; i++) {
        const a = pos(i);
        for (const l of nodes[i].links) {
          const b = pos(l);
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
      }
      for (let s = 0; s < stageCount; s++) {
        const a = pos(s);
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(cx, cy);
      }
      ctx.globalAlpha = 0.55;
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Pulses
      for (const p of pulses) {
        const a = pos(p.path[p.seg]);
        const b = pos(p.path[p.seg + 1]);
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const tx = a.x + (b.x - a.x) * Math.max(0, p.t - 0.35);
        const ty = a.y + (b.y - a.y) * Math.max(0, p.t - 0.35);
        const g = ctx.createLinearGradient(tx, ty, x, y);
        g.addColorStop(0, hexA(violet, 0));
        g.addColorStop(1, hexA(p.seg === p.path.length - 2 ? cyan : violet, 0.9));
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = p.seg === p.path.length - 2 ? cyan : violet;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const { x, y } = pos(i);
        if (n.glow > 0.01) {
          ctx.fillStyle = hexA(n.label ? violet : cyan, 0.18 * n.glow);
          ctx.beginPath();
          ctx.arc(x, y, n.size + 9 * n.glow, 0, Math.PI * 2);
          ctx.fill();
        }
        if (n.label) {
          ctx.fillStyle = colors.surface;
          ctx.strokeStyle = n.glow > 0.05 ? violet : hexA(colors.ink, 0.45);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x, y, n.size + 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = n.glow > 0.05 ? violet : hexA(colors.ink, 0.7);
          ctx.beginPath();
          ctx.arc(x, y, 1.6, 0, Math.PI * 2);
          ctx.fill();

          // Label
          const outward = Math.atan2(y - cy, x - cx);
          const lx = x + Math.cos(outward) * 16;
          const ly = y + Math.sin(outward) * 14;
          ctx.font = `500 10px ${colors.font}`;
          ctx.textAlign = Math.cos(outward) > 0.3 ? "left" : Math.cos(outward) < -0.3 ? "right" : "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = n.glow > 0.05 ? violet : muted;
          ctx.fillText(n.label, lx, ly);
        } else {
          ctx.fillStyle = n.glow > 0.05 ? cyan : hexA(colors.ink, dark ? 0.45 : 0.32);
          ctx.beginPath();
          ctx.arc(x, y, n.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Core
      const coreR = Math.max(14, R * 0.085);
      const cg = ctx.createRadialGradient(cx - coreR * 0.3, cy - coreR * 0.3, 0, cx, cy, coreR);
      cg.addColorStop(0, cyan);
      cg.addColorStop(1, violet);
      ctx.fillStyle = hexA(violet, 0.12 + coreGlow * 0.2);
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * (1.9 + coreGlow * 0.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();

      // Rotating dashed ring around core
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.25);
      ctx.strokeStyle = hexA(violet, 0.55);
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 2.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.setLineDash([]);
    };

    const step = (dt: number) => {
      time += dt;
      positionNodes();
      if (Math.floor(time * 2) !== Math.floor((time - dt) * 2)) computeLinks();

      // Pointer repulsion
      for (const n of nodes) {
        let tx = 0;
        let ty = 0;
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d = Math.hypot(dx, dy);
          const reach = 110;
          if (d < reach && d > 0.001) {
            const f = (1 - d / reach) ** 2 * (n.label ? 10 : 22);
            tx = (dx / d) * f;
            ty = (dy / d) * f;
          }
        }
        n.ox += (tx - n.ox) * Math.min(1, dt * 6);
        n.oy += (ty - n.oy) * Math.min(1, dt * 6);
        n.glow = Math.max(0, n.glow - dt * 1.4);
      }
      coreGlow = Math.max(0, coreGlow - dt * 1.2);

      nextPulse -= dt;
      if (nextPulse <= 0 && pulses.length < 5) {
        spawnPulse();
        nextPulse = 0.9 + Math.random() * 1.1;
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += dt * p.speed * 1.6;
        if (p.t >= 1) {
          const arrived = p.path[p.seg + 1];
          if (arrived === -1) coreGlow = 1;
          else nodes[arrived].glow = 1;
          p.seg++;
          p.t = 0;
          if (p.seg >= p.path.length - 1) pulses.splice(i, 1);
        }
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      step(dt);
      draw();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.x > -40 && pointer.y > -40 && pointer.x < width + 40 && pointer.y < height + 40;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const mo = new MutationObserver(() => {
      colors = readColors(canvas);
      if (!running) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    if (reduced) {
      // A single composed frame with a few lit stages.
      time = 4;
      positionNodes();
      computeLinks();
      nodes[1].glow = 1;
      nodes[3].glow = 0.7;
      coreGlow = 0.6;
      draw();
    } else {
      start();
    }

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label="Animated diagram: signals flow from outer nodes through ingest, embed, retrieve, rerank, memory and MCP stages into a central context core."
    />
  );
}

/** Hex (#rrggbb / #rgb) → rgba string with alpha. Passes through other formats. */
function hexA(color: string, alpha: number) {
  let c = color.trim();
  if (!c.startsWith("#")) return c;
  c = c.slice(1);
  if (c.length === 3) c = c.split("").map((ch) => ch + ch).join("");
  const n = parseInt(c, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
