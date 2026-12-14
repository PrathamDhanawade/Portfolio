# Liquid Glass UI

From https://github.com/bilalgursen/liquid-glass at commit `ce60ac1` (MIT, see `LICENSE`).

Only the files this site uses are here: `engine.ts`, `dom-snapshot.ts`, `glass-layer.tsx`,
`glass-card.tsx` and `glass-lens.tsx`.

One change: `VERTEX` and `FRAGMENT` in `engine.ts` are exported, so `src/lib/glass.ts` can
compile the shader in the background. Everything else is the original. Change the look in
`src/components/ui/Glass.tsx`, not here.
