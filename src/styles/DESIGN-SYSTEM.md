# Design System Reference# Design System Reference





































































































































































| `src/components/*.astro`      | Components using these tokens     || `src/layouts/BaseLayout.astro`| Font loading (Google Fonts)       || `src/styles/DESIGN-SYSTEM.md` | This reference document           || `src/styles/global.css`       | Design tokens (@theme) + base CSS || ----------------------------- | --------------------------------- || File                          | Role                              |## File Map---- Don't combine `font-display` with small text sizes (below `text-lg`) — Sora's wide letterforms need room- Don't use more than two colors from the accent (sage) palette per page — it's meant to be sparse- Don't override the warm neutral undertone with pure grays — it breaks the cohesion- Don't apply `font-display` to body paragraphs or form labels- Don't use `brand-500` or lighter for text on white — fails AA contrast### Don't- Keep body text at `neutral-600` for comfortable reading, `neutral-800` for higher emphasis- Pair `tracking-tight` with display headings, `tracking-widest` with uppercase eyebrow labels- Use `font-extrabold` or `font-bold` on display type, never on body text- Use `font-display` only on h1, h2, logo, and stat-level numbers- Use `brand-400` for accent text on dark backgrounds (neutral-900)- Use `brand-600` for accent text on light backgrounds### Do## Usage Guidelines---- **Scroll behavior:** smooth- **Focus-visible:** 2px solid `brand-500` outline with 2px offset- **Selection:** `brand-100` background, `brand-900` text- **Body:** `font-sans`, `neutral-800` text, white background, font smoothingDefined in `src/styles/global.css`:## Global CSS Base Styles---| Stat number         | `font-display`| `text-4xl`                        | `font-extrabold`| default          || Logo wordmark       | `font-display`| `text-xl` (header) / `text-lg` (footer) | `font-extrabold` | `tracking-tight` || Button              | `font-sans`   | `text-sm` / `text-base`           | `font-semibold` | default          || Nav link            | `font-sans`   | `text-sm`                         | `font-medium`   | default          || Body paragraph      | `font-sans`   | `text-lg`                         | normal          | default          || Section eyebrow     | `font-sans`   | `text-sm`                         | `font-semibold` | `tracking-widest`|| Card h3             | `font-sans`   | `text-xl`                         | `font-bold`     | default          || Section h2          | `font-display`| `text-4xl` → `md:text-5xl`       | `font-extrabold`| `tracking-tight` || Hero h1             | `font-display`| `text-5xl` → `lg:text-8xl`       | `font-extrabold`| `tracking-tight` || ------------------- | ------------- | --------------------------------- | --------------- | ---------------- || Element             | Font          | Size                              | Weight          | Tracking         |### Type Scale Usage**Loaded weights:** 400, 500, 600, 700Humanist sans-serif optimized for screen readability. Used for all body text, smaller headings, navigation, form elements, and UI text.### Inter — Body Font**Loaded weights:** 300, 400, 600, 700, 800Geometric sans-serif with wide letterforms. Used at large sizes for headlines and brand elements. The wider proportions and geometric structure distinguish it clearly from Inter, creating immediate visual hierarchy.### Sora — Display FontBoth loaded via Google Fonts in `BaseLayout.astro`.| `font-sans`    | **Inter**          | Body text, h3+, nav, buttons, labels  || `font-display` | **Sora**           | h1, h2, logo, stat numbers            || -------------- | ------------------ | ------------------------------------- || Token          | Family             | Usage                                 |### Font Families## Typography---| `neutral-500` on `neutral-900`     | ~4.8:1  | AA normal || `neutral-400` on `neutral-900`     | ~7.2:1  | AAA       || `neutral-900` on white             | ~16.9:1 | AAA       || `neutral-800` on white             | ~11.9:1 | AAA       || `neutral-600` on white             | ~5.5:1  | AA normal || `brand-400` on `neutral-900`       | ~5.9:1  | AA normal || `brand-600` on white               | ~4.75:1 | AA normal || ---------------------------------- | ------- | --------- || Combination                        | Ratio   | Passes    |All color pairings pass **WCAG AA** (4.5:1 for normal text, 3:1 for large text):## Accessibility Contrast Ratios---| `neutral-950`  | `#120f0d` | Near-black                                    || `neutral-900`  | `#201d19` | Headlines, dark surfaces (About section bg)   || `neutral-800`  | `#3c352f` | **Default body color** (set in global CSS)    || `neutral-700`  | `#574f47` | Strong body text, labels                      || `neutral-600`  | `#6e6860` | Body text on light (AA ≥ 5.5:1 on white)     || `neutral-500`  | `#8d877e` | Secondary text (captions, metadata)           || `neutral-400`  | `#ada8a0` | Placeholder text, disabled states             || `neutral-300`  | `#d2cec6` | Hover borders                                 || `neutral-200`  | `#e6e3dd` | Card borders, input borders, footer divider   || `neutral-100`  | `#f2f0ec` | Header border, subtle dividers                || `neutral-50`   | `#faf9f7` | Section backgrounds (services, etc.)          || -------------- | --------- | --------------------------------------------- || Token          | Hex       | Usage                                         |Warm-undertone grays (hue ~25-40°, very low saturation). Every text color, border, and surface uses this scale. Warmer than typical blue-grays — reads as human and approachable.### Neutral · Warm Stone| `accent-950`  | `#121f1a` | Near-black sage                || `accent-900`  | `#24382f` | Very dark accent               || `accent-800`  | `#2b4338` | Dark accent                    || `accent-700`  | `#335343` | Strong accent                  || `accent-600`  | `#406653` | Accent text on white           || `accent-500`  | `#558069` | Primary sage                   || `accent-400`  | `#6d9a83` | Secondary accent on dark       || `accent-300`  | `#96bba8` | Muted text on dark             || `accent-200`  | `#bdd9cc` | Soft borders                   || `accent-100`  | `#dff0e8` | Light fill                     || `accent-50`   | `#f2f9f6` | Tinted background              || ------------- | --------- | ------------------------------ || Token         | Hex       | Usage                          |Secondary palette. Used sparingly — success states, testimonial backgrounds, visual variety.### Accent · Sage| `brand-950`  | `#45160a` | Near-black warm accent                       || `brand-900`  | `#77301f` | Selection text, dark accent contexts         || `brand-800`  | `#8a351f` | Heavy emphasis                               || `brand-700`  | `#a33d20` | Strong emphasis text on white                || `brand-600`  | `#c64a26` | **Primary accent text on white** (AA ≥ 4.75:1) || `brand-500`  | `#e8623a` | Primary brand (large text only on white)     || `brand-400`  | `#f2845e` | Accent on dark surfaces (About stats, etc.)  || `brand-300`  | `#f7ac91` | Hover borders on cards                       || `brand-200`  | `#fbcfbe` | Soft borders, light fills                    || `brand-100`  | `#fde8e0` | Decorative blurs, selection highlight, hover  || `brand-50`   | `#fef5f2` | Tinted backgrounds, icon containers          || ------------ | --------- | -------------------------------------------- || Token        | Hex       | Usage                                        |The primary accent color. Used for interactive elements, emphasis text, section labels, and the logo accent dot. Warm and creative — reads as confident without being aggressive.### Brand · Coral## Color Palette---Warm, restrained, confident. The palette says "creative studio" without shouting. Warm stone neutrals ground things, the coral accent adds energy without dominating, and the sage secondary provides quiet contrast for moments that need it. Typography pairs a geometric display face (Sora) with a humanist workhorse (Inter) — enough contrast to create hierarchy, enough shared DNA to feel cohesive.## Philosophy---> Established 2026-03-04 by Inara (Designer)
> Established 2026-03-04 by Inara (Designer)

---

## Color System

### Philosophy

Warm and confident. The palette shifts away from generic SaaS blue toward a warm coral accent paired with stone-toned neutrals. The warmth signals creativity and approachability; the restraint signals premium quality. Color is used sparingly — the work speaks, the chrome stays quiet.

### Brand · Coral

The primary accent. Use for calls to action, interactive highlights, the logo punctuation mark, and section eyebrow labels.

| Token          | Hex       | Usage                                      |
| -------------- | --------- | ------------------------------------------ |
| `brand-50`     | `#fef5f2` | Tinted backgrounds, hover states           |
| `brand-100`    | `#fde8e0` | Light fills, decorative blurs, selections  |
| `brand-200`    | `#fbcfbe` | Borders on hover, subtle accents           |
| `brand-300`    | `#f7ac91` | Hover borders, light interactive states    |
| `brand-400`    | `#f2845e` | Accent text on dark surfaces (AA on dark)  |
| `brand-500`    | `#e8623a` | Primary brand — icons, large text accents  |
| `brand-600`    | `#c64a26` | **Primary text accent** (AA on white)      |
| `brand-700`    | `#a33d20` | Strong text accent (AAA on white)          |
| `brand-800`    | `#8a351f` | Deep accent                                |
| `brand-900`    | `#77301f` | Dark accent for high contrast              |
| `brand-950`    | `#45160a` | Near-black brand tone                      |

**Accessibility notes:**
- `brand-600` (#c64a26) on white → **4.75:1** — passes WCAG AA for normal text
- `brand-700` (#a33d20) on white → **5.97:1** — passes WCAG AA for normal text
- `brand-400` (#f2845e) on `neutral-900` → **5.9:1** — passes WCAG AA for normal text

### Accent · Sage

A muted green for secondary emphasis. Use sparingly — success states, testimonial backgrounds, visual variety. Complements the warm coral without competing.

| Token          | Hex       | Usage                                |
| -------------- | --------- | ------------------------------------ |
| `accent-50`    | `#f2f9f6` | Subtle tinted background             |
| `accent-100`   | `#dff0e8` | Light fill                           |
| `accent-200`   | `#bdd9cc` | Borders, dividers                    |
| `accent-300`   | `#96bba8` | Secondary decorative elements        |
| `accent-400`   | `#6d9a83` | Secondary text on dark               |
| `accent-500`   | `#558069` | Primary sage accent                  |
| `accent-600`   | `#406653` | Text accent (accessible on white)    |
| `accent-700`   | `#335343` | Strong sage accent                   |
| `accent-800`   | `#2b4338` | Deep sage                            |
| `accent-900`   | `#24382f` | Dark sage                            |
| `accent-950`   | `#121f1a` | Near-black sage                      |

### Neutral · Warm Stone

Slightly warm-toned grays. Not blue-cool (corporate), not yellow-warm (rustic) — a balanced stone tone that feels human and premium.

| Token          | Hex       | Usage                                   |
| -------------- | --------- | --------------------------------------- |
| `neutral-50`   | `#faf9f7` | Page backgrounds, section fills         |
| `neutral-100`  | `#f2f0ec` | Card backgrounds, borders (light)       |
| `neutral-200`  | `#e6e3dd` | Borders, dividers                       |
| `neutral-300`  | `#d2cec6` | Disabled borders, subtle lines          |
| `neutral-400`  | `#ada8a0` | Placeholder text, disabled text         |
| `neutral-500`  | `#8d877e` | Secondary/meta text (captions, dates)   |
| `neutral-600`  | `#6e6860` | Body text secondary (AA on white)       |
| `neutral-700`  | `#574f47` | Body text, labels                       |
| `neutral-800`  | `#3c352f` | **Default body text** (high contrast)   |
| `neutral-900`  | `#201d19` | Headings, dark surfaces, dark buttons   |
| `neutral-950`  | `#120f0d` | Near-black (footer backgrounds, etc.)   |

**Accessibility notes:**
- `neutral-600` (#6e6860) on white → **5.56:1** — AA normal text ✓
- `neutral-800` (#3c352f) on white → **11.9:1** — AAA ✓
- `neutral-900` (#201d19) on white → **16.9:1** — AAA ✓
- `neutral-400` (#ada8a0) on `neutral-900` → **7.2:1** — AA ✓
- `neutral-500` (#8d877e) on `neutral-900` → **4.77:1** — AA ✓

---

## Typography

### Font Pairing

| Role    | Family    | Weights Loaded     | Usage                                  |
| ------- | --------- | ------------------ | -------------------------------------- |
| Display | **Sora**  | 300, 400, 600–800  | h1, h2, logo, stat numbers             |
| Body    | **Inter** | 400, 500, 600, 700 | Body text, h3, nav, buttons, labels    |

**Why this pairing:** Sora is a geometric grotesque with wider letterforms than Inter. At large sizes (text-5xl+), the geometric proportions create visual authority. Inter's more humanist construction provides excellent readability at body sizes. The contrast between the two is deliberate: enough to signal hierarchy, not enough to clash.

### Usage by Element

| Element          | Font family  | Size / responsive       | Weight        | Tracking            |
| ---------------- | ------------ | ----------------------- | ------------- | ------------------- |
| Hero headline    | `font-display` | `text-5xl` → `text-8xl` | `font-extrabold` (800) | `tracking-tight` |
| Section heading  | `font-display` | `text-4xl` → `text-5xl` | `font-extrabold` (800) | `tracking-tight` |
| Card title       | `font-sans`    | `text-xl`               | `font-bold` (700)      | default          |
| Section eyebrow  | `font-sans`    | `text-sm`               | `font-semibold` (600)  | `tracking-widest`, uppercase |
| Body text        | `font-sans`    | `text-lg`               | `font-normal` (400)    | default          |
| Nav links        | `font-sans`    | `text-sm`               | `font-medium` (500)    | default          |
| Button text      | `font-sans`    | `text-sm` / `text-base` | `font-semibold` (600)  | default          |
| Logo wordmark    | `font-display` | `text-xl` / `text-lg`   | `font-extrabold` (800) | `tracking-tight` |
| Stat numbers     | `font-display` | `text-4xl`              | `font-extrabold` (800) | default          |

### Tailwind Classes Quick Reference

```html
<!-- Display heading (h1/h2) -->
<h1 class="font-display font-extrabold tracking-tight">...</h1>

<!-- Card/sub heading (h3) -->
<h3 class="font-bold">...</h3>

<!-- Section eyebrow -->
<p class="text-sm font-semibold uppercase tracking-widest text-brand-600">...</p>

<!-- Body paragraph -->
<p class="text-lg text-neutral-600 leading-relaxed">...</p>

<!-- Logo -->
<span class="font-display font-extrabold tracking-tight">Studio<span class="text-brand-600">.</span></span>
```

---

## Spacing & Layout Conventions

- Max content width: `max-w-7xl` (80rem)
- Section padding: `py-24 md:py-32 px-6`
- Card border radius: `rounded-2xl`
- Button border radius: `rounded-full`
- Card gap: `gap-8` (grid), `gap-6` (portfolio grid)

---

## Global Base Styles

Defined in `src/styles/global.css`:

- **Scroll behavior:** `smooth`
- **Body text color:** `neutral-800` (#3c352f)
- **Background:** white
- **Text rendering:** antialiased
- **Selection color:** `brand-100` background, `brand-900` text
- **Focus ring:** 2px `brand-500` outline with 2px offset

---

## Do's and Don'ts

**Do:**
- Use `brand-600` for accent text on light backgrounds
- Use `brand-400` for accent text on dark backgrounds (`neutral-900`)
- Use `font-display` on h1, h2, logos, and stat numbers only
- Keep body text in Inter (`font-sans`) for readability
- Check contrast ratios when introducing new color combinations

**Don't:**
- Use `brand-500` or lighter for small text on white (insufficient contrast)
- Mix heading fonts arbitrarily — Sora is for display, Inter for everything else
- Use the accent (sage) palette as a primary — it's for variety and secondary emphasis
- Override the warm stone neutrals with Tailwind's default gray/slate/zinc
