# Rana Awais — Portfolio

A single-page portfolio built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**, exported as a fully static site — no server, no API routes, nothing to run at request time.

## Stack

- Next.js 14 with `output: "export"` (static HTML/CSS/JS only)
- TypeScript
- Tailwind CSS with custom design tokens (see `tailwind.config.ts`)
- `lucide-react` for icons (no emoji anywhere, per project convention)
- Self-hosted fonts via `@fontsource` (Fraunces, Inter, JetBrains Mono) — no runtime calls to Google Fonts

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

This produces a static site in the `out/` folder. A pre-built copy is already included in this download under `out/` — you can open `out/index.html` directly, or serve it with any static server, to preview without installing anything.

## Deploy (serverless / static hosting)

Because the site is a static export, it runs on any static host — there's no Node server to keep alive. Pick whichever is easiest:

- **Netlify**: drag-and-drop the `out/` folder onto app.netlify.com/drop, or connect the repo with build command `npm run build` and publish directory `out`.
- **Vercel**: import the repo — Vercel detects `output: "export"` automatically. Build command `npm run build`, output directory `out`.
- **Cloudflare Pages**: build command `npm run build`, build output directory `out`.
- **GitHub Pages**: push the contents of `out/` to a `gh-pages` branch (a GitHub Action can automate this on every push to `main`).

## Editing content

All copy and data lives directly in the components — there's no CMS:

- `components/Hero.tsx` — name, tagline, social links
- `components/About.tsx` — bio + quick facts
- `components/Skills.tsx` — toolkit categories
- `components/Projects.tsx` — project cards (name, description, stack, links)
- `components/Education.tsx` — degree info
- `components/Contact.tsx` — email / phone / GitHub

To swap the profile photo, replace `public/awais.jpg` (any aspect ratio works — the hero frame crops to a square).

## Design notes

- Palette: near-black ink background, warm off-white text, a single brass/amber accent, all defined in `tailwind.config.ts`.
- The thin brass-diamond dividers between sections (`components/VerseBreak.tsx`) are the one recurring signature element — a nod to the breath between couplets in a ghazal.
- Respects `prefers-reduced-motion`.
