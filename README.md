# Strata Studio Website

Flagship creative design and frontend engineering studio website built with **React 19**, **Vite 6**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

## Prerequisites

- Node.js 20+ (verified on Node v26.14.0)
- npm 10+

## Commands

Run from `website/`:

```bash
npm install      # Install dependencies
npm run dev      # Start local Vite dev server (http://localhost:5173)
npm run lint     # Strict TypeScript typecheck (tsc --noEmit)
npm run build    # Typecheck + production bundle to dist/
npm run preview  # Serve production build locally
```

## Architecture Map

- `index.html` — Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), Open Graph metadata, inline SVG favicon, and `ProfessionalService` JSON-LD.
- `src/index.css` — Deep-slate surface tokens, hairline borders, specular elevation utilities, focus-visible ring, and architectural grid styles.
- `src/lib/motion.ts` — Shared editorial easing curves, tactile spring physics, and `VIEWPORT_ONCE` reveal settings.
- `src/data/studioData.ts` — Studio metrics, case studies, 4-week sprint cadence, scope estimator tiers/add-ons, and testimonials.
- `src/components/`:
  - `Navbar.tsx` — Sticky header with scroll-spy `layoutId` pill, `⌘K` command trigger, and accessible mobile drawer.
  - `HeroSection.tsx` & `HeroWorkbench.tsx` — Flagship hero + live 3-tab interactive studio workbench (Product UI states, live Token Engine with CSS export, and runnable Perf Audit pipeline).
  - `CapabilitiesBento.tsx` — 4 interactive micro-demos (density switcher, calibrated spring physics track, route vitals budget, instant search/filter table).
  - `CaseStudies.tsx` — Filterable client work with custom UI architecture visuals and deep-dive modal.
  - `ProcessSection.tsx` — Interactive 4-week sprint blueprint.
  - `ScopeEstimator.tsx` — Live fixed-fee sprint estimator that hands its configured scope directly to the inquiry modal.
  - `CommandPalette.tsx` — Global `⌘K` / `Ctrl+K` launcher with fuzzy search, keyboard navigation, email copy, and layout grid overlay toggle.
  - `InquiryModal.tsx` — Validated sprint intake modal with focus restoration and confirmation state.
