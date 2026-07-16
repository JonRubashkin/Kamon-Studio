# Kamon Studio

A fully static web app for Japanese family crests (kamon):

- **Gallery** — famous historical clan crests with notes
- **Editor** — build your own crest from a constrained set of parts
- **Randomizer** — generate a plausible random crest, weighted toward traditional-looking output
- **Export & share** — SVG/PNG download and shareable URLs *(Phase 4)*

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
