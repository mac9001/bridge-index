import { useId, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BridgeCard } from '../components/BridgeCard';
import { BridgeMap } from '../components/BridgeMap';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  countriesMap,
  dataset,
  erasMap,
  formatSpanShort,
  materialsMap,
  regionsMap,
  typesMap,
} from '../data/db';
import {
  buildCountryEditorial,
  buildEraEditorial,
  buildGroupFaqs,
  buildMaterialEditorial,
  buildRegionEditorial,
  buildTypeEditorial,
} from '../data/prose';

type GroupKind = 'region' | 'type' | 'material' | 'era' | 'country';

export function GroupPage({ kind }: { kind: GroupKind }) {
  const { id } = useParams<{ id: string }>();
  const captionId = useId();

  const meta =
    kind === 'region'
      ? id ? regionsMap.get(id) : undefined
      : kind === 'type'
        ? id ? typesMap.get(id) : undefined
        : kind === 'material'
          ? id ? materialsMap.get(id) : undefined
          : kind === 'era'
            ? id ? erasMap.get(id) : undefined
            : id ? countriesMap.get(id) : undefined;

  const items = dataset.bridges.filter((b) => {
    if (kind === 'region') return b.region_id === id;
    if (kind === 'type') return b.type_id === id;
    if (kind === 'material') return b.material_id === id;
    if (kind === 'era') return b.era_id === id;
    return b.country_id === id;
  });

  if (!meta) {
    return (
      <div className="container not-found">
        <h1>Collection Not Found</h1>
        <Link to="/bridges/" className="btn-primary">Browse All Bridges</Link>
      </div>
    );
  }

  const eyebrow =
    kind === 'region'
      ? 'Regional Bridge Atlas'
      : kind === 'type'
        ? 'Structural Typology'
        : kind === 'material'
          ? 'Primary Material'
          : kind === 'era'
            ? 'Construction Era'
            : `Country Profile · ${regionsMap.get(countriesMap.get(meta.id)?.region_id ?? '')?.name ?? ''}`;

  const editorial =
    kind === 'region'
      ? buildRegionEditorial(regionsMap.get(meta.id)!, items)
      : kind === 'type'
        ? buildTypeEditorial(typesMap.get(meta.id)!, items)
        : kind === 'material'
          ? buildMaterialEditorial(materialsMap.get(meta.id)!, items)
          : kind === 'era'
            ? buildEraEditorial(erasMap.get(meta.id)!, items)
            : buildCountryEditorial(countriesMap.get(meta.id)!, items);

  const faqs = buildGroupFaqs(meta.name, items);

  const description = 'description' in meta ? meta.description : `Iconic bridges located in ${meta.name}, indexed by main span, length, height, material, and construction era.`;

  const regionIdForPeers = kind === 'country' ? countriesMap.get(meta.id)?.region_id : undefined;
  const regionalPeers =
    kind === 'country' && items.length < 3 && regionIdForPeers
      ? dataset.bridges
          .filter((b) => b.region_id === regionIdForPeers && b.country_id !== meta.id)
          .slice(0, 4)
      : [];

  const tableLabels = {
    '--label-1': '"Bridge"',
    '--label-2': '"Country"',
    '--label-3': '"Type"',
    '--label-4': '"Main Span"',
    '--label-5': '"Total Length"',
    '--label-6': '"Opened"',
  } as CSSProperties;

  return (
    <div className="container page-flow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Bridge Index</Link>
        <span aria-hidden="true">/</span>
        <Link to="/bridges/">Bridges</Link>
        {kind === 'country' && regionIdForPeers && (
          <>
            <span aria-hidden="true">/</span>
            <Link to={`/regions/${regionIdForPeers}/`}>{regionsMap.get(regionIdForPeers)?.name ?? regionIdForPeers}</Link>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span aria-current="page">{meta.name}</span>
      </nav>

      <header className="group-header">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{meta.name} Bridges</h1>
        <p className="hero-lead">{description}</p>
        <p className="results-meta">
          <strong>{items.length}</strong> iconic {items.length === 1 ? 'bridge' : 'bridges'} cataloged in Bridge Index
        </p>
      </header>

      <BridgeMap
        bridges={items.length === 1 ? dataset.bridges.filter((b) => b.region_id === items[0].region_id) : items}
        focusBridge={items.length === 1 ? items[0] : undefined}
        defaultZoom={kind === 'region' || kind === 'country'}
        showLocalityStrip={items.length === 1}
        height={370}
      />

      <section className="editorial-card">
        <h2>Engineering &amp; Geographic Overview</h2>
        {editorial.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </section>

      {items.length >= 2 && (
        <section className="section-block" aria-labelledby="group-table-heading">
          <h2 id="group-table-heading">{meta.name} Specifications Summary</h2>
          <div tabIndex={0} role="region" aria-labelledby={captionId} className="table-wrapper">
            <table className="data-table responsive-table" style={tableLabels}>
              <caption id={captionId}>{meta.name} bridges comparison table</caption>
              <thead>
                <tr>
                  <th>Bridge</th>
                  <th>Country</th>
                  <th>Type</th>
                  <th className="num">Main Span</th>
                  <th className="num">Total Length</th>
                  <th className="num">Opened</th>
                </tr>
              </thead>
              <tbody>
                {[...items]
                  .sort((a, b) => b.main_span_m - a.main_span_m)
                  .map((b) => (
                    <tr key={b.id}>
                      <th scope="row">
                        <Link to={`/bridges/${b.id}/`}>{b.name}</Link>
                      </th>
                      <td><Link to={`/countries/${b.country_id}/`}>{b.country_name}</Link></td>
                      <td>{typesMap.get(b.type_id)?.name ?? b.type_id}</td>
                      <td className="num mono">{formatSpanShort(b.main_span_m)}</td>
                      <td className="num mono">{formatSpanShort(b.total_length_m)}</td>
                      <td className="num mono">{b.opened_display}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="section-block" aria-labelledby="group-cards-heading">
        <h2 id="group-cards-heading">
          {items.length === 1 ? 'Featured Bridge Profile' : `${meta.name} Bridge Cards`}
        </h2>
        <div className="bridge-grid">
          {items.map((b) => (
            <BridgeCard key={b.id} bridge={b} />
          ))}
        </div>
      </section>

      {regionalPeers.length > 0 && (
        <section className="section-block" aria-labelledby="nearby-peers-heading">
          <h2 id="nearby-peers-heading">
            Other Bridges in {regionsMap.get(regionIdForPeers ?? '')?.name ?? 'the Same Region'}
          </h2>
          <div className="bridge-grid">
            {regionalPeers.map((b) => (
              <BridgeCard key={b.id} bridge={b} />
            ))}
          </div>
        </section>
      )}

      <FaqAccordion items={faqs} />
    </div>
  );
}
