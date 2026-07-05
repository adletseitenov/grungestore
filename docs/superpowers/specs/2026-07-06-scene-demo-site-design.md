# Scene — Almaty concept-store aggregator, demo site

**Date:** 2026-07-06 · **Status:** approved (user brief + Claude Design export are the source of truth)

## Purpose

Static demo (no backend, no payments) of a catalog-aggregator for four independent Almaty
concept stores. Visually identical to the Claude Design "SCENE Concept Store Aggregator"
scene export (`.dc.html` + `data.js` in the design zip).

## Stack

React 19 + Vite 7 + Tailwind CSS 4 (`@tailwindcss/vite`, tokens via `@theme`),
React Router 7. All data local in `src/data.js`. Vitest for data/logic sanity tests.

## Design system (from the scene export — NOT the LEGO STONE `_ds` folder, which belongs to another project)

- **Palette:** ink `#0B0A09` (page), panel `#1B1917`, paper `#EFEBE2` (primary buttons /
  active chips, ink text on them), brass `#B4934F` (accent, eyebrows, active underlines),
  wine `#6E1E28`. Text: `#EDE9E0` primary, `#C8C3B8` body, `#948E82` muted,
  `#F4F1E9`/`#E4DFD3` over imagery. Hairlines `rgba(237,233,224,.14)`, chip borders `.28`.
  Selection: brass bg / ink text.
- **Type:** Instrument Serif (italic) for display — logo, hero 140px (mobile 68), store
  names, product titles, pull quotes; Archivo for everything else — H2/H3 800 uppercase,
  eyebrows/captions 11–12px uppercase tracked 0.1–0.2em. Cyrillic falls back to
  Georgia/Arial (Instrument Serif & Archivo are latin-only; the design rendered with the
  same fallback).
- **Shape:** radius 0 everywhere, structure via 1px hairlines, no shadows inside pages.
- **Imagery:** gradient placeholders `linear-gradient(160–200deg, storeAccent 0%, #17140F 130%)`,
  4:5 for products/covers, 1:1 gallery thumbs at decreasing opacity. Store accents:
  grunge `#7A3B2E`, sauvage `#B4934F`, intellect `#4B5563`, galerie `#6E1E28`; editorial
  tile `#4B3B72`.
- **Motion:** restrained hover transitions only (color/opacity/bg), no scaling, no parallax.

## Routes (all match the scene mockups, desktop 1440 / mobile 390)

1. `/` — nav · centered hero (eyebrow, "Scene" display, RU subtitle, paper CTA) ·
   Stores grid (`1.3fr 1fr`, 420px cards, name + tagline over bottom gradient) ·
   Selected editorial split (purple tile + pull quote) · footer.
2. `/catalog` — page title, filters (store chips; category chips; price chips —
   under/200–400k/over 400k ₸; sort select: new/price ↑/price ↓), 4-col grid desktop /
   2-col mobile; product card = 4:5 tile, brass store tag, name, ₸ price. Client-side only.
3. `/store/:id` — 420px cover (name 80px, tagline, address + instagram right),
   description + brand chips split, "In this store" 5-col grid, Editorial serif block.
4. `/product/:id` — 2-col: gallery (main 4:5 + four 1:1 thumbs) / info (store link,
   serif name 44px, category, price 26px, size chips, RU description, paper CTA
   "Смотреть в Instagram стора" → store IG), "More from this store" ×3.

## Data

`src/data.js` = the design's `data.js` verbatim, extended: 6 products per store (design had
5; brief requires 6–10), plus EN fields (`nameEn`, `descEn`, `addressEn`, store `descEn`,
`editorialEn`) and category map RU→EN. Prices in ₸ formatted `385 000 ₸`.

## i18n

`LangContext` (default RU, persisted in localStorage), toggle `RU · EN` in navbar + desktop
footer (active = cream + brass underline). Per the brief the design keeps headings/nav in
EN in both languages (Stores, Catalog, In this store, Size…); the toggle swaps all RU copy
(hero subtitle, filter labels, store/product descriptions, editorial, CTAs) to EN.

## Components

`Navbar` (desktop links + mobile hamburger panel), `Footer`, `LangToggle`, `StoreCard`,
`ProductCard`, `Placeholder` (gradient tile), page components. Shared class constants for
eyebrow/chip/button styles.

## Out of scope

Journal page (nav label is decorative in the design), cart/checkout (CTA links to the
store's Instagram), backend, real photos (magazine reference photos in the zip are not
product imagery).

## Verification

`npm install && npm run dev` clean; `vitest run` (data integrity: ≥6 products/store, valid
storeIds, EN fields complete); Playwright screenshots of all 4 routes at 1440 and 390
compared against the scene mockups; `npm run build` passes.
