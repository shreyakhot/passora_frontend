# Photo-Govt — Design System & UI Specification (`DESIGN.md`)

## 1. Brand Identity & Design Philosophy

**Photo-Govt** (display name from `SITE_NAME` in `src/lib/site.ts`) is a passport, visa and ID photo maker for 50+ countries. The public site uses a **clean, bordered-card** look: Geist type, an indigo product colour on near-black "ink" and white, centred section headers, and white cards on alternating white and `ink-50` bands.

1. **Trust & Clarity:** Clean, neutral and international. It never implies a government affiliation: the site is independent, and `SITE_DISCLAIMER` says so.
2. **Product-first:** The photo studio and print generator are plain, clearly labelled cards that sit high on the page.
3. **Accessibility & Usability:** WCAG 2.1 AA contrast, ≥44px tap targets, full keyboard and screen-reader support.

Brand assets: the logo mark (white portrait inside passport-photo crop corners on an indigo `#4F46E5` rounded square) lives in `public/logo-mark.svg`; `public/logo-mark.jpg` (`LOGO_PATH`) is the raster logo and default social image; `src/app/icon.png` and `src/app/apple-icon.png` are the App Router icons.

---

## 2. Colour

All tokens live in `src/app/globals.css`.

### DaisyUI theme `brand` (public site, `data-theme="brand"` on `<html>`)

| Token | Hex | Use |
| :--- | :--- | :--- |
| `--color-primary` | `#4F46E5` | Indigo. Primary actions, selected states, links (6.3:1 on white) |
| `--color-secondary` / `--color-neutral` | `#0B1020` | Ink. Headings, dark bands, footer |
| `--color-accent` | `#7C3AED` | Violet. Sparing highlights |
| `--color-base-100 / 200 / 300` | `#FFFFFF` / `#F5F6FB` / `#E3E5EF` | Page, alternate sections, borders |
| `--color-base-content` | `#0B1020` | Body text |
| `--color-info / success / warning / error` | `#2563EB` / `#047857` / `#B45309` / `#DC2626` | Feedback |

`themeColor` in the root layout is `#4F46E5`.

### Tailwind scales (`@theme`)

* `brand-50 … brand-900`: the indigo scale (`brand-600` = primary, `brand-700` = hover, `brand-50/100` = tinted fills).
* `ink-50 … ink-950`: the neutral scale (`ink-950` headings and dark bands, `ink-600` body copy, `ink-500` muted, `ink-200` borders, `ink-50/100` subtle fills).
* Use `emerald-*` for success, `amber-*` for warnings and `red-*` for errors.

Do not use raw hex, `slate-*` or `lime-*` in public components.

### DaisyUI theme `admin`

The `/admin` panel keeps its original lime/navy palette (`#65A30D` primary, `#4D7C0F` buttons, `#0F172A` navy). `src/app/admin/layout.tsx` applies it with `data-theme="admin"`. Leave it alone unless you are redesigning the admin panel on purpose.

---

## 3. Typography

| Role | Font | Notes |
| :--- | :--- | :--- |
| Headings | **Geist** (`--font-geist-sans`) | `h1`–`h4`: weight 700, tracking −0.015em, line height 1.2, balanced wrapping |
| Body | **Geist** (`font-sans`) | 16px base, 1.6 line height |
| Specs / dimensions | **Geist Mono** (`font-mono`) | Pixel sizes, countdowns |

Scale helpers:

* `.display-1`: page H1, `clamp(2.25rem, 5vw, 3.25rem)`
* `.display-2`: section H2, `clamp(1.75rem, 3.6vw, 2.5rem)`
* `.lead`: intro paragraph, 15–16px, `ink-700`
* `.marker`: colours one word in a heading indigo

`font-display` is kept as an alias of `font-sans`. Prices may use weight 800.

Base heading styles are in `@layer base`, so Tailwind size utilities on a heading always win.

---

## 4. Layout, Surfaces & Elevation

* **Container:** `.container-narrow`, 80rem max, padding 1rem / 1.5rem / 2rem
* **Section rhythm:** `.section-padding`, 3.5rem / 5rem / 5rem. Sections alternate white and `ink-50`, separated by a 1px `ink-200` border.
* **Section header pattern:** `.eyebrow` pill (sentence case; `.eyebrow-neutral` for the quieter grey one) → `h2.display-2` → `p.lead`, centred
* **Radii:** outer cards 1rem (`rounded-2xl`), inner boxes, buttons and fields 0.75rem (`rounded-xl`), small chips 0.5rem (`rounded-lg`)
* **Cards:** `.surface` (white, 1px `ink-200`, 1rem radius); add `.surface-hover` for an indigo border on hover. Cards do not lift.
* **Plain colours only:** every surface is a single flat colour. No gradients, glows, blurred blobs, backdrop blur, dotted or patterned backdrops, or gradient masks anywhere on the public site.
* **Dark surfaces:** flat `bg-ink-950`, only for the footer and single support / CTA cards. Heroes are flat white or `ink-50`.
* **Shadows:** neutral only — `shadow-soft` (resting cards), `shadow-lift` (popovers only). Never coloured shadows.
* **Icon tile:** `.icon-tile`, a 44px indigo-tinted square for Lucide icons

---

## 5. Components

### Buttons

| Class | Use |
| :--- | :--- |
| `.btn-brand` | Primary CTA (flat indigo, white text) |
| `.btn-outline-brand` | Secondary on light surfaces |
| `.btn-dark` | Strong secondary (ink) |
| `.btn-light` | Primary on dark surfaces |
| `.btn-lg` | Larger size modifier |

All buttons are ≥44px tall, rounded 0.75rem and bold (`.btn-outline-brand` is semibold).

### Forms

`.field` for inputs, selects and textareas: 0.75rem radius, `ink-300` border, indigo focus ring.

### Navigation (`Navbar.tsx`)

Sticky, solid white with a bottom border; a soft shadow appears on scroll. Plain text links with an indigo underline on hover and when active, a "Tools" panel (60rem, centred under the header; three titled columns from `TOOLS_MENU` with bordered icon tiles, a title and a short description, plus a footer link to `/tool`; the mobile drawer lists the same groups), a compact `.btn-brand` CTA and a full-width mobile drawer below `lg`.

### Footer (`Footer.tsx`)

Flat `ink-950`: an optional CTA band (`showCta`, default on), brand column with the independence statement and support email, link groups (Product, Resources, Company) and a copyright row.

### Homepage (`src/app/page.tsx`)

Sections in order: `#hero` (copy, stat chips, `HeroPhoto` card, country chips), `#studio` (centred heading + `PhotoMakerStudio`), `#how-it-works` (three step cards), `#features` (equal 3-column card grid), `#trust` (2×2 cards), `#photo-rules` (stacked cards, 56rem max), `#pricing` (Standard with a 2px indigo border, Expert Edit with a grey one; prices from `getPlanPricing()`), `#faq` (centred accordion; answers must match the FAQPage JSON-LD).

`HeroPhoto.tsx` shows a clean sample photo on a `brand-50` card. The size guides and labels are an SVG overlay in `brand-*` colours, drawn to scale (1 mm = 9 units), so never bake lines or text into the photo file. Head sizes shown must match the guides in `src/content/tools`.

### Photo Studio (`PhotoMakerStudio.tsx`)

Two stacked cards: the country picker, then the drop zone with quick tips below a divider. The country card must not clip its overflow, because its list opens over the upload card. The processing modal shows a scanning frame, a progress bar and a step list.

### Preview & checkout (`preview/[id]/page.tsx`)

`ink-50` page, 60/40 columns: photo card, rules checklist and dark support card on the left; sticky order summary on the right. The selected plan has a 2px `brand-600` border and a `brand-50` fill. Below `lg`, a fixed bottom bar holds the email field and pay button.

### FAQ (`FaqAccordion.tsx`) & Official Photo Notice (`OfficialPhotoNotice.tsx`)

FAQ items are `<details>` cards with a chevron that rotates when open. The notice is a white bordered card reminding users to confirm the rules with the issuing authority.

---

## 6. Photo Size Specifications

There is no single global photo size. Each country's output size is stored in pixels (`dimensions: "widthxheight"`) in `src/config/countries.ts`. The UI shows it as `width × height px`. Overlays, previews and copy must use the selected country's dimensions and must not hardcode one country's millimetre spec.

Always tell users to confirm the current rules with their issuing authority, and never imply that the site is affiliated with or approved by a government.

---

## 7. Accessibility & Motion

* **Contrast:** WCAG 2.1 AA (4.5:1 text, 3:1 large text). `brand-600` on white is 6.3:1.
* **Touch targets:** ≥44px for every interactive control.
* **Focus:** `:focus-visible` uses a 2px primary outline (`brand-300` on dark surfaces). `.focus-ring` applies it explicitly.
* **Motion:** `animate-fade-in` and `animate-scan` are both disabled under `prefers-reduced-motion: reduce`.
* **Language:** `lang="en"`, neutral international English. Copy must not assume the user's country.
