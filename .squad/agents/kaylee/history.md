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

📌 Mobile nav implementation (2026-03-04T17:35:00Z): Built full mobile navigation in Header.astro. Key patterns & decisions:
- **Slide-from-right panel**: Chose a max-w-sm white panel sliding from the right over a dark backdrop (neutral-950/60). Feels premium and aligned with the warm stone aesthetic — white panel keeps the agency-clean vibe, dark overlay creates focus.
- **Hamburger morphing**: Three `<span>` bars with CSS `transform` transitions (translateY + rotate) to morph into an X. No JS animation library needed. Middle bar fades via `opacity`.
- **Focus trap**: Manual focus-trap loop in the `<script>` — queries all focusable elements in the panel, wraps Tab/Shift+Tab between first and last. Returns focus to hamburger on close.
- **Accessibility**: `aria-expanded`, `aria-controls`, `aria-label` (dynamic label changes between Open/Close), `aria-hidden` on the menu container, `role="dialog"` on the panel overlay, focus-visible outlines using brand-500.
- **Close behaviors**: X button, backdrop click, Escape key, and nav link click all trigger `closeMenu()`. Smooth scroll to sections handled by CSS `scroll-behavior: smooth` already in global.css.
- **Body scroll lock**: Toggling `body.mobile-menu-open` class with `overflow: hidden` via `:global()` Astro scoping.
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` sets all transition durations to ~0ms for instant show/hide. No jarring animations for users who prefer reduced motion.
- **Touch targets**: Nav links use `min-h-[3rem]` (48px) with padding, CTA button likewise. Exceeds 48px WCAG tap target recommendation.
- **Design system compliance**: font-sans (Inter) on all nav links and buttons, font-display (Sora) on logo only, brand-600 accent dot, neutral-900 dark surfaces, rounded-full on CTA, rounded-xl on nav link hover states, neutral-100 borders.
- **Desktop nav untouched**: Existing `hidden md:flex` / `hidden md:inline-flex` classes preserved. Hamburger uses `md:hidden`. Zero desktop regressions.
- **Inline `<script>` pattern**: Matches the PortfolioGrid.astro filter pattern — vanilla DOM manipulation in an Astro inline script, no framework islands needed.
- File: `src/components/Header.astro`. Build clean.
