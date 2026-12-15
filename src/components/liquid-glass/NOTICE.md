# Liquid Glass UI

From https://github.com/bilalgursen/liquid-glass at commit `ce60ac1` (MIT, see `LICENSE`).

Only the files this site uses are here: `engine.ts`, `dom-snapshot.ts`, `glass-layer.tsx`,
`glass-card.tsx`, `glass-lens.tsx`, and for the theme switch `controls/Switch.tsx`,
`controls/shared.ts` and `controls/glass/` (draw, physics, runtime, tokens, useGlassCanvas).
The switch needs `@ui-sdk/core` and `@ui-sdk/react`, pinned at `0.1.0-beta.13` as the kit says.

One change: `VERTEX` and `FRAGMENT` are exported from `engine.ts` and `controls/glass/runtime.ts`,
so `src/lib/glass.ts` can compile both shaders in the background. And `drawTrack` in
`controls/glass/draw.ts` takes `"top|…|bottom"` as its accent for a top-to-bottom gradient track. Everything else is the original. Change the look in
`src/components/ui/Glass.tsx`, not here.
