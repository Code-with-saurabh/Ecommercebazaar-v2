# Bazaar — Backend

Express + Mongoose API for **Bazaar** (`/api/*`).

## Run

```bash
npm install
npm start          # http://localhost:5000
```

Connection: `backend/.env` (`MONGO_URL` / `mongoURL` — Atlas or local). See `.env.example`.

| Script | Purpose |
|---|---|
| `npm start` | API server |
| `npm run seed:products` | Seed catalog (`$setOnInsert` by sku) |
| `npm test` | Endpoint suite (expects API on `:5000` + seeded admin) |
| `npm run lint` | ESLint (flat config) |

## Layout

```
config/        DB / env
middleware/    auth, rate limit, validate, errors
models/        Mongoose schemas
routes/        users, products, cart, checkout, admin, health …
scripts/       maintenance / seed helpers
seed/          product seed JSON
tests/         API tests
utils/         helpers
app.js         Express app
server.js      entry
```

## Docs

API reference and setup: [`../docs/`](../docs/README.md) · [`../docs/api/`](../docs/api/README.md).
