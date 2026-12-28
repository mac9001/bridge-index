# Bridge Index

An open-data engineering atlas and reference guide covering **100 iconic bridges across 41 countries**, spanning ancient Roman masonry aqueducts to record-setting twenty-first-century suspension and cable-stayed mega-spans.

Part of the [mainindex.fun](https://mainindex.fun) network (hub id: `bridges`).

## Features

- **Normalized SQLite pipeline:** `db/seed/*.csv` → `scripts/build-db.mjs` (`node:sqlite`, `PRAGMA foreign_keys = ON`) → `db/bridges.sqlite` + `src/data/bridges.json`.
- **Natural Earth atlas maps:** Interactive `d3-geo` + `topojson-client` + `world-atlas/countries-110m.json` world/region zoom maps.
- **True-scale Skyline & Span Comparer:** Horizontal main-span comparisons against Burj Khalifa (828 m), Eiffel Tower (330 m), RMS Titanic (269 m), and an NFL field (109.7 m), plus vertical tower and clearance bars against the Statue of Liberty (93 m) and Eiffel Tower (330 m).
- **Interactive Walk-Time & Crossing Calculator:** Estimate crossing duration and step count across main span or total length with speed slider, presets, and pedestrian-access status.
- **Side-by-Side Bridge Comparer:** Compare any two bridges across span, total length, tower height, clearance, structural type, material, and opening year.
- **8 Curated Top 10 Lists & Full Taxonomy Routes:** Regions, structural types, materials, construction eras, and individual country pages.
- **Prerendered SEO & Structured Data:** Per-route OG/Twitter tags, canonical URLs, `sitemap.xml`, `robots.txt`, `404.html`, and JSON-LD `@graph` (`CivicStructure`/`Bridge`, `FAQPage`, depth-4 `BreadcrumbList`).

## Commands

```bash
npm run db          # Rebuild db/bridges.sqlite and src/data/bridges.json
npm run dev         # Start local Vite dev server
npm run typecheck   # TypeScript typecheck
npm run lint        # Run oxlint across src and scripts
npm run test        # Run Vitest unit & dataset checks
npm run build       # Typecheck, bundle, and prerender all routes
```

## Build-Time Environment Variables

- `SITE_URL` (default: `https://bridgeindex.fun`)
- `GTM_ID`, `GA_ID`, `ADSENSE_CLIENT`
- `VITE_CONTACT_EMAIL`
- `VITE_LANDMARK_SITE_URL`, `VITE_MOUNTAIN_SITE_URL`, `VITE_WATERFALL_SITE_URL`

## License

MIT License — see [LICENSE](./LICENSE).
