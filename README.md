# Kamon Studio

A fully static web app for Japanese family crests (kamon):

- **Gallery** — famous historical clan crests with notes
- **Editor** — build your own crest from a constrained set of parts
- **Randomizer** — generate a plausible random crest, weighted toward traditional-looking output
- **Export & share** — SVG/PNG download and shareable `?c=` URLs

Every crest is drawn as inline SVG from code — there are zero image assets.
All crests share one data model (`src/lib/crest.ts`); rendering is done by a
single renderer (`src/components/CrestSvg.tsx`) that composes independent
motif components (`src/components/motifs/`) purely via transforms.

## Development

```bash
npm install
npm run dev      # dev server
npm run build    # static export to ./out
```

Pages:

- `/` — famous crest gallery
- `/dev/motifs` — review page: every motif large, normal + inverted, plus enclosures

## Stack

Next.js (App Router, `output: 'export'`) + TypeScript + Tailwind CSS.
No server code, no database, no API routes, no runtime fetches.

## Deploying to Vercel

The site is a pure static export — Vercel needs no special configuration:

1. Push this repo to GitHub (already done if you're reading this there).
2. In Vercel: **Add New → Project → Import** the GitHub repo.
3. Framework preset: **Next.js** (auto-detected). Leave build command
   (`next build`) and output settings alone — Vercel understands
   `output: 'export'` and serves the `out/` directory.
4. Deploy. Every push to the production branch redeploys automatically.

To verify a deploy matches local, compare `npm run build && npx serve out`
against the production URL on `/`, `/editor/` and `/dev/motifs/`.
