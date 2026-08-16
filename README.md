# GhostCart 👻🛒

> Order nothing. Feel everything.

GhostCart is a fake-shopping "dopamine simulator" for Indian users, inspired by South Korea's
viral pretend-delivery apps. Browse a real-looking catalog across four modes — **Swift**
(10-min grocery), **Bites** (food delivery), **Threads** (fashion), **Glow** (beauty) — add
items to a cart, place an "order," and watch a fake courier travel toward you on a live map.
Nothing ships. Nothing is charged. The hit is in the click, not the delivery.

This is an **original UI**, not a clone of any specific company's branding, logos, or trademarked
design. It's *inspired by* the UX patterns of Indian quick-commerce/food/fashion apps, built
with its own name, palette, and copy — safe to open-source.

---

## Stack

- **Next.js 14 (App Router)** — one repo, frontend + backend together, deploys free on Vercel
- **TypeScript** end to end
- **Tailwind CSS** — 4 mode-specific accent themes over a shared dark "void" base
- **Zustand** (with `persist`) — cart, order history, streaks — stored in `localStorage`,
  fully anonymous, no accounts, no database for v1
- **In-memory server store** (`lib/orders.ts`) — simulates courier movement server-side so
  tracking survives a page refresh

No database, no auth, no paid services required to run this end to end.

---

## Architecture

```
app/
  page.tsx              → home / mode selector
  [mode]/page.tsx        → product grid + cart + tracking for one mode (swift/bites/threads/glow)
  api/checkout/route.ts  → POST: creates a fake order, returns id + ETA
  api/track/[orderId]/route.ts → GET: returns live simulated courier position + stage
  layout.tsx, globals.css

components/
  ProductCard.tsx        → single product tile, add-to-cart
  CartDrawer.tsx          → slide-up cart + "place fake order"
  TrackingScreen.tsx      → full-screen live tracking, dissolve animation on arrival
  ModeSwitcher.tsx        → nav pills between the 4 modes
  StatsStrip.tsx          → home page dopamine stats (orders placed, ₹ "saved", streak)

lib/
  catalog.ts              → all product + mode data (edit this to add items/modes)
  orders.ts                → server-side fake order + courier simulation engine
  store.ts                 → Zustand client store (cart, history, streaks)
```

**How the fake tracking works:** on checkout, the server generates a random ETA within the
mode's range and a seeded, randomized path (a few waypoints in a 100×56 coordinate space —
no real maps API needed). The client polls `/api/track/:orderId` every ~1.8s; the server
computes courier position purely from `elapsed time / ETA`, no stored "current position" —
so it's stateless-safe and cheap. When the fraction hits 1, stage flips to `delivered`, the
order is recorded to local stats, and the screen dissolves.

---

## Getting started locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. That's it — no `.env` file needed for the MVP.

To typecheck or build for production:

```bash
npx tsc --noEmit   # typecheck
npm run build      # production build
npm start           # run the production build
```

---

## 3-day build plan (and where things stand)

**Day 1 — Foundation** ✅
- Repo scaffold, Tailwind design tokens, 4-mode catalog data
- Home page + mode browsing grid + cart drawer

**Day 2 — Core loop** ✅
- `/api/checkout` + `/api/track/:id` routes
- Live fake tracking screen with animated courier + dissolve-on-arrival
- Dopamine stats (orders placed, "₹ saved", streak) persisted locally

**Day 3 — Polish & ship** ← you are here
- [ ] Mobile pass: test the cart drawer and tracking screen at 375px width, fix any overflow
- [ ] Empty states: what does a mode look like with an empty cart, first visit, etc. (mostly
      handled — `CartDrawer` hides itself at 0 items — but give it a once-over)
- [ ] Add a favicon / OG image (`app/icon.png`, `app/opengraph-image.png` — Next.js picks these
      up automatically if placed in `app/`)
- [ ] Push to GitHub, connect to Vercel, deploy
- [ ] Write a short repo description + topics on GitHub (`nextjs`, `typescript`, `tailwindcss`,
      `dopamine`, `satire`) so it's discoverable

---

## Deploying (Vercel — free, ~5 minutes)

1. Push this repo to GitHub:
   ```bash
   git init
   git add .
   git commit -m "GhostCart v1"
   git branch -M main
   git remote add origin https://github.com/<you>/ghostcart.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), import the GitHub repo.
3. Framework preset auto-detects as Next.js — no config needed. Click **Deploy**.
4. Done. You'll get a `ghostcart-xxxx.vercel.app` URL.

No environment variables, no database provisioning, no secrets to manage for this version.

---

## Scaling beyond the MVP (ideas for v2)

- **Order persistence**: the in-memory `Map` in `lib/orders.ts` resets if the serverless
  function goes cold. For durability, swap it for [Upstash Redis](https://upstash.com) (free
  tier, works great with Vercel) — same interface, just replace the `Map` calls with Redis
  `get`/`set` calls with a TTL.
- **Accounts**: add lightweight email/OTP auth (e.g. [Clerk](https://clerk.com) or
  [NextAuth](https://authjs.dev)) to sync streaks/history across devices instead of
  localStorage-only.
- **More modes**: `lib/catalog.ts` is the single source of truth — adding a 5th mode is just
  adding a new key to `MODES` and a color in `tailwind.config.ts`.
- **Push notifications** ("your fake order has arrived") via a service worker, for extra
  dopamine realism.
- **Analytics**: track aggregate, anonymized stats (most-"ordered" category, peak usage hour —
  probably late night, given the premise) with something privacy-respecting like Plausible.

---

## Why this is legally/ethically fine to open-source

- All product names, categories, and copy are original — not scraped or copied from any real
  platform.
- No real brand logos, wordmarks, or exact color-as-trademark palettes are used.
- The "map" is a stylized SVG path, not a real maps API — no geolocation of real couriers or
  real people is involved.
- Nothing here processes real payments or real deliveries — it's a satire/wellness tool, not
  a functioning marketplace.

---

## License

MIT — see [LICENSE](./LICENSE). Fork it, rename it, make it your own.
