import { useId, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BridgeCard } from '../components/BridgeCard';
import { BridgeMap } from '../components/BridgeMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { formatSpanShort, typesMap } from '../data/db';
import { BRIDGE_LISTS, formatListMetric, getListBridges, listsMap } from '../data/lists';

export function ListDetailPage() {
  const { id } = useParams<{ id: string }>();
  const list = id ? listsMap.get(id) : undefined;
  const bridges = id ? getListBridges(id) : [];
  const captionId = useId();

  if (!list || !bridges.length) {
    return (
      <div className="container not-found">
        <h1>List Not Found</h1>
        <Link to="/lists/" className="btn-primary">Browse All Top 10 Lists</Link>
      </div>
    );
  }

  const tableLabels = {
    '--label-1': '"Bridge"',
    '--label-2': '"Rank"',
    '--label-3': '"Country"',
    '--label-4': '"Type"',
    '--label-5': `"${list.metricLabel}"`,
    '--label-6': '"Opened"',
  } as CSSProperties;

  const faqs = [
    {
      q: `Which bridge ranks #1 in ${list.title}?`,
      a: `${bridges[0].name} (${bridges[0].country_name}) leads ${list.title} with ${list.metricLabel.toLowerCase()} of ${formatListMetric(bridges[0], list.metricKey)}.`,
    },
    {
      q: `How is ${list.title} sorted?`,
      a: list.methodology,
    },
    {
      q: `Where are the bridges in ${list.title} located?`,
      a: `This Top 10 spans ${new Set(bridges.map((b) => b.country_name)).size} countries, including ${[...new Set(bridges.map((b) => b.country_name))].join(', ')}.`,
    },
  ];

  return (
    <div className="container page-flow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Bridge Index</Link>
        <span aria-hidden="true">/</span>
        <Link to="/lists/">Top 10 Lists</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{list.title}</span>
      </nav>

      <header className="group-header">
        <p className="eyebrow">{list.eyebrow}</p>
        <h1>{list.title}</h1>
        <p className="hero-lead">{list.shortDesc}</p>
      </header>

      <section className="editorial-card">
        <h2>Engineering Context</h2>
        {list.intro.map((para) => (
          <p key={para}>{para}</p>
        ))}
        <p className="muted"><strong>Methodology:</strong> {list.methodology}</p>
      </section>

      <section className="section-block" aria-labelledby="list-table-heading">
        <h2 id="list-table-heading">Ranked Comparison Table</h2>
        <div tabIndex={0} role="region" aria-labelledby={captionId} className="table-wrapper">
          <table className="data-table responsive-table" style={tableLabels}>
            <caption id={captionId}>{list.title} — summary specifications</caption>
            <thead>
              <tr>
                <th>Bridge</th>
                <th className="num">#</th>
                <th>Country</th>
                <th>Type</th>
                <th className="num">{list.metricLabel}</th>
                <th className="num">Main Span</th>
                <th className="num">Opened</th>
              </tr>
            </thead>
            <tbody>
              {bridges.map((b, idx) => (
                <tr key={b.id}>
                  <th scope="row">
                    <Link to={`/bridges/${b.id}/`}>{b.name}</Link>
                  </th>
                  <td className="num mono">{idx + 1}</td>
                  <td><Link to={`/countries/${b.country_id}/`}>{b.country_name}</Link></td>
                  <td>{typesMap.get(b.type_id)?.name ?? b.type_id}</td>
                  <td className="num mono">{formatListMetric(b, list.metricKey)}</td>
                  <td className="num mono">{formatSpanShort(b.main_span_m)}</td>
                  <td className="num mono">{b.opened_display}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <BridgeMap bridges={bridges} defaultZoom={false} height={380} />

      <section className="section-block" aria-labelledby="cards-heading">
        <h2 id="cards-heading">Detailed Bridge Cards</h2>
        <div className="bridge-grid">
          {bridges.map((b) => (
            <BridgeCard key={b.id} bridge={b} />
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="more-lists-heading">
        <h2 id="more-lists-heading">Explore Other Top 10 Lists</h2>
        <div className="pill-rail">
          {BRIDGE_LISTS.filter((l) => l.id !== list.id).map((other) => (
            <Link key={other.id} to={`/lists/${other.id}/`} className="filter-pill link-pill">
              {other.title}
            </Link>
          ))}
        </div>
      </section>

      <FaqAccordion items={faqs} />
    </div>
  );
}
