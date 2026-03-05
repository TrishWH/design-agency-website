# Project Context

- **Owner:** Trish Winter-Hunt
- **Project:** Design agency website
- **Stack:** Astro 5, Tailwind CSS v4, TypeScript (strict)
- **Created:** 2026-03-04

## Learnings

<!-- Append new learnings below. Each entry is something lasting about the project. -->

📌 Team update (2026-03-04T00:00:00Z): Project scaffolded with Astro 5 + Tailwind CSS v4 + TypeScript (strict). Landing page sections: Hero, Services, PortfolioGrid, About, Contact, Footer. Brand tokens: brand-600 #4c6ef5, neutral-900 #212529. No CMS, no SSR, no framework islands yet. — decided by Mal

📌 Design system update (2026-03-04T01:00:00Z): Inara replaced indigo brand tokens with warm coral (brand-600: #c64a26), warm stone neutrals (neutral-900: #201d19), and new sage accent scale (accent-500: #558069). Added Sora as display font (font-display) paired with Inter (font-sans). All 7 components updated with font-display on headings/logos. Token names brand-*/neutral-* unchanged — no class breakage. New accent-* scale added. Full reference: src/styles/DESIGN-SYSTEM.md. Build clean. — decided by Inara

📌 Portfolio grid rebuild (2026-03-04T17:13:00Z): Rebuilt PortfolioGrid.astro from scratch. Key decisions:
- **Zigzag grid layout**: 3-col desktop grid with alternating wide (col-span-2) + standard (col-span-1) items creating an asymmetric, editorial rhythm. Pattern: wide+std / std+wide / wide+std across 3 rows. Falls back to 2-col on tablet, 1-col on mobile.
- **Richer data model**: Projects now have title, category, description, year, gradient (inline CSS using design system custom properties), and size ('wide' | 'standard').
- **Inline CSS gradients**: Used `linear-gradient()` with `var(--color-*)` tokens directly in style attributes to avoid Tailwind v4 gradient utility naming uncertainty. Each project gets a distinct color story from brand/accent/neutral palettes.
- **Premium hover interactions**: Overlay slides up with description + "View project →" arrow on card hover. Gradient background scales 1.04× with eased timing. Monogram rotates slightly. All CSS transitions, no JS animations.
- **Client-side category filtering**: Inline `<script>` with filter pill buttons using `aria-pressed` for a11y. Filters show/hide cards via `display:none`. When filtered, wide items lose `lg:col-span-2` for a uniform 3-col grid; restored on "All".
- **Accessibility**: `role="img"` + `aria-label` on gradient placeholders, `aria-hidden` on decorative monograms/overlays, `aria-label` on card links with full context, `role="group"` on filter bar, focus-visible outlines using brand-500.
- **Design system compliance**: font-display only on h2, font-sans (Inter) on h3/body/buttons, brand-600 eyebrow, rounded-2xl cards, py-24 md:py-32 section padding, max-w-7xl container.
- File: `src/components/PortfolioGrid.astro`. Build clean.

📌 Team review (2026-03-04T03:00:00Z): All 4 agents reviewed full codebase. Mal found 3 launch blockers (no mobile nav, form submits nowhere, no required attrs), DESIGN-SYSTEM.md garbled, unused Sora 300/400 weights, hardcoded stat. Inara found 16 design compliance issues (hardcoded RGB in overlay, missing reduced-motion, portfolio h3 undersized). Kaylee flagged no scroll-margin-top, fragile filter JS, suggested component extraction + scroll animations. Zoe found 18 a11y issues (4 critical, 8 major, 6 minor), zero test infra, proposed 5-phase test strategy. All agents converged on top priorities: mobile nav, form handling, reduced-motion, skip link. Consolidated into decisions.md. — sync review
