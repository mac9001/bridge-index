// Builds db/bridges.sqlite (foreign keys enforced) and src/data/bridges.json from db/seed/*.csv.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let q = false;
  const s = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) {
      if (ch === '"' && s[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        q = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      q = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && s[i + 1] === '\n') i++;
      row.push(cell);
      cell = '';
      if (row.some((v) => v !== '')) rows.push(row);
      row = [];
    } else {
      cell += ch;
    }
  }
  if (cell !== '' || row.length) {
    row.push(cell);
    if (row.some((v) => v !== '')) rows.push(row);
  }
  const head = rows.shift() ?? [];
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

const seed = (name) => parseCsv(readFileSync(`${root}db/seed/${name}.csv`, 'utf8'));
const dbPath = `${root}db/bridges.sqlite`;
if (existsSync(dbPath)) rmSync(dbPath);

const db = new DatabaseSync(dbPath);
db.exec(`
PRAGMA foreign_keys = ON;
CREATE TABLE regions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL,
  description TEXT NOT NULL
);
CREATE TABLE types (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL,
  description TEXT NOT NULL
);
CREATE TABLE materials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL,
  description TEXT NOT NULL
);
CREATE TABLE eras (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL,
  description TEXT NOT NULL
);
CREATE TABLE countries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  iso2 TEXT NOT NULL UNIQUE,
  region_id TEXT NOT NULL REFERENCES regions(id)
);
CREATE TABLE bridges (
  rank INTEGER PRIMARY KEY,
  id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  country_id TEXT NOT NULL REFERENCES countries(id),
  city_waterway TEXT NOT NULL,
  type_id TEXT NOT NULL REFERENCES types(id),
  material_id TEXT NOT NULL REFERENCES materials(id),
  era_id TEXT NOT NULL REFERENCES eras(id),
  opened_year INTEGER NOT NULL,
  opened_display TEXT NOT NULL,
  main_span_m REAL NOT NULL CHECK (main_span_m > 0),
  total_length_m REAL NOT NULL CHECK (total_length_m >= main_span_m),
  tower_height_m REAL NOT NULL CHECK (tower_height_m > 0),
  clearance_m REAL NOT NULL CHECK (clearance_m > 0),
  pedestrian_access TEXT NOT NULL CHECK (pedestrian_access IN ('yes', 'limited', 'no')),
  unesco INTEGER NOT NULL CHECK (unesco IN (0, 1)),
  lat REAL NOT NULL CHECK (lat BETWEEN -90 AND 90),
  lon REAL NOT NULL CHECK (lon BETWEEN -180 AND 180),
  summary TEXT NOT NULL,
  engineering_note TEXT NOT NULL,
  history_note TEXT NOT NULL,
  wikipedia_slug TEXT NOT NULL
);
CREATE TABLE bridge_crosslinks (
  bridge_id TEXT NOT NULL REFERENCES bridges(id),
  target_site TEXT NOT NULL CHECK (target_site IN ('landmark', 'mountain', 'waterfall')),
  target_slug TEXT NOT NULL,
  target_name TEXT NOT NULL,
  relation_note TEXT NOT NULL,
  PRIMARY KEY (bridge_id, target_site, target_slug)
);
`);

const tables = ['regions', 'types', 'materials', 'eras', 'countries', 'bridges', 'bridge_crosslinks'];
db.exec('BEGIN');
for (const table of tables) {
  const rows = seed(table);
  if (!rows.length) continue;
  const cols = Object.keys(rows[0]);
  const stmt = db.prepare(`INSERT INTO ${table} (${cols.join(',')}) VALUES (${cols.map(() => '?').join(',')})`);
  rows.forEach((row, i) => {
    try {
      stmt.run(...cols.map((c) => (row[c] === '' ? null : row[c])));
    } catch (err) {
      throw new Error(`db/seed/${table}.csv row ${i + 2}: ${err.message}\n${JSON.stringify(row)}`);
    }
  });
}
db.exec('COMMIT');

const all = (sql) => db.prepare(sql).all();
const regions = all('SELECT * FROM regions ORDER BY sort_order');
const types = all('SELECT * FROM types ORDER BY sort_order');
const materials = all('SELECT * FROM materials ORDER BY sort_order');
const eras = all('SELECT * FROM eras ORDER BY sort_order');
const countries = all('SELECT * FROM countries ORDER BY name');
const countryById = new Map(countries.map((c) => [c.id, c]));
const bridgeRows = all('SELECT * FROM bridges ORDER BY rank');
const crossRows = all('SELECT * FROM bridge_crosslinks ORDER BY bridge_id, target_site, target_name');

const rankBy = (arr, cmp) => {
  const sorted = [...arr].sort(cmp);
  return new Map(sorted.map((b, i) => [b.id, i + 1]));
};

const spanRank = rankBy(bridgeRows, (a, b) => b.main_span_m - a.main_span_m || a.rank - b.rank);
const lengthRank = rankBy(bridgeRows, (a, b) => b.total_length_m - a.total_length_m || a.rank - b.rank);
const towerRank = rankBy(bridgeRows, (a, b) => b.tower_height_m - a.tower_height_m || a.rank - b.rank);
const clearanceRank = rankBy(bridgeRows, (a, b) => b.clearance_m - a.clearance_m || a.rank - b.rank);
const ageRank = rankBy(bridgeRows, (a, b) => a.opened_year - b.opened_year || a.rank - b.rank);

const bridges = bridgeRows.map((b) => {
  const country = countryById.get(b.country_id);
  const crosslinks = crossRows
    .filter((c) => c.bridge_id === b.id)
    .map((c) => ({
      target_site: c.target_site,
      target_slug: c.target_slug,
      target_name: c.target_name,
      relation_note: c.relation_note,
    }));
  return {
    ...b,
    region_id: country?.region_id ?? '',
    country_name: country?.name ?? b.country_id,
    country_iso2: country?.iso2 ?? b.country_id.toUpperCase(),
    unesco: Boolean(b.unesco),
    span_rank: spanRank.get(b.id),
    length_rank: lengthRank.get(b.id),
    tower_rank: towerRank.get(b.id),
    clearance_rank: clearanceRank.get(b.id),
    age_rank: ageRank.get(b.id),
    crosslinks,
  };
});

const dataset = {
  generatedAt: new Date().toISOString(),
  counts: {
    bridges: bridges.length,
    regions: regions.length,
    types: types.length,
    materials: materials.length,
    eras: eras.length,
    countries: countries.length,
    unesco: bridges.filter((b) => b.unesco).length,
    crosslinks: crossRows.length,
  },
  regions,
  types,
  materials,
  eras,
  countries,
  bridges,
};

mkdirSync(`${root}src/data`, { recursive: true });
writeFileSync(`${root}src/data/bridges.json`, JSON.stringify(dataset, null, 2), 'utf8');
db.close();
console.log(
  `Built db/bridges.sqlite and src/data/bridges.json: ${bridges.length} bridges across ${countries.length} countries and ${regions.length} regions, ${crossRows.length} crosslinks.`
);
