import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SSR_OUT = path.join(ROOT, 'dist-ssr');
const SITE_URL = (process.env.SITE_URL || 'https://bridgeindex.mainindex.fun').replace(/\/$/, '');
const GTM_ID = process.env.GTM_ID || '';
const GA_ID = process.env.GA_ID || '';
const ADSENSE_CLIENT = process.env.ADSENSE_CLIENT || '';

function headExtra() {
  const out = [];
  if (GTM_ID) {
    out.push(`<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');</script>`);
  }
  if (GA_ID) {
    out.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>`);
    out.push(`<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');</script>`);
  }
  if (ADSENSE_CLIENT) {
    out.push(`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>`);
  }
  return out.join('\n    ');
}

const BODY_EXTRA = GTM_ID
  ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`
  : '';

const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'bridges.json'), 'utf8'));

await build({
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: 'dist-ssr',
    emptyOutDir: true,
  },
  logLevel: 'silent',
});

const entryUrl = pathToFileURL(path.join(SSR_OUT, 'entry-server.js')).href;
const { render } = await import(entryUrl);
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function writeRoute(routePath, title, description, extra = {}) {
  const appHtml = render(routePath);
  const canonical = `${SITE_URL}${routePath}`;
  let html = template.replace('<!--app-html-->', appHtml);
  const meta = [
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  ];
  if (extra.jsonLd) {
    meta.push(`<script type="application/ld+json">${JSON.stringify(extra.jsonLd).replaceAll('<', '\\u003c')}</script>`);
  }
  html = html.replace('<!--head-extra-->', [...meta, headExtra()].filter(Boolean).join('\n    '));
  html = html.replace('<!--body-extra-->', BODY_EXTRA);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />\n    <link rel="canonical" href="${escapeHtml(canonical)}" />`
  );
  const rel = routePath === '/' ? 'index.html' : path.join(routePath.slice(1), 'index.html');
  const outPath = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

const regionsMap = new Map(data.regions.map((r) => [r.id, r]));
const typesMap = new Map(data.types.map((t) => [t.id, t]));
const materialsMap = new Map(data.materials.map((m) => [m.id, m]));

const LIST_ROUTES = [
  { id: 'longest-main-span', title: 'Top 10 Longest Main Spans', desc: 'The ten widest single unsupported bridge spans between main towers in Bridge Index.' },
  { id: 'longest-overall', title: 'Top 10 Longest Bridges Overall', desc: 'High-speed rail viaducts, bay trestles, and sea-crossing links ranked by total length.' },
  { id: 'tallest-structures', title: 'Top 10 Tallest Bridge Structures', desc: 'Skyscraper-scale bridge pylons, canyon arches, and tower masts ranked from base to apex.' },
  { id: 'highest-deck', title: 'Top 10 Highest Bridge Decks', desc: 'The highest road, rail, and footbridge decks measured vertically above valley floors.' },
  { id: 'oldest-bridges', title: 'Top 10 Oldest Standing Bridges', desc: 'Roman aqueducts, Sui-dynasty segmental arches, and medieval icons still spanning today.' },
  { id: 'iconic-suspension', title: 'Top 10 Iconic Suspension Bridges', desc: 'Historic and record-setting catenary suspension crossings celebrated worldwide.' },
  { id: 'record-cable-stayed', title: 'Top 10 Record Cable-Stayed Bridges', desc: 'The longest modern cable-stayed bridges balancing decks directly from towering pylons.' },
  { id: 'unesco-and-historic', title: 'Top 10 UNESCO & Historic Bridges', desc: 'UNESCO-inscribed aqueducts, railway arches, cantilever icons, and transporter bridges.' },
];

const routes = [
  {
    path: '/',
    title: 'Bridge Index — World Bridges Atlas, Span Comparer & Crossing Calculator',
    description: `Explore ${data.counts.bridges} iconic bridges across ${data.counts.countries} countries with Natural Earth maps, true-scale skyline comparisons, and walk-time calculators.`,
  },
  {
    path: '/bridges/',
    title: 'All 100 World Bridges — Bridge Index',
    description: `Filter ${data.counts.bridges} iconic bridges by region, structural type, primary material, construction era, pedestrian access, and UNESCO heritage status.`,
  },
  {
    path: '/compare/',
    title: 'Compare Any Two Bridges — Bridge Index',
    description: 'Side-by-side true-scale main span, total length, tower height, clearance, and skyline benchmark comparer for 100 world bridges.',
  },
  {
    path: '/lists/',
    title: 'Top 10 Bridge Engineering Lists — Bridge Index',
    description: 'Eight curated Top 10 bridge rankings covering longest main spans, tallest pylons, highest canyon decks, oldest standing bridges, and UNESCO icons.',
  },
  {
    path: '/about/',
    title: 'About Bridge Index — Dataset, Metrics & Methodology',
    description: 'How Bridge Index compiles its normalized 100-bridge atlas across 41 countries and six global regions.',
  },
  {
    path: '/contact/',
    title: 'Contact Bridge Index',
    description: 'Report a measurement update, pedestrian access change, or bridge nomination for Bridge Index.',
  },
  {
    path: '/privacy/',
    title: 'Privacy Policy — Bridge Index',
    description: 'Privacy Policy for Bridge Index.',
  },
  {
    path: '/terms/',
    title: 'Terms of Use — Bridge Index',
    description: 'Terms of Use and engineering reference disclaimer for Bridge Index.',
  },
];

for (const l of LIST_ROUTES) {
  routes.push({
    path: `/lists/${l.id}/`,
    title: `${l.title} — Bridge Index`,
    description: l.desc,
  });
}

for (const r of data.regions) {
  routes.push({
    path: `/regions/${r.id}/`,
    title: `${r.name} Bridges — Bridge Index`,
    description: r.description,
  });
}

for (const t of data.types) {
  routes.push({
    path: `/types/${t.id}/`,
    title: `${t.name} Bridges — Bridge Index`,
    description: t.description,
  });
}

for (const m of data.materials) {
  routes.push({
    path: `/materials/${m.id}/`,
    title: `${m.name} Bridges — Bridge Index`,
    description: m.description,
  });
}

for (const e of data.eras) {
  routes.push({
    path: `/eras/${e.id}/`,
    title: `${e.name} Bridges — Bridge Index`,
    description: e.description,
  });
}

for (const c of data.countries) {
  routes.push({
    path: `/countries/${c.id}/`,
    title: `${c.name} Bridges — Bridge Index`,
    description: `Explore iconic bridges in ${c.name} with Natural Earth location maps, structural metrics, materials, and walk-time estimates.`,
  });
}

for (const b of data.bridges) {
  const region = regionsMap.get(b.region_id);
  const type = typesMap.get(b.type_id);
  const material = materialsMap.get(b.material_id);
  const faqEntities = [
    {
      '@type': 'Question',
      name: `How long is the main span of the ${b.name}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${b.name} has a primary unsupported main span of ${b.main_span_m.toLocaleString('en-US')} m and a total length of ${b.total_length_m.toLocaleString('en-US')} m.`,
      },
    },
    {
      '@type': 'Question',
      name: `How tall is the ${b.name} and what is its clearance?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Its maximum tower or structural height reaches ${b.tower_height_m.toLocaleString('en-US')} m, with vertical deck clearance of ${b.clearance_m.toLocaleString('en-US')} m.`,
      },
    },
    {
      '@type': 'Question',
      name: `What type of bridge is the ${b.name}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${b.name} is a ${type?.name ?? b.type_id} bridge built primarily from ${(material?.name ?? b.material_id).toLowerCase()}.`,
      },
    },
    {
      '@type': 'Question',
      name: `When did the ${b.name} open?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Located in ${b.city_waterway}, ${b.country_name}, ${b.name} opened in ${b.opened_display}.`,
      },
    },
  ];
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Bridge Index', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: region?.name ?? b.region_id, item: `${SITE_URL}/regions/${b.region_id}/` },
    { '@type': 'ListItem', position: 3, name: b.country_name, item: `${SITE_URL}/countries/${b.country_id}/` },
    { '@type': 'ListItem', position: 4, name: b.name, item: `${SITE_URL}/bridges/${b.id}/` },
  ];

  routes.push({
    path: `/bridges/${b.id}/`,
    title: `${b.name} — Span, Height, Map & Walk Time | Bridge Index`,
    description: `${b.name} (${b.country_name}): ${b.main_span_m.toLocaleString('en-US')} m main span, ${b.total_length_m.toLocaleString('en-US')} m total length, opened ${b.opened_display}. ${b.summary}`.slice(0, 160),
    extra: {
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CivicStructure',
            additionalType: 'https://schema.org/Bridge',
            name: b.name,
            description: b.summary,
            url: `${SITE_URL}/bridges/${b.id}/`,
            geo: {
              '@type': 'GeoCoordinates',
              latitude: b.lat,
              longitude: b.lon,
            },
            sameAs: b.wikipedia_slug ? [`https://en.wikipedia.org/wiki/${b.wikipedia_slug}`] : undefined,
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqEntities,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbItems,
          },
        ],
      },
    },
  });
}

for (const r of routes) {
  writeRoute(r.path, r.title, r.description, r.extra);
}

fs.copyFileSync(path.join(DIST, 'index.html'), path.join(DIST, '404.html'));
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`, 'utf8');
const sitemapUrls = routes.map((r) => `  <url><loc>${escapeHtml(`${SITE_URL}${r.path}`)}</loc></url>`).join('\n');
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
  'utf8'
);

fs.rmSync(SSR_OUT, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes + sitemap.xml + robots.txt + 404.html.`);
