# JUST FIT PRO — Strength & Performance Studio

A bespoke, editorial web experience for **JUST FIT PRO**, a private strength, conditioning, and recovery studio.

## Tech Stack
- **Vite** (vanilla ES modules)
- **GSAP + ScrollTrigger** (scroll choreography, pinned horizontal track, clip-path & text mask reveals)
- **Lenis** (smooth inertial scrolling synchronized with ScrollTrigger)
- **Plain CSS** with custom properties (no frameworks or UI kits)

## Running Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Architecture
- `src/styles/` — Design tokens, base typography/grain/accessibility rules, and asymmetric section layouts
- `src/modules/` — Modular JS per section (`preloader`, `nav`, `hero`, `manifesto`, `programs`, `space`, `coaches`, `membership`, `testimonials`, `footer`) plus `smoothScroll` and `cursor`
