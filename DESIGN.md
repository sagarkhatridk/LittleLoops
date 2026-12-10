# Little Loops — Design System & Visual Direction

## 1. Brand Essence
- **Name:** Little Loops (temporary brand identity)
- **Tagline:** *"Little things, made with love."*
- **Supporting Message:** *"Thoughtfully handmade crochet pieces that bring warmth, beauty and happiness to everyday life."*
- **Positioning:** Independent artisan crochet boutique — warm, editorial, minimal, tactile, and approachable. Never a mass-market marketplace or generic SaaS ecommerce template.

---

## 2. Colour Tokens

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-bg-main` | `#F8F3EB` | Primary page canvas (warm oat/ivory) |
| `--color-bg-secondary` | `#EFE5D8` | Alternating editorial bands, image frames, soft surface |
| `--color-text-primary` | `#493A33` | Headings, body copy, primary icons (warm espresso) |
| `--color-text-secondary` | `#806D60` | Supporting descriptions, captions, metadata, labels |
| `--color-accent` | `#B88970` | Primary accents, announcement bar, active states, terracotta-rose highlights |
| `--color-sage` | `#87917A` | Botanical/nature accents, "New" badges, subtle status pills |
| `--color-border` | `#E5DACE` | Hairline dividers, card frames, input borders |
| `--color-white` | `#FFFFFF` | Clean button labels, modal/drawer surfaces, crisp badges |

---

## 3. Typography

- **Display / Headings:** `'Cormorant Garamond', Georgia, serif`
  - Hero Headline: `clamp(2.75rem, 5vw, 4.5rem)` (`44px–72px`), `line-height: 1.06`, `font-weight: 500`, slight negative tracking `-0.015em`.
  - Section Headings (`h2`): `clamp(2rem, 3.5vw, 3rem)` (`32px–48px`), `line-height: 1.12`, `font-weight: 500`.
  - Subsection / Card Titles (`h3`): `1.25rem–1.5rem` (`20px–24px`), `font-weight: 500`.
  - Editorial Italic Accents: `Cormorant Garamond` italic for poetic emphasis on key phrases.
- **Body / UI:** `'DM Sans', system-ui, sans-serif`
  - Body Copy: `1rem` (`16px`), `line-height: 1.65`, `color: #493A33` or `#806D60`.
  - Eyebrow / Micro-labels: `0.75rem` (`12px`), `uppercase`, `letter-spacing: 0.16em`, `font-weight: 500`.
  - Prices: `0.95rem–1.125rem`, `tabular-nums`, `font-weight: 500`.

---

## 4. Layout, Spacing & Borders

- **Container Width:** `max-w-[1320px]` with responsive horizontal padding (`px-5 sm:px-8 lg:px-12`).
- **Section Rhythm:** Generous vertical breathing room (`py-16 md:py-24 lg:py-28`).
- **Borders & Corners:** Restrained `1px solid #E5DACE` hairlines; subtle `rounded-sm` (`2px–4px`) or `rounded-md` (`6px`) on cards and buttons — avoiding oversized pill/bubbly cards.
- **Shadows:** Minimal to none; depth is achieved through tonal layering (`#F8F3EB` vs `#EFE5D8`), fine borders, and natural photography shadows.

---

## 5. Photography & Aspect Ratios

- **Style:** Natural morning daylight, warm cream/linen/oak surfaces, neutral ceramic props, tactile yarn & crochet stitch detail.
- **Ratios:**
  - Hero Portrait / Editorial Split: `4:5` or `3:4`
  - Category Cards: `4:5` portrait with subtle bottom gradient scrim only where text overlays, or clean caption below
  - Product Cards: `4:5` portrait (`object-cover`) with gentle `scale-[1.03]` hover transition (`duration-500 ease-out`)
  - Editorial Banner: `16:9` / `21:9` wide
  - Craftsmanship / Instagram Gallery: Varied organic heights (`4:5`, `1:1`, `3:4`) for editorial rhythm

---

## 6. Motion & Accessibility

- **Framer Motion:** Subtle `opacity: 0 -> 1` and `y: 16 -> 0` reveals (`viewport={{ once: true, amount: 0.15 }}`, `duration: 0.55`, `ease: [0.22, 1, 0.36, 1]`).
- **Reduced Motion:** Wrapped in `<MotionConfig reducedMotion="user">` so OS reduced-motion preferences are respected globally.
- **Focus States:** Crisp `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88970]`.

---

## 7. Responsive Breakpoints

- **Mobile (`390px`):** Single-column editorial stack, 2-column product grid on Shop/Home, slide-out navigation & filter drawers.
- **Tablet (`768px`):** 2-column category & product grids, balanced split sections.
- **Laptop (`1280px`) & Desktop (`1440px`):** 3-column category/featured grids, 4-column best sellers, sidebar filter layout on Shop.
