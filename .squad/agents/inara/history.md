# Project Context

- **Owner:** Trish Winter-Hunt
- **Project:** Design agency website
- **Stack:** Astro 5, Tailwind CSS v4, TypeScript (strict)
- **Created:** 2026-03-04

## Learnings

<!-- Append new learnings below. Each entry is something lasting about the project. -->

📌 Team update (2026-03-04T00:00:00Z): Project scaffolded with Astro 5 + Tailwind CSS v4 + TypeScript (strict). Landing page sections: Hero, Services, PortfolioGrid, About, Contact, Footer. Brand tokens: brand-600 #4c6ef5, neutral-900 #212529. No CMS, no SSR, no framework islands yet. — decided by Mal

📌 Design system established (2026-03-04): Replaced generic indigo/cool-gray tokens with a warm coral brand palette (brand-600: #c64a26), warm stone neutrals (neutral-900: #201d19), and sage accent (accent-500: #558069). Added Sora as display font (font-display) paired with Inter (font-sans). All components updated with font-display on h1, h2, logos, stat numbers. Token names brand-* and neutral-* kept — no class breakage. New accent-* scale added. Full reference at src/styles/DESIGN-SYSTEM.md. Decision at .squad/decisions/inbox/inara-design-system.md. Key contrast ratios verified for WCAG AA: brand-600 on white ≥ 4.75:1, neutral-600 on white ≥ 5.5:1, brand-400 on neutral-900 ≥ 5.9:1. — decided by Inara

📌 Portfolio grid rebuild (2026-03-04T02:00:00Z): Kaylee rebuilt PortfolioGrid.astro with zigzag asymmetric CSS grid (wide col-span-2 / standard col-span-1 alternating), gradient placeholders from design system tokens, hover overlays with description reveal and arrow CTA, and category filter pills with aria-pressed. Filtering switches to uniform grid. Project data now includes `size` field ('wide' | 'standard'). First client-side <script> in the project. Responsive (3→2→1 col). Build clean. — decided by Kaylee

📌 Team review (2026-03-04T03:00:00Z): All 4 agents reviewed full codebase. Mal found 3 launch blockers (no mobile nav, form submits nowhere, no required attrs), DESIGN-SYSTEM.md garbled, unused Sora 300/400 weights, hardcoded stat. Inara found 16 design compliance issues (hardcoded RGB in overlay, missing reduced-motion, portfolio h3 undersized). Kaylee flagged no scroll-margin-top, fragile filter JS, suggested component extraction + scroll animations. Zoe found 18 a11y issues (4 critical, 8 major, 6 minor), zero test infra, proposed 5-phase test strategy. All agents converged on top priorities: mobile nav, form handling, reduced-motion, skip link. Consolidated into decisions.md. — sync review

📌 Mobile nav complete (2026-03-04T04:00:00Z): Kaylee built slide-from-right mobile nav panel in Header.astro. Design system tokens used throughout, no custom colors. Slide-right panel with warm stone aesthetic matches brand. Launch blocker #1 resolved. Desktop nav unchanged. Build clean. — completed by Kaylee
