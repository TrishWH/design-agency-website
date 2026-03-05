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

**Design tokens:**
- `brand-600: #4c6ef5` (primary accent)
- `neutral-900: #212529` (headings/dark surfaces)

**Directory structure:**
```
src/components/   — Reusable Astro components
src/content/      — Markdown/MDX content (future)
src/layouts/      — Page layouts (BaseLayout)
src/pages/        — Route-based pages
src/styles/       — Global CSS (Tailwind + custom properties)
public/images/    — Static images
```

## Governance

- All meaningful changes require team consensus
- Document architectural decisions here
- Keep history focused on work, decisions focused on direction
