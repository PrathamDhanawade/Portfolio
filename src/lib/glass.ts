"use client";

import { useSyncExternalStore } from "react";
import { FRAGMENT, VERTEX } from "@/components/liquid-glass/engine";

/**
 * Both glass engines compile their shader synchronously, which can freeze the page for seconds
 * on a first visit (some GPU drivers are slow, and nothing is cached yet). So each program is
 * compiled here first, without blocking, once the page is idle; the engine then finds it in the
 * browser's shader cache. Until then, and where it can't run, surfaces keep their CSS look.
 *
 * - `surfaces`: the engine behind buttons, cards and lenses (liquid-glass/engine.ts).
 * - `controls`: the one behind the theme switch (liquid-glass/controls), loaded only when needed.
 */
type Part = "surfaces" | "controls";
const ready: Record<Part, boolean> = { surfaces: false, controls: false };
const listeners = new Set<() => void>();
let started = false;

function mark(part: Part) {
  ready[part] = true;
  listeners.forEach((l) => l());
}

/** Compiles one program in the background; resolves true once it has linked. */
function compile(vertex: string, fragment: string, attributes: string[] = []) {
  return new Promise<boolean>((resolve) => {
    const gl = document.createElement("canvas").getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    const parallel = gl?.getExtension("KHR_parallel_shader_compile");
    // Without background compilation the freeze can't be avoided: keep the CSS look.
    if (!gl || !parallel) return resolve(false);

    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return resolve(false);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    // The same bindings the engine makes, so the browser's cache recognises the program.
    attributes.forEach((name, i) => gl.bindAttribLocation(program, i, name));
    gl.linkProgram(program);

    const poll = () => {
      if (gl.isContextLost()) return resolve(false);
      if (!gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        window.setTimeout(poll, 100);
        return;
      }
      resolve(!!gl.getProgramParameter(program, gl.LINK_STATUS));
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
    window.setTimeout(poll, 100);
  });
}

async function warm() {
  if (await compile(VERTEX, FRAGMENT)) mark("surfaces");
  const runtime = await import("@/components/liquid-glass/controls/glass/runtime");
  if (await compile(runtime.VERTEX, runtime.FRAGMENT, ["aPos", "aUv"])) mark("controls");
}

function start() {
  if (started) return;
  started = true;
  const idle = () =>
    "requestIdleCallback" in window ? window.requestIdleCallback(() => void warm(), { timeout: 2000 }) : globalThis.setTimeout(() => void warm(), 300);
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
  };
}

const useReady = (part: Part) =>
  useSyncExternalStore(
    subscribe,
    () => ready[part],
    () => false,
  );

/** True once buttons, cards and lenses can draw liquid glass without freezing the page. */
export const useGlassReady = () => useReady("surfaces");
/** True once the glass switch can draw without freezing the page. */
export const useGlassControlsReady = () => useReady("controls");
