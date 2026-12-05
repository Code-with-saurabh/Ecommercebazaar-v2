# Design → Features gap analysis (from STITCH-HOMEPAGE-BRIEF.md)

**Date:** 2026-11-26 · **Source:** [`STITCH-HOMEPAGE-BRIEF.md`](../../STITCH-HOMEPAGE-BRIEF.md)
**Status:** Admin panel work below is in progress.

The brief is the ₹20 crore design spec. Redesign phases 1–3 (commits
`c3687b9`…`fc53dd2`) implemented the visual system and the whole storefront
route map. This file records what the brief demands that the code does **not**
yet ship, in build order.

## Already satisfied (do not rebuild)

| Brief requirement | Where it lives |
|---|---|
| Haute Modernist system: teal `#088178`, charcoal, coral→gold wordmark, serif editorial type | design tokens + `layout/Header`, `layout/Footer` |
| Announcement bar | `layout/Header/NavBar/Navbar.jsx` |
| Hero with real copy, category mosaic, Recommended + Features rows, promo band, newsletter | `pages/Home` (`Home.jsx`, `Hero.jsx`) |
| Catalog: filters/sorts/facets/pagination in the URL | `pages/Products` + `?category=…` routes |
| PDP: gallery, variants, stock, related "You may also like" | `pages/ProductDetail` |
| Search + live suggestions, empty/error states | header search + `pages/SearchPage` |
| Cart / checkout / receipt / account tabs / wishlist move-to-cart / order cancel | `pages/Cart`, `Checkout`, `OrderConfirmation`, `Account`, `Wishlist` |
| 404 catch-all, skeletons, form validation, disabled/pending states | `pages/Error`, `components/Skeleton`, `components/FormField` |
| Reviews + helpful votes, recently viewed | `components/ProductReviews`, `components/RecentlyViewed` (this branch) |
| Admin stats cards + user management (brief's minimum) | `pages/Admin/Admin.jsx` |

## Gap 1 — Admin panel (backend 100% ready, frontend is stubs)

The brief: *"Admin panel … Stats cards + user management table … Backend also
exposes admin APIs for the order queue, product CRUD, coupons and review
moderation."* The backend (`backend/routes/admin.js`, 496 lines) ships every
endpoint; the frontend has only the users table — `AdminOrders.jsx`,
`AdminProducts.jsx`, `AdminDashboard.jsx` are 1-line stubs, coupons and review
moderation have no UI at all.

| # | Feature | API (ready today) | Frontend file |
|---|---|---|---|
| 1 | Shareable sub-view nav `?view=` (users/orders/products/coupons/reviews), stats header | — | `Admin.jsx` (rework into shell) |
| 2 | **Order queue**: filter by status, pagination, line-item detail, state-machine advance (placed→packed→shipped→delivered) + cancel (restocks) | `GET /admin/orders`, `GET /admin/orders/:id`, `PATCH /admin/orders/:id/status` | `AdminOrders.jsx` (stub) |
| 3 | **Product CRUD**: search/category/status filters, create/edit form (name, brand, description, price, MRP, category, sizes, colors, stock, tags, featured, active), soft-delist | `GET/POST/PATCH/DELETE /admin/products` | `AdminProducts.jsx` (stub) |
| 4 | **Coupons manager**: list usage, create/edit (code, percent/flat, min cart, window, limits, categories), deactivate | `GET/POST/PATCH/DELETE /admin/coupons` | `AdminCoupons.jsx` (new) |
| 5 | **Review moderation**: published/hidden filter, hide/publish toggle (rating recompute handled by model) | `GET /admin/reviews`, `PATCH /admin/reviews/:id/status` | `AdminReviews.jsx` (new) |

Notes:
- Transition list comes from the Order model's `ORDER_TRANSITIONS`; the API
  answers 409 with the reason if a move is illegal — surface it as a toast.
- `DELETE /admin/products` and `DELETE /admin/coupons` are soft switches
  (`isActive=false` / `active=false`) — label the buttons "Delist"/"Deactivate",
  never "Delete".
- Coupon percent values must be 1–100 (client check; the PATCH schema is
  partial so the server only re-validates types).
- Never expose `helpfulVoters` or `usedBy` in moderation lists (API already
  strips them).

## Gap 2 — Docs housekeeping (small)

- `docs/roadmap/README.md` status table still says "Not started" for phases
  that shipped (cart, JWT, products API, tests are all live) — refresh when a
  roadmap pass is next scheduled.

## Not in scope (backend gaps, not design gaps)

- Revenue / low-stock dashboard metrics: `/admin/stats` has no revenue field;
  the brief's stats cards are the six already rendered.
- Email notifications, OAuth, multi-vendor: ideas backlog, no design in brief.

## Verification per feature

1. `npm run lint` in `frontend/` (0 errors; no new warnings).
2. `npm run build` passes.
3. Logged-in admin browser pass: each `?view=` loads, filters paginate, every
   write action round-trips (status advances, product edit persists, coupon
   deactivates, review hides and the product rating aggregate follows).
4. Non-admin hitting `/admin` still bounces to `/login`; API 403s are the real
   guard.
