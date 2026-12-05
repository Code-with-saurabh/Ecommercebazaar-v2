# Bazaar — Frontend

React 18 + Vite 8 storefront for **Bazaar** (editorial Haute Modernist UI).

## Run

```bash
npm install
npm start          # http://localhost:3000  (proxies /api → backend :5000)
```

| Script | Purpose |
|---|---|
| `npm start` | Dev server with `/api` proxy |
| `npm run build` | Production bundle → `dist/` |
| `npm run lint` | ESLint (flat config) |
| `npm run format` / `format:check` | Prettier |
| `npm run test:proxy` | Proxy target unit tests |
| `node --test tests/` | Feature tests (Node test runner) |

## Layout

```
src/
  assets/       images, fonts, styles (tokens.css, tailwind.css)
  components/   Reveal, LazyImage, ProductCard, ui/ primitives …
  hooks/        useGsap and app hooks
  layout/       Header, Footer, shell
  lib/          motion helpers (GSAP)
  pages/        Home, Products, ProductDetail, Cart, Checkout, Admin …
  pwa/ seo/     service worker + metadata
  store/        Redux Toolkit slices
  utils/        helpers
public/         static assets (fonts, product images, robots.txt)
tests/          feature tests (Node test runner)
```

## Stack notes

- **No CSS preflight** — Tailwind v4 theme + utilities only; Haute Modernist CSS in `src/assets/styles/`.
- **GSAP** for scroll reveals (`Reveal`, `useGsap`); Lenis removed.
- **Images** load through `LazyImage` (handles cached `onLoad`).
- **API** same-origin `/api` in dev via Vite proxy; set `VITE_API_URL` for absolute base (see `.env.example`).

## Docs

Project documentation lives in the repo root [`../docs/`](../docs/README.md). Screenshots: [`../docs/screenshots/`](../docs/screenshots/).
