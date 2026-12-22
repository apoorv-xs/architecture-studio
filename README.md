# Architecture & Interior Studio Template #1

Cloneable 2026 flagship template built with **Next.js App Router**, **Lenis**, **GSAP ScrollTrigger**, and a restrained single-canvas **Three.js** desktop hover shader (with zero-overhead CSS fallback on mobile and `prefers-reduced-motion`).

## Re-skin for any studio in under 1 hour

Edit a single file: `src/config/site.config.ts`.

It drives:
- Studio name, monogram, tagline, and coordinates
- Daylight Limestone (`#ECEAE5` / `#161616`) & Evening Basalt (`#141311` / `#EFECE6`) tokens
- Live local city clock (`timeZone`, `cityCode`, `timeZoneLabel`, e.g., `TRV IST` or `DXB GST`)
- Currency switcher (`INR`, `AED`, `GBP`) and indicative budget bands
- Selected Works index (typology filters, Grid/List cursor-preview view, material swatches, Before/After slider imagery)
- Process accordion stages and 2-step WhatsApp/email brief qualifier

## Commands

```bash
npm install
npm run dev      # http://localhost:3001
npm run lint     # strict TypeScript check (tsc --noEmit)
npm run build    # production build
```

## Guardrails

- Zero em-dashes in copy
- DPR capped at `1.5`, WebGL paused off-screen via `IntersectionObserver`
- `prefers-reduced-motion` respected globally
- Keyboard-accessible Before/After spatial slider (`role="slider"`)
