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

### 2026-03-04: Team Review — Consolidated Findings

**By:** Mal (Lead), Inara (Designer), Kaylee (Frontend Dev), Zoe (Tester)  
**Date:** 2026-03-04  
**Status:** Active — Pending fixes

**Context:** All four agents independently reviewed the full codebase. Findings below are deduplicated and consolidated from all reviews.

#### Launch Blockers (Critical)

| # | Issue | Agents | Files |
|---|-------|--------|-------|
| 1 | **No mobile navigation.** Header nav and CTA use `hidden md:flex` — zero nav below 768px. Need hamburger toggle, drawer/slide-down, focus trap, `aria-expanded`, scroll lock. | Mal, Inara, Kaylee, Zoe | `Header.astro` |
| 2 | **Contact form non-functional.** No `action`, no `method`, no JS handler — submit does nothing. | Mal, Kaylee, Zoe | `Contact.astro` |
| 3 | **No `required` attributes on form fields.** No `aria-required`, no visual required indicators, no client-side validation, no error messages (`aria-describedby`, `aria-invalid`). Missing `autocomplete` attrs. | Mal, Kaylee, Zoe | `Contact.astro` |
| 4 | **No `prefers-reduced-motion` support.** `scroll-behavior: smooth` unconditional. All hover transitions/transforms run regardless of user preference. Vestibular disorder concern. | Inara, Kaylee, Zoe | `global.css`, all components |
| 5 | **No skip-to-content link.** Keyboard users must tab through full header on every page load. `<main>` also lacks `id`. | Inara, Kaylee, Zoe | `BaseLayout.astro`, `index.astro` |
| 6 | **Portfolio card links are dead.** All 6 cards use `<a href="#">` — misleading for AT users, navigates to page top. | Zoe | `PortfolioGrid.astro` |

#### Major Issues

| # | Issue | Agents | Files |
|---|-------|--------|-------|
| 7 | **DESIGN-SYSTEM.md garbled.** Lines 1–199 are reversed/duplicated content; lines 200–329 are clean. Delete top half. | Mal | `DESIGN-SYSTEM.md` |
| 8 | **Hardcoded RGB in portfolio overlay.** `rgb(18 15 13)` instead of CSS variable for neutral-950. Breaks single-source-of-truth. | Inara | `PortfolioGrid.astro` |
| 9 | **Color contrast failures.** `neutral-500` on white = 3.7:1 (fails AA). `neutral-400` on white = 2.7:1 (fails AA). Affects portfolio category text, footer copyright, About stat labels. | Zoe | `PortfolioGrid.astro`, `Footer.astro`, `About.astro` |
| 10 | **Portfolio card h3 uses `text-lg` not `text-xl`.** Inconsistent with Services card titles; diminishes portfolio hierarchy. | Inara | `PortfolioGrid.astro` |
| 11 | **No `aria-live` region for portfolio filter.** Screen reader users get no announcement when filter results change. | Kaylee, Zoe | `PortfolioGrid.astro` |
| 12 | **No `scroll-margin-top` on sections.** Anchor nav lands under fixed header. | Kaylee | All section components |
| 13 | **`<nav>` missing `aria-label`.** Won't differentiate from future nav landmarks. | Zoe | `Header.astro` |
| 14 | **Hero section missing `id`.** Cannot be targeted by skip/anchor links. | Zoe | `Hero.astro` |
| 15 | **Render-blocking Google Fonts.** External CSS blocks first paint. 9 font weights loaded; Sora 300/400 unused. Recommend self-hosting or trimming to 5 weights. | Mal, Kaylee, Zoe | `BaseLayout.astro` |
| 16 | **Fragile portfolio filter JS.** Hardcoded Tailwind class names in script; `display:none` with no transition. Recommend data-attribute pattern + CSS animation. | Mal, Kaylee | `PortfolioGrid.astro` |

#### Minor Issues

| # | Issue | Agents | Files |
|---|-------|--------|-------|
| 17 | Portfolio watermark letter missing `font-display` class | Inara | `PortfolioGrid.astro` |
| 18 | Hero bottom padding `pb-20` should be `pb-24` for consistency | Inara | `Hero.astro` |
| 19 | Hero eyebrow `mb-6` vs standard `mb-4` | Inara | `Hero.astro` |
| 20 | Services card description missing explicit `text-base` | Inara | `Services.astro` |
| 21 | No `:active` press states on any interactive element | Inara, Kaylee | All buttons/links |
| 22 | No button disabled/loading states for contact form | Inara | `Contact.astro` |
| 23 | Input focus ring pattern diverges from global `:focus-visible` | Inara | `Contact.astro`, `global.css` |
| 24 | Hardcoded "4 years running" stat — should compute dynamically | Mal | `About.astro` |
| 25 | Empty `src/content/` and `public/images/` directories | Mal | — |
| 26 | Portfolio keyboard overlay only on `:hover`, needs `:focus-within` | Kaylee | `PortfolioGrid.astro` |
| 27 | Placeholder text contrast `neutral-400` too low | Zoe | `Contact.astro` |
| 28 | Hero decorative blob missing `aria-hidden` | Zoe | `Hero.astro` |
| 29 | Sections missing `aria-labelledby` on headings | Zoe | All sections |
| 30 | Service card Unicode icons not hidden from SR | Zoe | `Services.astro` |
| 31 | Footer logo link indistinguishable from header logo for SR | Zoe | `Footer.astro` |

#### Suggested Enhancements (Post-Fix)

- Extract reusable SectionHeader, Button, Section wrapper components (Kaylee)
- Scroll-triggered entrance animations via IntersectionObserver (Kaylee)
- Hero content stagger animation on load (Kaylee)
- Astro View Transitions API for page navigation polish (Kaylee)
- Active nav indicator on scroll (Kaylee)
- Document transition/animation guidelines in DESIGN-SYSTEM.md (Inara)
- Establish dark mode strategy (document scope decision) (Inara)
- Set up test infrastructure: Vitest + Playwright + axe-core + ESLint + Lighthouse CI (Zoe)

#### Resolution Order

1. ~~Mobile navigation (Critical — #1)~~ ✅ Resolved 2026-03-04T04:00:00Z by Kaylee
2. Contact form: action + required + validation + error handling (#2, #3)
3. `prefers-reduced-motion` in global.css (#4)
4. Skip-to-content link + `<main id>` (#5)
5. Fix dead portfolio links (#6)
6. Clean DESIGN-SYSTEM.md (#7)
7. Color contrast fixes (#9)
8. Remaining major issues (#8, #10–#16)
9. Minor issues (#17–#31)
10. Test infrastructure setup

---

### 2026-03-04: Mobile Navigation Pattern

**By:** Kaylee (Frontend Dev)  
**Date:** 2026-03-04  
**Status:** Active

**What:**
- Slide-from-right mobile nav panel with animated hamburger-to-X toggle on `src/components/Header.astro`.
- Dark backdrop (neutral-950 at 60% opacity), `max-w-sm` white panel.
- CSS-only hamburger morphing — three `<span>` bars with `translateY` + `rotate` → X shape. No libraries.
- Manual focus trap (Tab/Shift+Tab wrap inside panel). No external dependencies.
- Body scroll lock via `body.mobile-menu-open { overflow: hidden }` with `:global()` scoping.
- `role="dialog"` on overlay container; `aria-expanded`, `aria-controls` on toggle button.
- `prefers-reduced-motion` respected — instant toggle instead of transitions.
- 48px+ touch targets. 4 close triggers: X button, backdrop click, Escape key, nav link click.
- Desktop nav completely unchanged.

**Why:**
- Launch blocker #1 from team review — zero navigation below `md` breakpoint.
- Slide-right panel over full-screen takeover feels more refined for a design agency.
- Manual focus trap keeps zero-dependency approach consistent with PortfolioGrid filter pattern.

**Impact:**
- Resolves team review issue #1 (critical).
- Zoe: Focus trap, aria attributes, reduced-motion support ready for a11y audit.
- Inara: Design system tokens used throughout. No custom colors.
- Mal: No new dependencies, no framework islands.

**Files modified:** `src/components/Header.astro`

---

## Governance

- All meaningful changes require team consensus
- Document architectural decisions here
- Keep history focused on work, decisions focused on direction
