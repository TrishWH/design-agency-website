# Squad Decisions

## Active Decisions

### 2026-03-04: Project Structure & Tech Stack

**By:** Mal  
**Date:** 2026-03-04  
**Status:** Active

**What:**
- Framework: **Astro 5** — static-first, zero JS by default.
- Styling: **Tailwind CSS v4** — utility-first, Vite plugin (no PostCSS config).
- Fonts: **Inter** (Google Fonts).
- Language: **TypeScript (strict)**.
- CMS: None (deferred). Static Astro components for now.
- Deployment: TBD (Vercel, Netlify, or Cloudflare Pages).
- No React/Vue/Svelte — Astro components only. Islands can be added later.
- No database, no SSR, no user accounts.

**Why:**
- Content-heavy portfolio site ships fastest as static HTML with Astro.
- Tailwind v4 eliminates PostCSS boilerplate and integrates natively with Vite.
- TypeScript catches errors early; Astro has first-class support.
- CMS and deployment decisions deferred until requirements solidify.

**Design tokens (updated 2026-03-04 by Inara):**
- `brand-600: #c64a26` (primary accent — warm coral)
- `neutral-900: #201d19` (headings/dark surfaces — warm stone)
- `accent-500: #558069` (secondary — sage green) — **new**
- `font-display: Sora` (display headings, logos, stat numbers) — **new**
- `font-sans: Inter` (body text)

**Directory structure:**
```
src/components/   — Reusable Astro components
src/content/      — Markdown/MDX content (future)
src/layouts/      — Page layouts (BaseLayout)
src/pages/        — Route-based pages
src/styles/       — Global CSS (Tailwind + custom properties)
public/images/    — Static images
```

### 2026-03-04: Design System — Color & Typography

**By:** Inara (Designer)  
**Date:** 2026-03-04  
**Status:** Active

**What:**
- Replaced indigo brand palette (#4c6ef5) with warm coral (#c64a26 primary on white).
- Replaced cool blue-gray neutrals with warm stone tones (hue ~25-40°, low saturation).
- Added sage green accent scale (accent-50 through accent-950) for secondary use.
- Added Sora as display font for h1, h2, logo, stat numbers. Kept Inter for body.
- Trimmed Inter weights to 400-700; Sora loads 300, 400, 600, 700, 800.
- Token names (`brand-*`, `neutral-*`) unchanged — no class breakage. New `accent-*` scale added.

**Why:**
- Indigo is ubiquitous in SaaS; coral differentiates a creative studio.
- Warm stone neutrals communicate craft over clinical.
- Sora/Inter pairing creates clear display vs. body hierarchy.
- All color pairings verified for WCAG AA compliance.

**Files modified:** `src/styles/global.css`, `src/layouts/BaseLayout.astro`, all 7 components in `src/components/`.  
**Files created:** `src/styles/DESIGN-SYSTEM.md` (complete token reference).

### 2026-03-04: Portfolio Grid Layout Pattern

**By:** Kaylee (Frontend Dev)  
**Date:** 2026-03-04  
**Status:** Active

**What:**
- Portfolio grid uses a **zigzag asymmetric layout** on desktop: 3-column CSS grid with items alternating wide (col-span-2) and standard (col-span-1).
- When a category filter is active, items collapse to uniform single-column-span grid.
- Hover overlays reveal project description and arrow CTA.
- Category filter pills use `aria-pressed` for accessibility.
- Gradient placeholders use inline `style` with CSS custom properties from design system tokens.
- First client-side `<script>` in the project (filter interaction).

**Why:**
- Uniform grids feel generic for a design agency; zigzag creates editorial visual hierarchy.
- Layout degrades gracefully: 2-col tablet, 1-col mobile.
- Filtering switches to uniform grid to prevent gaps from hidden col-span-2 items.
- Inline style avoids Tailwind v4 gradient naming issues.

**Impact:**
- Project data now includes `size` field (`'wide' | 'standard'`). Future projects need this assigned.
- `src/components/PortfolioGrid.astro` rebuilt — previous markup replaced entirely.

---

## Governance

- All meaningful changes require team consensus
- Document architectural decisions here
- Keep history focused on work, decisions focused on direction
