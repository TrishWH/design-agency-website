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
