# The Morning Dashboard

A personal command center — one calm, editorial view to start the day. It pulls
**live data** from several free public APIs and pairs it with realistic sample
data to demonstrate aggregating multiple sources into a single, cohesive UI.

> Built as a portfolio piece to show front-end craft, API integration, and
> product thinking — not just a CRUD app.

&nbsp;

## What's on it

| Widget | Source | Status |
| --- | --- | --- |
| Current weather (temp, feels-like, hi/lo, conditions) | [Open-Meteo](https://open-meteo.com/) | 🟢 **Live** |
| Quote of the day | [ZenQuotes](https://zenquotes.io/) | 🟢 **Live** |
| On this day — real historical events | [Wikipedia REST API](https://en.wikipedia.org/api/rest_v1/) | 🟢 **Live** |
| Live local clock | Browser | 🟢 **Live** |
| Today's focus (interactive task list) | Sample | ⚪ Demo |
| Suggested workout + training load | Sample | ⚪ Demo |
| Schedule / agenda timeline | Sample | ⚪ Demo |
| Strava snapshot (last activity + week rollup) | Sample | ⚪ Demo |
| Inbox preview | Sample | ⚪ Demo |

The sample cards are clearly labelled in the UI. Each one mirrors the real API
response shape (Google Tasks, Google Calendar, Gmail, Strava), so making them
live is a matter of swapping the data source — the components don't change.

&nbsp;

## Design

- **Dark editorial** aesthetic: near-black canvas, a single indigo accent, and a
  serif display face ([Fraunces](https://fonts.google.com/specimen/Fraunces))
  paired with [Inter](https://fonts.google.com/specimen/Inter) for body text.
- Tabular numerals, hairline dividers, a considered spacing scale, and custom
  line icons (no emoji, no stock components).
- Fully responsive, light-weight entrance animations, and
  `prefers-reduced-motion` respected.
- Live widgets show skeleton loaders while fetching and **degrade gracefully** —
  if an upstream API is down, the card falls back to curated content instead of
  erroring.

&nbsp;

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) + React 19
- TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- Server-side route handlers proxy the public APIs (keeps calls server-side,
  avoids CORS, adds timeouts + fallbacks)

**No API keys required.** Every live source is free and keyless.

&nbsp;

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Production build:

```bash
npm run build && npm run start
```

&nbsp;

## Deploy to Vercel

This is a standard Next.js app, so it deploys to Vercel with zero configuration:

1. Push to GitHub (already done).
2. On [vercel.com/new](https://vercel.com/new), **Import** this repository.
3. Accept the defaults and **Deploy**. No environment variables needed.

&nbsp;

## Project structure

```
app/
├─ api/
│  ├─ quote/route.ts         # ZenQuotes proxy + fallback
│  ├─ on-this-day/route.ts   # Wikipedia "on this day" proxy
│  └─ weather/route.ts       # Open-Meteo proxy (configurable location)
├─ components/               # Header + one component per card
├─ lib/
│  └─ sample-data.ts         # Swap these for real API calls to go fully live
├─ globals.css               # Design tokens + primitives
├─ layout.tsx                # Fonts + metadata
└─ page.tsx                  # Dashboard composition
```

Change the default weather location in `app/api/weather/route.ts`, or call
`/api/weather?lat=..&lon=..&label=..`.

&nbsp;

---

Built by **Grant Voytovich**.
