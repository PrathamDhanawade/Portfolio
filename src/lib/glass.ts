"use client";

import { useSyncExternalStore } from "react";
import { FRAGMENT, VERTEX } from "@/components/liquid-glass/engine";

/**
 * The glass engine compiles its shader synchronously, which can freeze the page for seconds on a
 * first visit (some GPU drivers are slow, and nothing is cached yet). So the same program is
 * compiled here first, without blocking, once the page is idle. The engine then finds it in the
 * browser's shader cache. Until then, and where it can't run, surfaces keep their CSS look.
 */
let ready = false;
let started = false;
const listeners = new Set<() => void>();

function finish() {
  ready = true;
  listeners.forEach((l) => l());
}

function warm() {
  const gl = document.createElement("canvas").getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  });
  const parallel = gl?.getExtension("KHR_parallel_shader_compile");
  // Without background compilation the freeze can't be avoided: keep the CSS look.
  if (!gl || !parallel) return;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);

  const poll = () => {
    if (gl.isContextLost()) return;
    if (!gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      window.setTimeout(poll, 100);
      return;
    }
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) finish();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
  window.setTimeout(poll, 100);
}

function start() {
  if (started) return;
  started = true;
  const idle = () => ("requestIdleCallback" in window ? window.requestIdleCallback(warm, { timeout: 2000 }) : globalThis.setTimeout(warm, 300));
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

/** True once liquid glass can be drawn without freezing the page. */
export const useGlassReady = () =>
  useSyncExternalStore(
    subscribe,
    () => ready,
    () => false,
  );
