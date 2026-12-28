import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BridgeCard } from '../components/BridgeCard';
import { dataset } from '../data/db';

type SortKey = 'rank' | 'span' | 'length' | 'tower' | 'clearance' | 'oldest' | 'newest' | 'name';

export function BridgesPage() {
  const [query, setQuery] = useState('');
  const [regionId, setRegionId] = useState('');
  const [typeId, setTypeId] = useState('');
  const [materialId, setMaterialId] = useState('');
  const [eraId, setEraId] = useState('');
  const [pedOnly, setPedOnly] = useState(false);
  const [unescoOnly, setUnescoOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>('rank');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = dataset.bridges.filter((b) => {
      if (regionId && b.region_id !== regionId) return false;
      if (typeId && b.type_id !== typeId) return false;
      if (materialId && b.material_id !== materialId) return false;
      if (eraId && b.era_id !== eraId) return false;
      if (pedOnly && b.pedestrian_access !== 'yes') return false;
      if (unescoOnly && !b.unesco) return false;
      if (!q) return true;
      const hay = `${b.name} ${b.country_name} ${b.city_waterway} ${b.summary} ${b.opened_display}`.toLowerCase();
      return hay.includes(q);
    });
    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'span':
          return b.main_span_m - a.main_span_m;
        case 'length':
          return b.total_length_m - a.total_length_m;
        case 'tower':
          return b.tower_height_m - a.tower_height_m;
        case 'clearance':
          return b.clearance_m - a.clearance_m;
        case 'oldest':
          return a.opened_year - b.opened_year;
        case 'newest':
          return b.opened_year - a.opened_year;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return a.rank - b.rank;
      }
    });
  }, [query, regionId, typeId, materialId, eraId, pedOnly, unescoOnly, sortBy]);

  return (
    <div className="container page-flow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Bridge Index</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Bridges</span>
      </nav>

      <header className="group-header">
        <p className="eyebrow">Complete Normalized Directory</p>
        <h1>All {dataset.counts.bridges} World Bridges</h1>
        <p className="hero-lead">
          Search and filter {dataset.counts.bridges} iconic crossings across {dataset.counts.countries} countries
          by structural system, primary material, construction era, pedestrian access, UNESCO status,
          or record dimensions.
        </p>
      </header>

      <div className="pill-rail" role="group" aria-label="Filter by region">
        <button type="button" className={`filter-pill${regionId === '' ? ' active' : ''}`} onClick={() => setRegionId('')}>
          All Regions
        </button>
        {dataset.regions.map((r) => (
          <button
            key={r.id}
            type="button"
            className={`filter-pill${regionId === r.id ? ' active' : ''}`}
            onClick={() => setRegionId(r.id)}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className="search-toolbar">
        <input
          type="search"
          className="search-input"
          placeholder="Search bridge, city, waterway, or country…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search bridges"
        />
        <select className="select-input" value={typeId} onChange={(e) => setTypeId(e.target.value)} aria-label="Filter by structural type">
          <option value="">All types</option>
          {dataset.types.map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
        <select className="select-input" value={materialId} onChange={(e) => setMaterialId(e.target.value)} aria-label="Filter by material">
          <option value="">All materials</option>
          {dataset.materials.map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
        <select className="select-input" value={eraId} onChange={(e) => setEraId(e.target.value)} aria-label="Filter by era">
          <option value="">All eras</option>
          {dataset.eras.map((e) => (
            <option key={e.id} value={e.id}>{e.name}</option>
          ))}
        </select>
        <select className="select-input" value={sortBy} onChange={(e) => setSortBy(e.target.value as SortKey)} aria-label="Sort bridges">
          <option value="rank">Sort: Featured rank</option>
          <option value="span">Sort: Longest main span</option>
          <option value="length">Sort: Longest overall</option>
          <option value="tower">Sort: Tallest tower/apex</option>
          <option value="clearance">Sort: Highest clearance</option>
          <option value="oldest">Sort: Oldest first</option>
          <option value="newest">Sort: Newest first</option>
          <option value="name">Sort: Name A–Z</option>
        </select>
      </div>

      <div className="toggle-checks">
        <label className="check-label">
          <input type="checkbox" checked={pedOnly} onChange={(e) => setPedOnly(e.target.checked)} />
          <span>Open to pedestrians only</span>
        </label>
        <label className="check-label">
          <input type="checkbox" checked={unescoOnly} onChange={(e) => setUnescoOnly(e.target.checked)} />
          <span>UNESCO World Heritage only ({dataset.counts.unesco})</span>
        </label>
      </div>

      <p className="results-meta">
        Showing <strong>{items.length}</strong> of {dataset.bridges.length} bridges
      </p>

      <div className="bridge-grid">
        {items.map((b) => (
          <BridgeCard key={b.id} bridge={b} />
        ))}
      </div>

      <section className="section-block" aria-labelledby="countries-index-heading">
        <h2 id="countries-index-heading">Browse by Country ({dataset.countries.length})</h2>
        <div className="pill-rail">
          {dataset.countries.map((c) => {
            const cnt = dataset.bridges.filter((b) => b.country_id === c.id).length;
            return (
              <Link key={c.id} to={`/countries/${c.id}/`} className="filter-pill link-pill">
                {c.name} ({cnt})
              </Link>
            );
          })}
        </div>
      </section>

      <section className="editorial-card">
        <h2>Directory Scope &amp; Taxonomy</h2>
        <p>
          Each entry in this directory is validated against foreign keys across six global regions,
          seven structural typologies, five primary materials, five construction eras, and forty-one
          countries. Main span, total length, tower height, and deck clearance are stored in meters
          alongside Imperial conversions so ancient stone aqueducts, iron railway viaducts, and
          two-kilometer suspension bridges can be filtered and ranked side by side.
        </p>
      </section>
    </div>
  );
}
