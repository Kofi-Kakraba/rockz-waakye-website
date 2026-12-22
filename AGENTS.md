<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Restaurant template

- Per-restaurant values (identity, colours, fonts, photos, story stats) live in `restaurant.config.ts`; the demo menu lives in `lib/seed.ts`. Do not hardcode restaurant copy in components.
- `npm run new-restaurant -- --name "…"` scaffolds a new site from this repo; see `docs/TEMPLATE.md`.
- One deployment serves one restaurant. Keep Demo Mode working with no environment variables.
