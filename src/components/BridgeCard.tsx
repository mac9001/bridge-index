import { Link } from 'react-router-dom';
import { formatSpanShort, typesMap } from '../data/db';
import type { Bridge } from '../types';

export function BridgeCard({ bridge }: { bridge: Bridge }) {
  const type = typesMap.get(bridge.type_id);

  return (
    <article className="bridge-card-wrap">
      <Link to={`/bridges/${bridge.id}/`} className="bridge-card">
        <div className="card-top">
          <span className="rank-badge">#{bridge.rank}</span>
          <div className="card-top-pills">
            {bridge.unesco && <span className="pill-tag unesco-pill">UNESCO</span>}
            <span className="pill-tag">{type?.name ?? bridge.type_id}</span>
          </div>
        </div>
        <div className="card-body">
          <h3 className="card-title">{bridge.name}</h3>
          <p className="card-location">
            {bridge.country_name} &middot; {bridge.city_waterway}
          </p>
          <p className="card-subtitle">{bridge.summary}</p>
        </div>
        <dl className="card-metrics">
          <div>
            <dt>Main Span</dt>
            <dd>{formatSpanShort(bridge.main_span_m)}</dd>
          </div>
          <div>
            <dt>Length</dt>
            <dd>{formatSpanShort(bridge.total_length_m)}</dd>
          </div>
          <div>
            <dt>Opened</dt>
            <dd>{bridge.opened_display}</dd>
          </div>
        </dl>
      </Link>
    </article>
  );
}
