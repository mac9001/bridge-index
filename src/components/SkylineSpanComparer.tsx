import { formatMeters, SKYLINE_BENCHMARKS, VERTICAL_BENCHMARKS } from '../data/db';
import type { Bridge } from '../types';

interface Props {
  bridge: Bridge;
}

export function SkylineSpanComparer({ bridge }: Props) {
  const maxSpan = Math.max(bridge.main_span_m, 828);
  const niceMaxSpan =
    maxSpan <= 900 ? 900 : Math.ceil(maxSpan / 250) * 250;

  const hW = 780;
  const hLeft = 175;
  const hRight = 24;
  const hBarMax = hW - hLeft - hRight;
  const spanRows = [
    { label: `${bridge.name} (Main Span)`, value: bridge.main_span_m, highlight: true, note: 'Main unsupported span' },
    ...SKYLINE_BENCHMARKS.map((bm) => ({ label: bm.name, value: bm.lengthM, highlight: false, note: bm.note })),
  ];
  const hRowH = 40;
  const hH = 42 + spanRows.length * hRowH;

  const maxVert = Math.max(bridge.tower_height_m, bridge.clearance_m, 330);
  const niceMaxVert = Math.ceil(maxVert / 100) * 100;
  const vW = 780;
  const vH = 260;
  const vTop = 30;
  const vBottom = 46;
  const vPlotH = vH - vTop - vBottom;
  const vertItems = [
    { label: 'Tower / Apex', value: bridge.tower_height_m, color: 'var(--accent-bright)' },
    { label: 'Deck Clearance', value: bridge.clearance_m, color: 'var(--steel)' },
    ...VERTICAL_BENCHMARKS.map((bm) => ({
      label: bm.name,
      value: bm.heightM,
      color: 'rgba(148, 163, 184, 0.55)',
    })),
  ];

  return (
    <section className="comparer-card" aria-labelledby="skyline-heading">
      <div className="comparer-head">
        <div>
          <h2 id="skyline-heading">True-Scale Skyline &amp; Span Comparer</h2>
          <p className="muted">
            Horizontal comparison of {bridge.name}’s unsupported main span ({formatMeters(bridge.main_span_m)})
            against global engineering icons laid flat, followed by vertical tower height and deck clearance.
          </p>
        </div>
      </div>

      <figure className="skyline-figure">
        <figcaption className="eyebrow">Horizontal Main Span Scale (0 – {niceMaxSpan.toLocaleString('en-US')} m)</figcaption>
        <svg
          viewBox={`0 0 ${hW} ${hH}`}
          className="comparer-svg"
          role="img"
          aria-label={`Horizontal bar chart comparing ${bridge.name} main span of ${bridge.main_span_m} meters against Burj Khalifa, Eiffel Tower, RMS Titanic, and an NFL football field`}
        >
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const x = hLeft + hBarMax * t;
            const tickVal = Math.round(niceMaxSpan * t);
            return (
              <g key={t}>
                <line
                  x1={x}
                  y1={8}
                  x2={x}
                  y2={hH - 24}
                  stroke="var(--border-subtle)"
                  strokeDasharray={t === 0 ? undefined : '4 4'}
                />
                <text x={x} y={hH - 7} textAnchor="middle" className="cmp-axis">
                  {tickVal.toLocaleString('en-US')} m
                </text>
              </g>
            );
          })}

          {spanRows.map((row, idx) => {
            const y = 18 + idx * hRowH;
            const w = Math.max(4, (row.value / niceMaxSpan) * hBarMax);
            const shortLabel = row.label.length > 26 ? `${row.label.slice(0, 25)}…` : row.label;
            const valLabel = `${Number.isInteger(row.value) ? row.value.toLocaleString('en-US') : row.value.toFixed(1)} m`;
            const inside = w > 76;
            return (
              <g key={row.label}>
                <text x={hLeft - 10} y={y + 17} textAnchor="end" className={row.highlight ? 'cmp-val' : 'cmp-label'}>
                  {shortLabel}
                </text>
                <rect
                  x={hLeft}
                  y={y + 4}
                  width={w}
                  height={20}
                  rx={5}
                  fill={row.highlight ? 'var(--accent-bright)' : 'var(--steel)'}
                  fillOpacity={row.highlight ? 0.92 : 0.48}
                  stroke={row.highlight ? '#fed7aa' : 'var(--steel)'}
                  strokeWidth={row.highlight ? 1.2 : 0.6}
                >
                  <title>{`${row.label}: ${valLabel} (${row.note})`}</title>
                </rect>
                <text
                  x={inside ? hLeft + w - 8 : hLeft + w + 8}
                  y={y + 18}
                  textAnchor={inside ? 'end' : 'start'}
                  className={inside ? 'cmp-val-dark' : 'cmp-val'}
                >
                  {valLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </figure>

      <figure className="skyline-figure">
        <figcaption className="eyebrow">Vertical Tower Height &amp; Deck Clearance (0 – {niceMaxVert.toLocaleString('en-US')} m)</figcaption>
        <svg
          viewBox={`0 0 ${vW} ${vH}`}
          className="comparer-svg"
          role="img"
          aria-label={`Vertical comparison of ${bridge.name} tower height (${bridge.tower_height_m} m) and clearance (${bridge.clearance_m} m) against Eiffel Tower and Statue of Liberty`}
        >
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = vTop + vPlotH * (1 - t);
            const val = Math.round(niceMaxVert * t);
            return (
              <g key={t}>
                <line
                  x1={56}
                  y1={y}
                  x2={vW - 20}
                  y2={y}
                  stroke="var(--border-subtle)"
                  strokeDasharray={t === 0 ? undefined : '4 4'}
                />
                <text x={48} y={y + 4} textAnchor="end" className="cmp-axis">
                  {val} m
                </text>
              </g>
            );
          })}

          {vertItems.map((item, idx) => {
            const slotW = (vW - 90) / vertItems.length;
            const cx = 68 + slotW * idx + slotW / 2;
            const barW = Math.min(76, slotW * 0.52);
            const barH = Math.max(4, (item.value / niceMaxVert) * vPlotH);
            const baseY = vTop + vPlotH;
            return (
              <g key={item.label}>
                <rect
                  x={cx - barW / 2}
                  y={baseY - barH}
                  width={barW}
                  height={barH}
                  rx={6}
                  fill={item.color}
                  fillOpacity={idx < 2 ? 0.88 : 0.65}
                >
                  <title>{`${item.label}: ${item.value} m`}</title>
                </rect>
                <text x={cx} y={baseY - barH - 8} textAnchor="middle" className="cmp-val">
                  {Number.isInteger(item.value) ? item.value : item.value.toFixed(1)} m
                </text>
                <text x={cx} y={baseY + 20} textAnchor="middle" className="cmp-label">
                  {item.label}
                </text>
              </g>
            );
          })}
        </svg>
      </figure>
    </section>
  );
}
