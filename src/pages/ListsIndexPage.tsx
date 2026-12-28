import { Link } from 'react-router-dom';
import { FaqAccordion } from '../components/FaqAccordion';
import { dataset } from '../data/db';
import { BRIDGE_LISTS, formatListMetric, getListBridges } from '../data/lists';

const LISTS_FAQS = [
  {
    q: 'How are Bridge Index Top 10 rankings compiled?',
    a: 'Six rankings sort directly from our normalized SQLite columns (main_span_m, total_length_m, tower_height_m, clearance_m, opened_year, and UNESCO status), while the suspension and cable-stayed collections filter by structural type_id.',
  },
  {
    q: 'Are under-construction bridges excluded?',
    a: 'Yes. Bridge Index tracks completed, opened crossings through 2025 (including India’s Chenab Rail Bridge, opened for rail service in 2025). Proposed or uncompleted spans are omitted until commissioned.',
  },
];

export function ListsIndexPage() {
  return (
    <div className="container page-flow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Bridge Index</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Top 10 Lists</span>
      </nav>

      <header className="group-header">
        <p className="eyebrow">Curated Engineering Rankings</p>
        <h1>Bridge Index Top 10 Lists</h1>
        <p className="hero-lead">
          Eight ranked engineering collections drawn from our normalized {dataset.counts.bridges}-bridge
          atlas—comparing record main spans, end-to-end length, skyscraper-scale pylons, extreme gorge
          clearances, ancient masonry endurance, and UNESCO World Heritage milestones.
        </p>
      </header>

      <div className="lists-hub-grid">
        {BRIDGE_LISTS.map((list) => {
          const top3 = getListBridges(list.id).slice(0, 3);
          return (
            <article key={list.id} className="panel-card list-hub-card">
              <span className="eyebrow">{list.eyebrow}</span>
              <h2><Link to={`/lists/${list.id}/`}>{list.title}</Link></h2>
              <p className="muted">{list.shortDesc}</p>
              <ol className="rank-list">
                {top3.map((b) => (
                  <li key={b.id}>
                    <Link to={`/bridges/${b.id}/`}>{b.name}</Link>
                    <span className="mono muted">{formatListMetric(b, list.metricKey)}</span>
                  </li>
                ))}
              </ol>
              <p className="panel-foot-link">
                <Link to={`/lists/${list.id}/`}>View Full Top 10 &amp; Map &rarr;</Link>
              </p>
            </article>
          );
        })}
      </div>

      <section className="editorial-card">
        <h2>Why Multiple Rankings Matter</h2>
        <p>
          No single number defines a “greatest” bridge. A Roman stone aqueduct spanning just 24.5 m
          per arch remains structurally extraordinary because it has endured dry-laid without mortar for
          two millennia, while a 164.8 km concrete rail viaduct conquers soft delta geology through
          sheer industrial precision. Separating records into eight focused lists clarifies what makes
          each structural category remarkable—from tension-driven steel catenaries to high-altitude
          mountain canyon arches.
        </p>
      </section>

      <FaqAccordion items={LISTS_FAQS} />
    </div>
  );
}
