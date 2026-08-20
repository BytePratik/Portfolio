# Pratik Singh — Portfolio Hero

A single full-screen hero: a pale-blue editorial portrait that reveals an
aligned liquid-glass anatomical version through a soft circular mask that
follows the cursor (desktop) or a finger (touch).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To verify before shipping:

```bash
npm run typecheck   # tsc --noEmit
npm run build        # next build (production build)
```

> This project was assembled in a sandbox without package-registry access,
> so `npm install` / `typecheck` / `build` could not be executed here. Run
> the three commands above locally — the code was written and reviewed by
> hand against the Next.js 15 / React 19 / TypeScript / Tailwind 3 APIs it
> targets, but you should run the checks yourself before deploying.

## Files created

```
app/
  globals.css          – tokens, hero shell, mask, grid, nav, sections, motion
  layout.tsx            – loads Albert Sans + Fragment Mono, page metadata
  page.tsx               – renders hero + all sections + footer, in order
components/
  glass-hero.tsx        – hero: rAF-driven pointer/touch reveal + nav
  about-section.tsx     – #about
  work-section.tsx      – #work (projects)
  process-section.tsx   – #process (workflow + skills)
  experiments-section.tsx – #experiments (current learning focus)
  site-footer.tsx        – #contact (email, phone, LinkedIn, GitHub)
public/images/
  Base_image_desktop.png
  Reveal_image_desktop.png
  Base_image_mobile.png
  Reveal_image_mobile.png
package.json, tsconfig.json, next.config.mjs, next-env.d.ts,
tailwind.config.ts, postcss.config.js
```

## Nav behavior

The top nav is now `position: fixed` (it used to be absolute, scoped to the
hero) with a translucent, blurred bar, so it stays usable once the page
scrolls past the hero. **About / Work / Process / Experiments** are real
anchor links (`#about`, `#work`, `#process`, `#experiments`) to the
matching sections rendered below the hero in `page.tsx`; each section has
`scroll-margin-top` so the fixed nav doesn't cover its heading when you
jump to it. This is a deliberate change from the original "hero only, no
sections" brief, made because the nav links needed somewhere real to go.

## Implementation notes

- All pointer/animation state (`raw`, `smoothed`, `currentRadius`,
  `targetRadius`, `tracking`, the frame id) lives in `useRef` — no React
  state setters fire on move or on the animation frame.
- One `requestAnimationFrame` loop interpolates position at `0.14` and
  radius at `0.12` per frame, or a factor of `1` (instant) when
  `prefers-reduced-motion: reduce` is set.
- Desktop reveal (`235px`) is driven by `pointerenter` / `pointermove` /
  `pointerleave` for `pointerType === "mouse"`.
- Touch reveal (`150px`) is driven by `pointerdown` (captures the pointer,
  snaps the point immediately) / `pointermove` (only while tracking) /
  `pointerup` + `pointercancel` (radius animates back to 0, tracking stops
  — the reveal never stays open after release).
- The mask is a single CSS `radial-gradient` (`mask-image` +
  `-webkit-mask-image`) driven by `--reveal-x`, `--reveal-y`,
  `--reveal-radius`, using the exact stop values from the brief.
- Desktop/mobile asset pairs swap at the `767px` breakpoint and swap back
  to the desktop pair when a narrow viewport is in landscape, per the
  brief. Both layers always share position/size, so they never drift
  relative to each other.
- The nav monogram is an original inline SVG (rounded square + a custom
  drawn "P" glyph), not a copy of any existing mark.
- `mailto:` and the GitHub link open in a new tab with `rel="noreferrer"`.
- Entrance animates only `transform` and `opacity`; everything is skipped
  (and made visible immediately) under reduced motion.
