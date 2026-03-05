# Project Context

- **Owner:** Trish Winter-Hunt
- **Project:** Design agency website
- **Stack:** TBD
- **Created:** 2026-03-04

## Learnings

<!-- Append new learnings below. Each entry is something lasting about the project. -->

### 2026-03-04 — Project Structure Established
- **Stack:** Astro 5 + Tailwind CSS v4 + TypeScript (strict mode)
- **Config files:** `astro.config.mjs`, `tsconfig.json` (has `@/*` path alias to `src/`)
- **Styling:** Tailwind v4 via `@tailwindcss/vite` plugin. Custom brand tokens in `src/styles/global.css` using `@theme` directive. Primary brand color: `#4c6ef5`.
- **Global CSS import:** Lives in `src/styles/global.css`, imported via `<style is:global>` in `src/layouts/BaseLayout.astro`.
- **Page structure:** Single landing page at `src/pages/index.astro` with modular components in `src/components/`.
- **Components created:** Header, Hero, Services, PortfolioGrid, About, Contact, Footer — all in `src/components/`.
- **Content dir:** `src/content/` exists but is empty — reserved for future portfolio content (markdown/MDX).
- **Build output:** Static HTML to `dist/`. Added to `.gitignore`.
- **No CMS, no SSR, no frontend framework** — deferred by design. Astro islands available if needed later.
- **Placeholder brand name:** "Studio." — client to decide final name.
- **Font:** Inter via Google Fonts (loaded in BaseLayout head).
- **Squad config:** `squad.config.ts` is off-limits (team infra). The `@bradygaster/squad` type import will show a TS error in `astro check` — that's expected, not our problem.
- **Owner preference:** Trish Winter-Hunt — design agency site. Keep it fast and polished, not bloated.

📌 Design system update (2026-03-04T01:00:00Z): Inara replaced indigo brand tokens with warm coral (brand-600: #c64a26), warm stone neutrals (neutral-900: #201d19), and new sage accent scale (accent-500: #558069). Added Sora as display font (font-display) paired with Inter (font-sans). All 7 components updated with font-display on headings/logos. Token names brand-*/neutral-* unchanged — no class breakage. New accent-* scale added. Full reference: src/styles/DESIGN-SYSTEM.md. Build clean. — decided by Inara

📌 Portfolio grid rebuild (2026-03-04T02:00:00Z): Kaylee rebuilt PortfolioGrid.astro with zigzag asymmetric CSS grid (wide col-span-2 / standard col-span-1 alternating), gradient placeholders from design system tokens, hover overlays with description reveal and arrow CTA, and category filter pills with aria-pressed. Filtering switches to uniform grid. Project data now includes `size` field ('wide' | 'standard'). First client-side <script> in the project. Responsive (3→2→1 col). Build clean. — decided by Kaylee

📌 Team review (2026-03-04T03:00:00Z): All 4 agents reviewed full codebase. Mal found 3 launch blockers (no mobile nav, form submits nowhere, no required attrs), DESIGN-SYSTEM.md garbled, unused Sora 300/400 weights, hardcoded stat. Inara found 16 design compliance issues (hardcoded RGB in overlay, missing reduced-motion, portfolio h3 undersized). Kaylee flagged no scroll-margin-top, fragile filter JS, suggested component extraction + scroll animations. Zoe found 18 a11y issues (4 critical, 8 major, 6 minor), zero test infra, proposed 5-phase test strategy. All agents converged on top priorities: mobile nav, form handling, reduced-motion, skip link. Consolidated into decisions.md. — sync review

📌 Mobile nav complete (2026-03-04T04:00:00Z): Kaylee built slide-from-right mobile nav panel in Header.astro. Animated hamburger-to-X toggle, dark backdrop, focus trap, aria attributes, Escape dismiss, body scroll lock, 48px+ touch targets, reduced-motion support. Launch blocker #1 resolved. Desktop nav unchanged. Build clean. — completed by Kaylee
