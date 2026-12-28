# AGENTS.md: Bridge Index

Rules for any agent (Claude, Gemini, other). Shared project knowledge, pipelines and tool gotchas live in **https://github.com/mac9001/agent-code** (start with its `AGENTS.md`, then `docs/sites/`). This file holds only what is specific to this repo.

## Working rules
- One open PR per repo: add to it instead of opening new ones, push rarely (every push triggers a build). Tell Maciej when the batch is ready; do not merge unless he says so.
- No secrets in git. Ask before spending credits, posting socially, or changing domains/DNS.
- Future AI imagery/media: no baked-in words (English names only); dark backgrounds matching `#0c1016` / `#131a23`; check AI output by eye.

## This repo
Normalized world bridges atlas, Vite + React + TS + `d3-geo`/`topojson-client`/`world-atlas`, deployed on Cloudflare Workers static assets (`wrangler.jsonc`, `previews: {}`). Default `SITE_URL`: `https://bridgeindex.fun`. Hub id: `bridges`.

## Commands
`npm run db`, `dev`, `typecheck`, `lint`, `test`, `build`. Per-route OG/JSON-LD (`CivicStructure` with `additionalType: "https://schema.org/Bridge"`, `FAQPage`, depth-4 `BreadcrumbList`) is generated in `scripts/prerender.mjs`.

## Dataset Scope
- **100 authentic iconic bridges** (`db/seed/bridges.csv`, ranks `1..100`) across 6 regions, 7 structural types, 5 materials, 5 construction eras, and 41 countries (`countries.csv`).
- Cross-links (`bridge_crosslinks.csv`) connect matching spans to Landmark Index, Mountain Index, and Waterfall Index.
- Every prerendered route targets rich editorial prose (`>= 300` words on all routes; `>= 600` words on `/bridges/<id>/` detail pages).

## Env
Build-time env: `SITE_URL`, `GTM_ID`, `GA_ID`, `ADSENSE_CLIENT`, `VITE_CONTACT_EMAIL`, `VITE_LANDMARK_SITE_URL`, `VITE_MOUNTAIN_SITE_URL`, `VITE_WATERFALL_SITE_URL`. About, Contact, Privacy, and Terms pages exist for AdSense.
