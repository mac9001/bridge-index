import { useId, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  bridgesMap,
  dataset,
  formatMeters,
  formatSpanShort,
  formatTotalLength,
  getPedestrianLabel,
  materialsMap,
  SKYLINE_BENCHMARKS,
  typesMap,
} from '../data/db';

interface Props {
  initialA?: string;
  initialB?: string;
  title?: string;
}

export function BridgeComparer({
  initialA = '1915-canakkale-bridge',
  initialB = 'golden-gate-bridge',
  title = 'Side-by-Side Bridge Comparer',
}: Props) {
  const [idA, setIdA] = useState(initialA);
  const [idB, setIdB] = useState(initialB);
  const captionId = useId();
  const selectAId = useId();
  const selectBId = useId();

  const a = bridgesMap.get(idA) ?? dataset.bridges[0];
  const b = bridgesMap.get(idB) ?? dataset.bridges[2];

  const maxMainSpan = Math.max(a.main_span_m, b.main_span_m, 828);
  const niceMaxSpan = Math.ceil(maxMainSpan / 250) * 250;

  const spanRows = [
    { label: a.name, value: a.main_span_m, color: 'var(--accent-bright)' },
    { label: b.name, value: b.main_span_m, color: 'var(--steel)' },
    ...SKYLINE_BENCHMARKS.map((bm) => ({
      label: bm.name,
      value: bm.lengthM,
      color: 'rgba(148, 163, 184, 0.5)',
    })),
  ];

  const W = 780;
  const left = 195;
  const barMax = W - left - 24;
  const rowH = 38;
  const H = 36 + spanRows.length * rowH;

  const tableLabels = {
    '--label-1': '"Metric"',
    '--label-2': `"${a.name.replace(/"/g, "'")}"`,
    '--label-3': `"${b.name.replace(/"/g, "'")}"`,
  } as CSSProperties;

  return (
    <section className="comparer-card" aria-label={title}>
      <div className="comparer-head">
        <div>
          <h2>{title}</h2>
          <p className="muted">
            Select any two bridges from the 100-structure atlas to compare main span, total length, tower height, clearance, and skyline benchmarks side by side.
          </p>
        </div>
      </div>

      <div className="dual-select-grid">
        <label htmlFor={selectAId} className="select-field">
          <span className="eyebrow">Bridge A (Amber)</span>
          <select id={selectAId} className="select-input" value={a.id} onChange={(e) => setIdA(e.target.value)}>
            {dataset.bridges.map((br) => (
              <option key={br.id} value={br.id}>
                #{br.rank} {br.name} ({formatSpanShort(br.main_span_m)})
              </option>
            ))}
          </select>
        </label>

        <label htmlFor={selectBId} className="select-field">
          <span className="eyebrow steel-text">Bridge B (Steel Blue)</span>
          <select id={selectBId} className="select-input" value={b.id} onChange={(e) => setIdB(e.target.value)}>
            {dataset.bridges.map((br) => (
              <option key={br.id} value={br.id}>
                #{br.rank} {br.name} ({formatSpanShort(br.main_span_m)})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="comparer-svg-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} className="comparer-svg" role="img" aria-label={`Main span comparison between ${a.name} and ${b.name} alongside global skyline benchmarks`}>
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const x = left + barMax * t;
            const val = Math.round(niceMaxSpan * t);
            return (
              <g key={t}>
                <line x1={x} y1={8} x2={x} y2={H - 22} stroke="var(--border-subtle)" strokeDasharray={t === 0 ? undefined : '4 4'} />
                <text x={x} y={H - 6} textAnchor="middle" className="cmp-axis">{val.toLocaleString('en-US')} m</text>
              </g>
            );
          })}

          {spanRows.map((row, idx) => {
            const y = 14 + idx * rowH;
            const w = Math.max(4, (row.value / niceMaxSpan) * barMax);
            const label = row.label.length > 27 ? `${row.label.slice(0, 26)}…` : row.label;
            const valStr = `${Number.isInteger(row.value) ? row.value.toLocaleString('en-US') : row.value.toFixed(1)} m`;
            const inside = w > 76;
            return (
              <g key={`${row.label}-${idx}`}>
                <text x={left - 10} y={y + 17} textAnchor="end" className={idx < 2 ? 'cmp-val' : 'cmp-label'}>
                  {label}
                </text>
                <rect x={left} y={y + 4} width={w} height={20} rx={5} fill={row.color} fillOpacity={idx < 2 ? 0.9 : 0.72} />
                <text x={inside ? left + w - 8 : left + w + 8} y={y + 18} textAnchor={inside ? 'end' : 'start'} className={inside ? 'cmp-val-dark' : 'cmp-val'}>
                  {valStr}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div tabIndex={0} role="region" aria-labelledby={captionId} className="table-wrapper">
        <table className="data-table responsive-table" style={tableLabels}>
          <caption id={captionId}>Side-by-side specifications for {a.name} and {b.name}</caption>
          <thead>
            <tr>
              <th>Metric</th>
              <th><Link to={`/bridges/${a.id}/`}>{a.name}</Link></th>
              <th><Link to={`/bridges/${b.id}/`}>{b.name}</Link></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Main Span</th>
              <td className="mono">{formatMeters(a.main_span_m)} (#{a.span_rank})</td>
              <td className="mono">{formatMeters(b.main_span_m)} (#{b.span_rank})</td>
            </tr>
            <tr>
              <th scope="row">Total Length</th>
              <td className="mono">{formatTotalLength(a.total_length_m)} (#{a.length_rank})</td>
              <td className="mono">{formatTotalLength(b.total_length_m)} (#{b.length_rank})</td>
            </tr>
            <tr>
              <th scope="row">Tower / Max Height</th>
              <td className="mono">{formatMeters(a.tower_height_m)} (#{a.tower_rank})</td>
              <td className="mono">{formatMeters(b.tower_height_m)} (#{b.tower_rank})</td>
            </tr>
            <tr>
              <th scope="row">Clearance</th>
              <td className="mono">{formatMeters(a.clearance_m)} (#{a.clearance_rank})</td>
              <td className="mono">{formatMeters(b.clearance_m)} (#{b.clearance_rank})</td>
            </tr>
            <tr>
              <th scope="row">Structural Type</th>
              <td>{typesMap.get(a.type_id)?.name ?? a.type_id}</td>
              <td>{typesMap.get(b.type_id)?.name ?? b.type_id}</td>
            </tr>
            <tr>
              <th scope="row">Primary Material</th>
              <td>{materialsMap.get(a.material_id)?.name ?? a.material_id}</td>
              <td>{materialsMap.get(b.material_id)?.name ?? b.material_id}</td>
            </tr>
            <tr>
              <th scope="row">Opened</th>
              <td className="mono">{a.opened_display}</td>
              <td className="mono">{b.opened_display}</td>
            </tr>
            <tr>
              <th scope="row">Country</th>
              <td><Link to={`/countries/${a.country_id}/`}>{a.country_name}</Link></td>
              <td><Link to={`/countries/${b.country_id}/`}>{b.country_name}</Link></td>
            </tr>
            <tr>
              <th scope="row">Pedestrian Access</th>
              <td>{getPedestrianLabel(a.pedestrian_access)}</td>
              <td>{getPedestrianLabel(b.pedestrian_access)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
