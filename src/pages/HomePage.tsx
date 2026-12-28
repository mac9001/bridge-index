import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BridgeCard } from '../components/BridgeCard';
import { BridgeComparer } from '../components/BridgeComparer';
import { BridgeMap } from '../components/BridgeMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { dataset, formatSpanShort, formatTotalLength } from '../data/db';
import { BRIDGE_LISTS } from '../data/lists';

const HOME_FAQS = [
  {
    q: 'What is the difference between main span and total length?',
    a: 'Main span measures the clear unsupported leap between a bridge’s two primary towers or piers—for example, 2,023 m at the 1915 Çanakkale Bridge. Total length measures the entire end-to-end structure including approach spans and viaducts, which reaches 164.8 km on the Danyang–Kunshan Grand Bridge.',
  },
  {
    q: 'How are tower height and deck clearance measured in Bridge Index?',
    a: 'Tower or max height measures the tallest structural element from its lowest visible foundation or ground/water footing to its peak apex (e.g. 343 m at Millau Viaduct). Clearance measures the vertical drop beneath the deck above water or valley floor (e.g. 565 m at Duge Bridge).',
  },
  {
    q: 'Which bridges in Bridge Index are open to pedestrians?',
    a: 'Fifty-one of the 100 profiled bridges include dedicated public walkways or footbridge decks, while four more offer guided skywalks or annual event crossings. Every detail page features an interactive Walk-Time & Crossing Calculator alongside its pedestrian-access badge.',
  },
];

export function HomePage() {
  const [regionId, setRegionId] = useState<string>('');

  const filteredBridges = useMemo(
    () =>
      regionId
        ? dataset.bridges.filter((b) => b.region_id === regionId)
        : dataset.bridges,
    [regionId]
  );

  const longestSpan = [...dataset.bridges].sort((a, b) => b.main_span_m - a.main_span_m).slice(0, 6);
  const highestDeck = [...dataset.bridges].sort((a, b) => b.clearance_m - a.clearance_m).slice(0, 6);
  const oldest = [...dataset.bridges].sort((a, b) => a.opened_year - b.opened_year).slice(0, 6);

  return (
    <div className="container page-flow">
      <section className="hero-card">
        <p className="eyebrow">World Engineering Atlas &middot; 100 Iconic Crossings</p>
        <h1>Earth’s Great Bridges &amp; Mega-Spans</h1>
        <p className="hero-lead">
          A normalized open-data atlas cataloging {dataset.counts.bridges} iconic bridges across{' '}
          {dataset.counts.countries} countries and {dataset.counts.regions} global regions — from
          unmortared Roman limestone aqueducts to two-kilometer suspension straits, complete with
          Natural Earth maps, true-scale skyline bars, and interactive walk-time calculators.
        </p>
        <div className="hero-actions">
          <Link to="/bridges/" className="btn-primary">
            Explore All {dataset.counts.bridges} Bridges &rarr;
          </Link>
          <Link to="/lists/" className="btn-secondary">
            Browse 8 Top 10 Lists
          </Link>
          <Link to="/compare/" className="btn-secondary">
            Compare Any 2 Bridges
          </Link>
        </div>
        <dl className="hero-stats">
          <div>
            <dt>Iconic Bridges</dt>
            <dd>{dataset.counts.bridges}</dd>
          </div>
          <div>
            <dt>Countries</dt>
            <dd>{dataset.counts.countries}</dd>
          </div>
          <div>
            <dt>UNESCO Listed</dt>
            <dd>{dataset.counts.unesco}</dd>
          </div>
          <div>
            <dt>Cross-Index Links</dt>
            <dd>{dataset.counts.crosslinks}</dd>
          </div>
        </dl>
      </section>

      <section className="section-block" aria-labelledby="atlas-heading">
        <div className="section-head">
          <div>
            <h2 id="atlas-heading">World Bridges Atlas</h2>
            <p className="muted">
              Filter by region or select any amber/steel marker to open its engineering profile (gold ring denotes UNESCO recognition).
            </p>
          </div>
        </div>
        <div className="pill-rail" role="group" aria-label="Filter atlas by region">
          <button
            type="button"
            className={`filter-pill${regionId === '' ? ' active' : ''}`}
            onClick={() => setRegionId('')}
          >
            All ({dataset.bridges.length})
          </button>
          {dataset.regions.map((r) => {
            const count = dataset.bridges.filter((b) => b.region_id === r.id).length;
            return (
              <button
                key={r.id}
                type="button"
                className={`filter-pill${regionId === r.id ? ' active' : ''}`}
                onClick={() => setRegionId(r.id)}
              >
                {r.name} ({count})
              </button>
            );
          })}
        </div>
        <BridgeMap bridges={filteredBridges} defaultZoom={Boolean(regionId)} height={430} />
      </section>

      <section className="section-block" aria-labelledby="featured-heading">
        <div className="section-head">
          <h2 id="featured-heading">
            {regionId
              ? `${dataset.regions.find((r) => r.id === regionId)?.name ?? ''} Bridges`
              : 'Flagship World Bridges'}
          </h2>
          <Link to="/bridges/" className="btn-secondary">
            Filterable Directory &rarr;
          </Link>
        </div>
        <div className="bridge-grid">
          {filteredBridges.slice(0, regionId ? 12 : 9).map((b) => (
            <BridgeCard key={b.id} bridge={b} />
          ))}
        </div>
      </section>

      <BridgeComparer initialA="1915-canakkale-bridge" initialB="golden-gate-bridge" />

      <section className="section-block split-lists">
        <div className="panel-card">
          <h2>Longest Main Spans</h2>
          <ol className="rank-list">
            {longestSpan.map((b) => (
              <li key={b.id}>
                <Link to={`/bridges/${b.id}/`}>{b.name}</Link>
                <span className="mono muted">{formatSpanShort(b.main_span_m)}</span>
              </li>
            ))}
          </ol>
          <p className="panel-foot-link"><Link to="/lists/longest-main-span/">Full Top 10 Main Spans &rarr;</Link></p>
        </div>
        <div className="panel-card">
          <h2>Highest Bridge Decks</h2>
          <ol className="rank-list">
            {highestDeck.map((b) => (
              <li key={b.id}>
                <Link to={`/bridges/${b.id}/`}>{b.name}</Link>
                <span className="mono muted">{formatSpanShort(b.clearance_m)} drop</span>
              </li>
            ))}
          </ol>
          <p className="panel-foot-link"><Link to="/lists/highest-deck/">Full Top 10 Highest Decks &rarr;</Link></p>
        </div>
        <div className="panel-card">
          <h2>Oldest Standing Bridges</h2>
          <ol className="rank-list">
            {oldest.map((b) => (
              <li key={b.id}>
                <Link to={`/bridges/${b.id}/`}>{b.name}</Link>
                <span className="mono muted">{b.opened_display}</span>
              </li>
            ))}
          </ol>
          <p className="panel-foot-link"><Link to="/lists/oldest-bridges/">Full Top 10 Oldest &rarr;</Link></p>
        </div>
      </section>

      <section className="section-block" aria-labelledby="types-heading">
        <h2 id="types-heading">Browse by Structural Type</h2>
        <div className="origin-grid">
          {dataset.types.map((t) => {
            const count = dataset.bridges.filter((b) => b.type_id === t.id).length;
            return (
              <Link key={t.id} to={`/types/${t.id}/`} className="origin-tile">
                <strong>{t.name}</strong>
                <span className="mono accent-text">{count} bridges</span>
                <p className="muted">{t.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section-block" aria-labelledby="lists-heading">
        <div className="section-head">
          <h2 id="lists-heading">Curated Top 10 Engineering Lists</h2>
          <Link to="/lists/" className="btn-secondary">All 8 Lists &rarr;</Link>
        </div>
        <div className="origin-grid">
          {BRIDGE_LISTS.slice(0, 4).map((list) => (
            <Link key={list.id} to={`/lists/${list.id}/`} className="origin-tile">
              <span className="eyebrow">{list.eyebrow}</span>
              <strong>{list.title}</strong>
              <p className="muted">{list.shortDesc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="materials-heading">
        <h2 id="materials-heading">Browse by Material &amp; Era</h2>
        <div className="pill-rail">
          {dataset.materials.map((m) => (
            <Link key={m.id} to={`/materials/${m.id}/`} className="filter-pill link-pill">
              {m.name}
            </Link>
          ))}
          {dataset.eras.map((e) => (
            <Link key={e.id} to={`/eras/${e.id}/`} className="filter-pill link-pill">
              {e.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="editorial-card" aria-labelledby="about-atlas-heading">
        <h2 id="about-atlas-heading">How to Read Bridge Index</h2>
        <p>
          Every bridge is an engineering negotiation between physics, geology, weather, and budget.
          Spanning nearly 2,000 years—from the dry-laid limestone arches of Pont du Gard ({dataset.bridges.find((b) => b.id === 'pont-du-gard')?.opened_display}) to the
          aerodynamic steel twin-box deck of the 1915 Çanakkale Bridge ({formatSpanShort(2023)} main span) and the
          monumental {formatTotalLength(164800)} Danyang–Kunshan Grand Bridge—Bridge Index standardizes key measurements
          inside a foreign-key-enforced SQLite schema so travelers, students, and engineers can compare
          disparate crossings honestly.
        </p>
      </section>

      <FaqAccordion items={HOME_FAQS} />
    </div>
  );
}
