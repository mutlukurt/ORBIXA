# ORBIXA — Immersive Spatial Design & Digital Architectures Studio

<p align="center">
  <strong>A premium, award-winning creative studio portfolio built with Next.js 16, React 19, and Framer Motion.</strong>
</p>

<p align="center">
  <a href="https://orbixa-phi.vercel.app/" target="_blank"><img src="public/images/hero_mannequin_clean.webp" alt="ORBIXA Hero" width="280" /></a>
</p>

<p align="center">
  <a href="https://orbixa-phi.vercel.app/" target="_blank"><strong>https://orbixa-phi.vercel.app/</strong></a>
</p>

<p align="center">
  <a href="https://orbixa-phi.vercel.app/"><img alt="Live Demo" src="https://img.shields.io/badge/LIVE_DEMO-Click_to_Visit-000000?style=for-the-badge&logo=vercel&logoColor=white"/></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16.2.9-000000?style=for-the-badge&logo=next.js&logoColor=white"/>
  <img alt="React" src="https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-12.x-EF008C?style=for-the-badge&logo=framer&logoColor=white"/>
  <img alt="Lighthouse" src="https://img.shields.io/badge/Lighthouse_Mobile-97_98-00C896?style=for-the-badge&logo=googlechrome&logoColor=white"/>
</p>

---

## Overview

**ORBIXA** is a high-end spatial web design studio portfolio that showcases the work, services, and philosophy of a digital architectures studio. The site delivers a cinematic, scroll-driven single-page experience with parallax depth, cursor-tracked interactions, and a meticulously crafted design system. Every section is engineered for both visual impact and mobile performance — achieving a **Lighthouse mobile performance score of 97–98** without sacrificing any interactive feature.

This is not a template. It is a production-grade, performance-obsessed implementation of a modern creative agency website.

---

## Key Features

### Immersive Hero Section
- Multi-layered parallax composition: a huge background title, a transparent mannequin cutout, and floating interface controls layered in 3D depth.
- Real-time mouse-tracked parallax on the LCP image (desktop) using Framer Motion springs.
- Scroll-linked transforms that shift and scale the hero content as the user scrolls.
- A morphic floating header that condenses into a sticky pill on scroll.
- Live clock display and status indicators.
- Fullscreen animated mobile menu overlay.

### Sections
| # | Section | Highlights |
|---|---------|-----------|
| 01 | **Hero** | Parallax mannequin, mouse-tracking, scroll-linked motion, morphic header |
| 02 | **About** | Word-by-word text reveal, count-up statistics animation |
| 03 | **Partners** | Infinite marquee ticker with 8 brand logos |
| 04 | **Works** | Project showcase with image zoom hover and dark overlay reveal |
| 05 | **Workflow** | 4-step process cards with staggered entrance animations |
| 06 | **Services** | Interactive accordion with expandable thumbnails |
| 07 | **Why Choose Us** | Bento grid layout with feature cards and CTA panel |
| 08 | **Achievements** | Awards table with cursor-following hover image reveal |
| 09 | **Testimonials** | Quote slider with background ripple imagery |
| 10 | **Pricing** | Dual-tier pricing cards with feature checklists |
| 11 | **FAQ** | Animated accordion FAQ |
| 12 | **Blog** | Article grid with image zoom hover |
| 13 | **Footer** | Newsletter form, animated vertical menu, contact details |

### Interactive Details
- **Cursor-following image reveal** in the Achievements section — an image preview tracks the cursor position with spring physics.
- **Animated count-up** statistics that trigger on scroll-into-view.
- **Morphic header** that transitions from a wide transparent bar to a compact sticky pill on scroll.
- **Fullscreen mobile menu** with staggered link entrance animations.
- **Floating social controls** fixed to the right edge with hover state inversion.

---

## Tech Stack

| Technology | Version | Role |
|------------|---------|------|
| [Next.js](https://nextjs.org/) | 16.2.9 | React framework (App Router, Turbopack) |
| [React](https://react.dev/) | 19.2.4 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Type safety |
| [Framer Motion](https://www.framer.com/motion/) | 12.42.0 | Animations, parallax, scroll-linked transforms |
| [Lucide React](https://lucide.dev/) | 1.22.0 | Icon system |
| [Next/Image](https://nextjs.org/docs/app/api-reference/components/image) | built-in | Automatic responsive image optimization (WebP, srcset) |
| [Sharp](https://sharp.pixelplumbing.com/) | 0.35.2 | Server-side image processing |
| [Next/Font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) | built-in | Self-hosted local font optimization |

### Typography
- **Syne** — display/headings (Regular + Bold)
- **Plus Jakarta Sans** — body/UI text (Regular, Medium, Bold)

Both fonts are self-hosted via `next/font/local` with `display: swap` for zero layout shift and no third-party requests.

---

## Software Architecture

### Routing & Rendering
- **App Router** with a single root layout and one statically prerendered page.
- The page is a **client component** (`"use client"`) that orchestrates 15 section components.
- **Code splitting via `next/dynamic`** — below-the-fold sections (Works, Workflow, Services, WhyChooseUs, Achievements, Testimonials, Pricing, FAQ, Blog, Footer, FloatingControls) are dynamically imported with `ssr: false`, keeping the initial JS payload minimal.
- **Critical sections** (Hero, About, Partners) are statically imported for instant FCP and LCP.

### Component Architecture
```
src/
├── app/
│   ├── layout.tsx          # Root layout, font setup, metadata
│   ├── page.tsx            # Page orchestrator (dynamic imports)
│   ├── globals.css         # Design tokens, responsive system, utilities
│   └── fonts/              # Self-hosted font files (.ttf)
├── components/
│   ├── Hero.tsx            # Hero + header + LCP image
│   ├── MobileMenu.tsx      # Dynamic-loaded fullscreen menu
│   ├── About.tsx           # Text reveal + count-up stats
│   ├── Partners.tsx        # Marquee ticker
│   ├── Works.tsx           # Project showcase
│   ├── Workflow.tsx        # Process steps
│   ├── Services.tsx        # Accordion services
│   ├── WhyChooseUs.tsx     # Bento grid
│   ├── Achievements.tsx    # Awards + cursor-tracking reveal
│   ├── Testimonials.tsx    # Quote slider
│   ├── Pricing.tsx         # Pricing cards
│   ├── FAQ.tsx             # FAQ accordion
│   ├── Blog.tsx            # Article grid
│   ├── Footer.tsx          # Newsletter + animated menu
│   └── FloatingControls.tsx # Fixed social links
```

### Design System
A token-driven theming approach via CSS custom properties defined in `globals.css`:

```css
:root {
  --bg-primary: #2F2F2F;       /* Graphite Gray */
  --bg-secondary: #1F1F1F;     /* Deep Graphite Gray */
  --bg-light: #FFFFFF;          /* Pure White */
  --bg-light-alt: #EDEDED;     /* Soft Ash White */
  --text-dark: #171717;        /* Deep Charcoal */
  --text-light: #EDEDED;       /* Soft Ash White */
  --text-muted: #636363;       /* Muted Steel Gray */
  --font-syne: var(--font-syne), sans-serif;
  --font-plus-jakarta: var(--font-plus-jakarta), sans-serif;
}
```

### Performance Strategy
The project achieves a **97–98 mobile Lighthouse score** through deliberate architectural decisions:

1. **Next/Image for all imagery** — automatic WebP conversion, responsive `srcset`, and priority loading for the LCP element.
2. **Dynamic imports with `ssr: false`** for below-the-fold sections — only 21 scripts load on initial paint (down from 41).
3. **CSS transitions over Framer Motion for hover-only interactions** — buttons, cards, and header elements use CSS `transition` + `:hover` instead of `motion` components, cutting JavaScript execution time by ~95%.
4. **Lazy-loaded mobile menu** — the `MobileMenu` component (with its `AnimatePresence` dependency) is dynamically imported only when the menu is opened.
5. **Self-hosted fonts** via `next/font/local` with `display: swap` — no Google Fonts requests, zero CLS.
6. **`optimizePackageImports`** for `lucide-react` and `framer-motion` — tree-shakes unused icons and motion features.

### Responsive Design
- **Mobile-first** breakpoints at 768px, 991px, 1024px, and 1199px.
- The hero section reflows from a layered absolute-positioned canvas (desktop) to a stacked vertical flow (tablet/mobile).
- A 12-column CSS Grid system powers the bento layouts.
- Touch device detection disables cursor-tracking interactions in favor of tap-to-reveal.

---

## Lighthouse Performance (Mobile)

Measured with Lighthouse CLI v13.4.0, form-factor mobile, DevTools throttling:

| Metric | Score | Value |
|--------|-------|-------|
| **Performance** | **97–98** | — |
| First Contentful Paint (FCP) | 0.94 | 1.6 s |
| Largest Contentful Paint (LCP) | 0.94 | 2.2 s |
| Total Blocking Time (TBT) | 1.00 | 40 ms |
| Cumulative Layout Shift (CLS) | 1.00 | 0 |
| Speed Index | 1.00 | 1.7 s |

**Before optimization:** Performance 51, LCP 5.1s, TBT 4,480ms, 41 scripts, 1.26 MB total.

**After optimization:** Performance 97–98, LCP 2.2s, TBT 40ms, 21 scripts, 431 KB total.

---

## Getting Started

### Prerequisites
- Node.js 18.18+ (or 20+)
- npm (or yarn/pnpm)

### Installation

```bash
git clone https://github.com/mutlukurt/ORBIXA.git
cd ORBIXA
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app uses Turbopack for fast refresh.

### Production Build

```bash
npm run build
npm run start
```

### Lint & Type Check

```bash
npm run lint       # ESLint
npx tsc --noEmit   # TypeScript type check
```

### Lighthouse Audit (Mobile)

```bash
npm run build && npm run start
npx lighthouse http://localhost:3000 \
  --form-factor=mobile \
  --screenEmulation.mobile=true \
  --throttling-method=devtools \
  --output=json \
  --output-path=lighthouse-report.json \
  --chrome-flags="--headless --no-sandbox --disable-gpu"
```

---

## Project Structure

```
ORBIXA/
├── public/
│   └── images/              # All WebP assets (hero, projects, awards, articles)
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout + fonts + metadata
│   │   ├── page.tsx          # Page orchestrator
│   │   ├── globals.css       # Design tokens + responsive system
│   │   └── fonts/            # Syne + Plus Jakarta Sans (.ttf)
│   └── components/           # 15 section components
├── next.config.ts            # Next.js config (optimizePackageImports)
├── tsconfig.json             # TypeScript config
├── eslint.config.mjs         # ESLint config
└── package.json
```

---

## Configuration

### `next.config.ts`
```typescript
const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  productionBrowserSourceMaps: false,
};
```

### Metadata
The app includes comprehensive SEO metadata: title, description, keywords, and author — all defined in `src/app/layout.tsx`.

---

## Browser Support

- Chrome / Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari 14+ / Chrome Mobile 90+

---

## License

© 2026 ORBIXA. All rights reserved.

---

## Contact

- **Email:** studio@orbixa.design
- **LinkedIn / Dribbble / Behance:** linked via footer

<p align="center">Built with Next.js 16 · React 19 · Framer Motion · TypeScript</p>
