<div align="center">

# Goodstuff-Studio Website

**The marketing site for Goodstuff-Studio — an AI workspace that works the way you do.**

A fast, dark-themed, single-page product site built with React 19, Vite, Tailwind CSS 4
and a Hono-powered Cloudflare Worker. Content-driven, animation-rich, and fully
deployable as static assets with a tiny API surface.

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Hono](https://img.shields.io/badge/Hono-4-E36002?logo=hono&logoColor=white)](https://hono.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Bun](https://img.shields.io/badge/tested_with-Bun-F9F1E1?logo=bun&logoColor=black)](https://bun.sh)
[![License](https://img.shields.io/badge/license-MIT-10b981)](#-license)

</div>

---

## Table of Contents

- [About](#about)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Technology Stack](#%EF%B8%8F-technology-stack)
- [Getting Started](#-getting-started)
- [Project Architecture](#%EF%B8%8F-project-architecture)
- [The API](#-the-api)
- [Configuration & Deployment](#%EF%B8%8F-configuration--deployment)
- [Development Guide](#-development-guide)
- [Content Editing](#%EF%B8%8F-content-editing)
- [FAQ](#-faq)
- [License](#-license)
- [Credits](#-credits)

---

## About

This repository contains the **public website for [Goodstuff-Studio](https://goodstuffdesigns.co.za)**, a local-first
AI workspace for Windows built by [Goodstuff Designs](https://goodstuffdesigns.co.za). The site is the product's
front door: it explains what the studio does, showcases real screenshots, walks new users
through setup, lists pricing, and distributes the Windows installer behind a password gate.

It solves a simple problem: the product is content-heavy (23 features, 4 agents, changelogs,
pricing tiers, FAQ) but the site needed to stay **fast, dark, and easy to re-theme**. Almost all
copy lives in a single typed content module, so the layout never has to be touched to change
what the page says.

**Who it's for**

- Visitors evaluating Goodstuff-Studio and downloading the installer
- The Goodstuff Designs team, who re-theme or update copy without touching components
- Developers extending the site with new sections or API routes

**What makes it different**

- **Copy is data.** Every word on the page lives in `src/content.ts` — sections read from it, so
  re-branding or re-ordering is a one-file (or one-import) change.
- **No router library.** A ~60-line client-side router in `src/main.tsx` handles `/` and
  `/pricing` with animated page transitions.
- **Edge-ready.** Static assets plus a Hono Worker for the API, with request-body limits and
  JSON-only API errors baked in.

---

## 📸 Screenshots

Real captures from the shipped build, stored in `dist/client/`:

| Home | Agents | Settings |
| :---: | :---: | :---: |
| ![Home section of the site](dist/client/Home.png) | ![Agents section of the site](dist/client/Agents.png) | ![Settings section of the site](dist/client/Settings.png) |

> These are the app screenshots the site's *Showcase* section displays. Full-page captures of
> the website itself (hero, pricing table, FAQ) would be a welcome addition — place them in
> `docs/` or `.github/assets/` and reference them here.

---

## ✨ Features

### Page & Content

| Feature | What it does | Why it matters |
| --- | --- | --- |
| **Section-based landing page** | Hero, logo marquee, features grid, "how it's built" steps, showcase tabs, changelog, pricing, download, FAQ, maker bio, CTA and footer — 11 independent sections | Each section is a self-contained component; remove or reorder one by editing a single import list in `src/App.tsx` |
| **Single-source copy** | All headlines, feature bullets, pricing tiers, FAQ entries and footer links live in `src/content.ts` (~420 lines of typed data) | Re-theming for a different product requires no layout changes |
| **Showcase tabs** | Three real app screenshots (Home, Agents, Settings) with per-tab captions, click-to-zoom | Demonstrates the actual product, not mockups |
| **What's-new diff** | A structured changelog for v5.7.1 with highlight cards and bullet lists | Communicates releases without a separate blog |
| **Pricing page** | Dedicated `/pricing` route with four plans, monthly/yearly toggle, feature-comparison matrix and pricing FAQ | Separate lightweight route instead of overloading the landing page |

### Interaction & Motion

| Feature | What it does | Why it matters |
| --- | --- | --- |
| **Animated page transitions** | `AnimatePresence`-driven opacity/scale/slide transitions between routes | Feels like an app, not a document |
| **Scroll reveal** | A reusable `<Reveal>` component fades sections in as they enter the viewport | Draws attention without hurting readability |
| **Aurora background** | Three layered, GPU-friendly CSS keyframe animations behind the hero | Visual identity with zero JavaScript cost |
| **Marquee logo cloud** | Infinite CSS scroll of the product's capability keywords | Compact way to surface 18 headline features |
| **Newsletter form** | Email capture in the CTA section, posting to `/api/subscribe` with inline validation feedback | Working conversion path, not a dead form |

### Platform & API

| Feature | What it does | Why it matters |
| --- | --- | --- |
| **Hono API layer** | `/api/health` and `/api/subscribe` served from a Cloudflare Worker; everything else falls through to static assets in SPA mode | Real backend hooks without a server framework |
| **Input hardening** | 16 KB body limit on all `/api/*` routes (413 on overflow), email regex validation, malformed-JSON safe handling, JSON-only 404s for unknown API paths | Covered by automated tests |
| **Client-side router** | History-API routing for `/` and `/pricing` with smooth hash scrolling, external-link passthrough and animated route swaps | No router dependency; full control over transition behavior |
| **Build hygiene** | A post-build script strips hidden files and source maps from `dist/` | Output matches exactly what the hosting uploader accepts |

---

## 🛠️ Technology Stack

| Layer | Technology | Role |
| --- | --- | --- |
| UI | [React 19](https://react.dev) + [TypeScript 5](https://www.typescriptlang.org) | Component model, strict typing |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite`, CSS-first `@theme` tokens | Dark design system: black surfaces, emerald accent `#10b981`, Inter + JetBrains Mono |
| Animation | [Motion](https://motion.dev) (`motion/react`) | Page transitions and scroll reveals |
| Icons | [lucide-react](https://lucide.dev) | Vector icons throughout the UI |
| API | [Hono 4](https://hono.dev) on a [Cloudflare Worker](https://developers.cloudflare.com/workers/) | `/api/*` routes, body limiting, asset fall-through |
| Build | [Vite 8](https://vite.dev), `@vitejs/plugin-react` | Dev server, bundling, Cloudflare integration |
| Testing | [Bun test](https://bun.sh/docs/cli/test) | API route unit tests (`tests/api.test.ts`) |
| Deploy | `deploy.json` (SPA mode, static assets + ESM worker module) | Site upload format |

---

## 🚀 Getting Started

### Prerequisites

| Requirement | Notes |
| --- | --- |
| [Bun](https://bun.sh) 1.x | Package manager and test runner (`bun.lock` is committed) |
| [Node.js](https://nodejs.org) 20+ | Runs the post-build script and Vite tooling |
| A Cloudflare-compatible host (optional) | Only needed for deploying the production build |

### Install

```bash
bun install
```

### Develop

```bash
bun run dev        # vite --host 0.0.0.0 — LAN-accessible dev server
```

### Test

```bash
bun run test       # bun test tests — API route behavior tests
```

### Build for production

```bash
bun run build      # vite build && node scripts/postbuild.mjs
```

Output lands in `dist/`:

- `dist/client/` — the static site (HTML, hashed JS/CSS, screenshots, logos)
- `dist/saas_landing/index.js` — the bundled Hono Worker entry point

### Type-check

```bash
bun run typecheck  # tsc --noEmit
```

### Preview a production build locally

```bash
bun run preview
```

---

## 🗺️ Project Architecture

```
├── index.html                 # Vite entry — meta tags, fonts, root element
├── package.json               # Scripts and dependencies (ESM)
├── bun.lock                   # Locked dependency graph
├── deploy.json                # Hosting manifest: assets dir, worker module, SPA mode
├── scripts/
│   └── postbuild.mjs          # Removes dotfiles and .map files from dist/
├── tests/
│   └── api.test.ts            # Bun tests for the Worker's API routes
├── src/
│   ├── main.tsx               # Bootstrap + client-side router (/, /pricing)
│   ├── App.tsx                # Landing page: ordered stack of sections
│   ├── PricingPage.tsx        # Pricing route composition
│   ├── content.ts             # ALL page copy — brand, features, pricing, FAQ…
│   ├── styles.css             # Tailwind 4 @theme tokens, keyframes, design system
│   ├── components/            # Reusable primitives
│   │   ├── Aurora.tsx         #   Animated gradient background
│   │   ├── Button.tsx         #   Shared button styles
│   │   ├── Container.tsx      #   Page-width wrapper
│   │   ├── DashboardMock.tsx  #   Hero app-window mockup
│   │   ├── Logo.tsx           #   Brand mark
│   │   ├── Reveal.tsx         #   Scroll-into-view animation wrapper
│   │   └── SectionHeading.tsx #   Eyebrow + title + description block
│   ├── sections/              # One component per page section
│   │   ├── Nav.tsx  Hero.tsx  LogoCloud.tsx  Features.tsx
│   │   ├── Steps.tsx  Showcase.tsx  WhatsNew.tsx  Pricing.tsx
│   │   ├── Download.tsx  Faq.tsx  Maker.tsx  Cta.tsx  Footer.tsx
│   │   └── AgentsBanner.tsx
│   ├── lib/
│   │   └── cx.ts              # className join helper
│   └── worker/
│       └── index.ts           # Hono app: /api/health, /api/subscribe, asset fall-through
└── dist/                      # Build output (client assets + bundled worker)
```

### How the pieces fit

1. **`index.html` → `main.tsx`** — Vite serves the shell; `main.tsx` mounts React and wraps the
   tree in a custom `Router` that intercepts same-origin link clicks, pushes history entries and
   animates between `/` (`App`) and `/pricing` (`PricingPage`).
2. **Sections read `content.ts`** — no section hardcodes its copy. Editing the site is editing
   data; deleting a section is deleting one JSX line in `App.tsx`.
3. **Design tokens live in `styles.css`** — a Tailwind 4 `@theme` block defines colors, radii,
   fonts and keyframes once; components consume them as standard Tailwind utilities.
4. **One Worker, two responsibilities** — `/api/*` requests hit the Hono app (with a 16 KB body
   cap); every other request falls through to `ASSETS.fetch()` in SPA mode, so deep links and
   `/pricing` resolve to `index.html`.
5. **Build pipeline** — `vite build` bundles client and worker; `scripts/postbuild.mjs` cleans
   `dist/` so `deploy.json` can point at it directly.

---

## 🔌 The API

All routes are defined in `src/worker/index.ts` and verified by `tests/api.test.ts`.

### `GET /api/health`

Liveness probe.

```json
{ "ok": true }
```

### `POST /api/subscribe`

Newsletter / waitlist capture. **Currently a demo stub** — it validates and acknowledges but
does not persist. The source includes a comment marking where to wire an email provider or a
D1 table.

```bash
curl -X POST https://example.com/api/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com"}'
```

```json
{ "ok": true, "demo": true }
```

| Input | Response |
| --- | --- |
| Valid email | `200` — `{ "ok": true, "demo": true }` |
| Missing/invalid email | `400` — `{ "error": "Enter a valid email address." }` |
| Malformed JSON, wrong types | `400` — JSON error (never a 500) |
| Body > 16 KB | `413` — `{ "error": "Request is too large." }` |
| Any other `/api/*` path | `404` — `{ "error": "Not found." }` |

> **Note:** unknown API routes intentionally return JSON rather than falling through to HTML,
> so client code always receives parseable responses. This behavior is explicitly tested.

---

## ⚙️ Configuration & Deployment

### Environment variables

None required. The Worker binds a single asset binding:

```ts
type Env = { ASSETS: Fetcher }
```

The newsletter endpoint is a stub — when wiring a real provider, add its credentials to your
host's secret/environment settings rather than to the repo.

### `deploy.json`

The hosting manifest the platform consumes:

```json
{
  "entrypoint": "index.js",
  "compatibilityDate": "2026-09-29",
  "modules": [{ "name": "index.js", "type": "esm", "path": "./dist/saas_landing/index.js" }],
  "assetsDirectory": "./dist/client",
  "spa": true
}
```

### Deploying

```bash
bun run build
# upload the repository root — deploy.json points the platform at
# dist/client (assets, SPA mode) and dist/saas_landing/index.js (worker)
```

`scripts/postbuild.mjs` guarantees `dist/` contains nothing the uploader rejects (dotfiles,
source maps), so the build output is upload-ready as-is.

---

## 💻 Development Guide

### Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vite --host 0.0.0.0` | Dev server reachable from other devices on the LAN |
| `build` | `vite build && node scripts/postbuild.mjs` | Production bundle + output cleanup |
| `preview` | `vite preview` | Serve the production build locally |
| `typecheck` | `tsc --noEmit` | Strict type validation, no emit |
| `test` | `bun test tests` | API route tests |

### Workflow

1. Start `bun run dev` and edit `src/`.
2. Changing page copy? Edit `src/content.ts` only.
3. Changing look and feel? Edit design tokens in `src/styles.css` (`@theme` block) — colors,
   radii and fonts propagate everywhere.
4. Before committing: `bun run typecheck && bun run test && bun run build`.

### Testing

Tests exercise the Worker directly via Hono's `app.request()` — no network, no mocks:

```bash
bun run test
```

Covered behavior: malformed JSON and wrong-typed bodies return JSON errors with 4xx status;
oversized bodies return 413; unknown API routes return JSON 404s instead of HTML.

### Contributing

This is primarily a product site maintained by Goodstuff Designs, but clean PRs are welcome:

1. Fork and create a feature branch.
2. Keep copy changes in `src/content.ts`.
3. Run `bun run typecheck && bun run test && bun run build` before opening a PR.
4. Keep diffs focused — one section or concern per PR.

### Troubleshooting

| Symptom | Fix |
| --- | --- |
| `bun` not found | Install Bun: `powershell -c "irm bun.sh/install.ps1 | iex"` |
| Build output rejected by host | Confirm `bun run build` ran (not plain `vite build`) — the post-build step removes offending files |
| Dev server unreachable from phone | `dev` binds `0.0.0.0`; use your machine's LAN IP and port from the Vite banner |
| API returns HTML instead of JSON | Requests must target `/api/*`; other paths fall through to static assets by design |

---

## ✍️ Content Editing

The site is designed to be re-themed without touching components.

**Change what a section says** — edit `src/content.ts`:

```ts
export const hero = {
  badge: 'New in 5.7.1: a fourth agent (Hermes), mini apps, voice dock',
  title: ['An AI workspace that', 'works the way you do.'],
  description: 'Agents that use your files, drive a real browser…',
  primary: { label: 'Download for Windows', href: '#download' },
  // …
}
```

**Remove a section** — delete one line from the stack in `src/App.tsx`:

```tsx
<main>
  <Hero />
  <LogoCloud />
  <Features />
  {/* remove or reorder freely */}
</main>
```

**Re-brand colors and fonts** — edit the Tailwind 4 tokens in `src/styles.css`:

```css
@theme {
  --color-bg: #000000;
  --color-accent: #10b981;
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

---

## ❓ FAQ

**Is the site static?**
Mostly. Assets are served statically in SPA mode; the Worker adds a small JSON API
(`/api/health`, `/api/subscribe`) in front of them.

**Does `/pricing` need server rewrites?**
No. `deploy.json` sets `"spa": true`, so any non-API path resolves to `index.html` and the
client router takes over.

**Where do I edit the pricing tiers?**
`src/content.ts` → `export const pricing` — plans, comparison matrix and pricing FAQ are all
data.

**Is the newsletter form live?**
It validates and responds, but persistence is a stub. Wire an email provider or D1 table in
`src/worker/index.ts` (the code marks the spot).

**Which models/agents does the *product* support?**
That's Goodstuff-Studio the app, not this site — see the product pages at
[goodstuffdesigns.co.za](https://goodstuffdesigns.co.za).

---

## 📄 License

Released under the **MIT License** — matching the product license declared by
Goodstuff-Studio. See the app distribution for the full license text.

---

## 💎 Credits

Built and maintained by **[Goodstuff Designs](https://goodstuffdesigns.co.za)** —
*Technology that behaves. Websites that work.*

- Product: [Goodstuff-Studio](https://goodstuffdesigns.co.za)
- GitHub: [Code-NameCode](https://github.com/Code-NameCode)
- Contact: [admin@goodstuffdesigns.co.za](mailto:admin@goodstuffdesigns.co.za) · [WhatsApp](https://wa.me/27799374801)
- Social: [Facebook](https://www.facebook.com/goodstuffdesigns) · [Instagram](https://www.instagram.com/goodstuff.designs/) · [LinkedIn](https://www.linkedin.com/company/goodstuff-designs) · [YouTube](https://www.youtube.com/@Goodstuff-Designs) · [X](https://x.com/GS_Designs_za)

Thanks to the teams behind [React](https://react.dev), [Vite](https://vite.dev),
[Tailwind CSS](https://tailwindcss.com), [Hono](https://hono.dev),
[Motion](https://motion.dev), [Lucide](https://lucide.dev) and [Bun](https://bun.sh).

---

<div align="center">

**Clear systems. Reliable support. Useful progress.**

© Goodstuff Designs · [Privacy](https://goodstuffdesigns.co.za/privacy) · [Cookies](https://goodstuffdesigns.co.za/cookie-policy)

</div>
