# Ecommercebazaar-v2

Full-stack e-commerce app (**Bazaar**) — recovered, reorganized and running.

## Structure

```
.
├── frontend/     React 18 + Vite storefront (:3000)
├── backend/      Express + MongoDB API (:5000)
├── docs/         Architecture, setup, features, API, roadmap, design refs
├── photos/       Local photography library (research assets)
└── progress/     Chronological milestone journal
```

Root config: Prettier (`.prettierrc.json`), ESLint ignores, Knip (`knip.json`), Docker Compose (`docker-compose.yml`).

## Docs

- **Continue work:** [handoff](docs/reviews/handoff.md) · [audit & roadmap](docs/roadmap/storefront-review.md) · [progress journal](progress/README.md)
- **Full tree:** [`docs/`](docs/README.md) — overview, setup, features, API, roadmap, contributing
- **Design refs:** [`docs/design/`](docs/design/) · **Screenshots:** [`docs/screenshots/`](docs/screenshots/) · **Photos:** [`photos/README.md`](photos/README.md)

## Run

```bash
# backend (MongoDB via backend/.env — Atlas or local override)
cd backend && npm install && npm start        # http://localhost:5000

# frontend (dev server proxies /api → :5000)
cd frontend && npm install && npm start       # http://localhost:3000
```

Or with Docker: `docker compose up --build`.

## Verify

```bash
cd frontend && npm run lint && npm run build
cd backend  && npm test
```
