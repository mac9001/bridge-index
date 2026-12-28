import { Link, useParams } from 'react-router-dom';
import { BridgeCard } from '../components/BridgeCard';
import { BridgeMap } from '../components/BridgeMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { SkylineSpanComparer } from '../components/SkylineSpanComparer';
import { WalkTimeCalculator } from '../components/WalkTimeCalculator';
import {
  bridgesMap,
  dataset,
  erasMap,
  formatCoords,
  formatMeters,
  formatTotalLength,
  getBridgeStandings,
  getCrosslinkSiteLabel,
  getCrosslinkUrl,
  getPedestrianLabel,
  materialsMap,
  regionsMap,
  typesMap,
} from '../data/db';
import { buildBridgeEditorial, buildBridgeFaqs } from '../data/prose';

export function BridgeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const bridge = id ? bridgesMap.get(id) : undefined;

  if (!bridge) {
    return (
      <div className="container not-found">
        <h1>Bridge Not Found</h1>
        <p className="muted">No bridge matches identifier &ldquo;{id}&rdquo;.</p>
        <Link to="/bridges/" className="btn-primary">Browse All Bridges</Link>
      </div>
    );
  }

  const region = regionsMap.get(bridge.region_id);
  const type = typesMap.get(bridge.type_id);
  const material = materialsMap.get(bridge.material_id);
  const era = erasMap.get(bridge.era_id);
  const standings = getBridgeStandings(bridge);
  const editorial = buildBridgeEditorial(bridge);
  const faqs = buildBridgeFaqs(bridge);

  const sameCountry = dataset.bridges.filter(
    (b) => b.country_id === bridge.country_id && b.id !== bridge.id
  );
  const peers = (sameCountry.length >= 3
    ? sameCountry
    : dataset.bridges.filter((b) => b.region_id === bridge.region_id && b.id !== bridge.id)
  ).slice(0, 6);

  return (
    <div className="container page-flow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Bridge Index</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/regions/${bridge.region_id}/`}>{region?.name ?? bridge.region_id}</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/countries/${bridge.country_id}/`}>{bridge.country_name}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{bridge.name}</span>
      </nav>

      <section className="detail-hero">
        <div className="detail-badge-panel">
          <span className="detail-rank">#{bridge.rank}</span>
          <svg viewBox="0 0 120 72" width="120" height="72" aria-hidden="true">
            <rect width="120" height="72" rx="10" fill="#131a23" />
            <path d="M10 48H110" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
            <path d="M34 48V18M86 48V18" stroke="#fb923c" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M10 42Q22 33 34 20Q60 44 86 20Q98 33 110 42" stroke="#fb923c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <path d="M46 32V48M60 35.5V48M74 32V48" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.8" />
          </svg>
          <span className="pill-tag">{type?.name ?? bridge.type_id}</span>
          {bridge.unesco && <span className="pill-tag unesco-pill">UNESCO Heritage</span>}
        </div>

        <div className="detail-main">
          <div className="detail-pills">
            <Link to={`/regions/${bridge.region_id}/`} className="pill-tag link-pill">
              {region?.name ?? bridge.region_id}
            </Link>
            <Link to={`/countries/${bridge.country_id}/`} className="pill-tag link-pill">
              {bridge.country_name}
            </Link>
            <Link to={`/materials/${bridge.material_id}/`} className="pill-tag link-pill">
              {material?.name ?? bridge.material_id}
            </Link>
            <Link to={`/eras/${bridge.era_id}/`} className="pill-tag link-pill">
              {era?.name ?? bridge.era_id}
            </Link>
          </div>
          <h1>{bridge.name}</h1>
          <p className="detail-lead">{bridge.summary}</p>
          <dl className="spec-grid">
            <div>
              <dt>Main Span</dt>
              <dd className="mono">{formatMeters(bridge.main_span_m)}</dd>
            </div>
            <div>
              <dt>Total Length</dt>
              <dd className="mono">{formatTotalLength(bridge.total_length_m)}</dd>
            </div>
            <div>
              <dt>Tower / Max Height</dt>
              <dd className="mono">{formatMeters(bridge.tower_height_m)}</dd>
            </div>
            <div>
              <dt>Deck Clearance</dt>
              <dd className="mono">{formatMeters(bridge.clearance_m)}</dd>
            </div>
            <div>
              <dt>Opened</dt>
              <dd>{bridge.opened_display}</dd>
            </div>
            <div>
              <dt>Pedestrian Access</dt>
              <dd>{getPedestrianLabel(bridge.pedestrian_access)}</dd>
            </div>
            <div>
              <dt>Location / Waterway</dt>
              <dd>{bridge.city_waterway}</dd>
            </div>
            <div>
              <dt>Coordinates &amp; Ref</dt>
              <dd>
                <span className="mono">{formatCoords(bridge.lat, bridge.lon)}</span> &middot;{' '}
                <a
                  href={`https://en.wikipedia.org/wiki/${encodeURIComponent(bridge.wikipedia_slug)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Wikipedia &nearr;
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="standings-grid" aria-label="Global rankings">
        <Link to="/lists/longest-main-span/" className="standing-tile">
          <span>Main Span Rank</span>
          <strong>#{standings.spanRank}</strong>
          <small>of {dataset.bridges.length} bridges</small>
        </Link>
        <Link to="/lists/longest-overall/" className="standing-tile">
          <span>Total Length Rank</span>
          <strong>#{standings.lengthRank}</strong>
          <small>of {dataset.bridges.length} bridges</small>
        </Link>
        <Link to="/lists/tallest-structures/" className="standing-tile">
          <span>Tower Height Rank</span>
          <strong>#{standings.towerRank}</strong>
          <small>of {dataset.bridges.length} bridges</small>
        </Link>
        <Link to="/lists/highest-deck/" className="standing-tile">
          <span>Clearance Rank</span>
          <strong>#{standings.clearanceRank}</strong>
          <small>of {dataset.bridges.length} bridges</small>
        </Link>
        <Link to={`/types/${bridge.type_id}/`} className="standing-tile">
          <span>{type?.name} Rank</span>
          <strong>#{standings.typeRank}</strong>
          <small>of {standings.typeTotal} bridges</small>
        </Link>
      </section>

      <section className="editorial-card" aria-labelledby="overview-heading">
        <h2 id="overview-heading">Engineering Profile &amp; Overview</h2>
        <p>{editorial.overview}</p>
        <p>{editorial.scaleContext}</p>
      </section>

      <SkylineSpanComparer bridge={bridge} />

      <WalkTimeCalculator bridge={bridge} />

      <section className="section-block" aria-labelledby="map-heading">
        <h2 id="map-heading">Geographic Map &amp; Regional Context</h2>
        <p className="muted">
          Natural Earth projection centered on {bridge.name} in {bridge.city_waterway}, {bridge.country_name}, with peer crossings across the map.
        </p>
        <BridgeMap bridges={dataset.bridges} focusBridge={bridge} defaultZoom showLocalityStrip height={400} />
      </section>

      <section className="editorial-card" aria-labelledby="structural-heading">
        <h2 id="structural-heading">Structural Design &amp; Materials</h2>
        <p>{editorial.structuralAnalysis}</p>
      </section>

      <section className="editorial-card" aria-labelledby="history-heading">
        <h2 id="history-heading">Construction History &amp; Crossing Context</h2>
        <p>{editorial.regionalHistory}</p>
        <p>{editorial.visitorContext}</p>
      </section>

      {bridge.crosslinks.length > 0 && (
        <section className="section-block" aria-labelledby="cross-heading">
          <h2 id="cross-heading">Cross-Index Connections</h2>
          <div className="cross-grid">
            {bridge.crosslinks.map((cl) => (
              <a
                key={`${cl.target_site}-${cl.target_slug}`}
                href={getCrosslinkUrl(cl.target_site, cl.target_slug)}
                target="_blank"
                rel="noreferrer"
                className="cross-card"
              >
                <span className="eyebrow">{getCrosslinkSiteLabel(cl.target_site)}</span>
                <h3>{cl.target_name} &nearr;</h3>
                <p className="muted">{cl.relation_note}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {peers.length > 0 && (
        <section className="section-block" aria-labelledby="peers-heading">
          <h2 id="peers-heading">
            {sameCountry.length >= 3
              ? `More Bridges in ${bridge.country_name}`
              : `More Bridges in ${region?.name ?? bridge.region_id}`}
          </h2>
          <div className="bridge-grid">
            {peers.map((b) => (
              <BridgeCard key={b.id} bridge={b} />
            ))}
          </div>
        </section>
      )}

      <FaqAccordion items={faqs} />
    </div>
  );
}
