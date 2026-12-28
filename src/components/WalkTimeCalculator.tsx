import { useId, useState, type CSSProperties } from 'react';
import {
  estimateCrossingMinutes,
  estimateSteps,
  formatDuration,
  formatMeters,
  formatTotalLength,
  getPedestrianLabel,
} from '../data/db';
import type { Bridge } from '../types';

const PRESETS = [
  { label: 'Stroll', speed: 4.0, note: 'Relaxed sightseeing' },
  { label: 'Brisk Walk', speed: 5.5, note: 'Steady crossing pace' },
  { label: 'Jog', speed: 9.5, note: 'Average harbor run' },
  { label: 'Bike', speed: 20.0, note: 'Commuter cycling' },
  { label: 'Drive', speed: 80.0, note: 'Highway speed' },
] as const;

const MIN_SPEED = 2.5;
const MAX_SPEED = 25;

interface Props {
  bridge: Bridge;
}

export function WalkTimeCalculator({ bridge }: Props) {
  const [scope, setScope] = useState<'main' | 'total'>('total');
  const [speedKmh, setSpeedKmh] = useState<number>(5.5);
  const sliderId = useId();
  const progressId = useId();

  const distanceM = scope === 'main' ? bridge.main_span_m : bridge.total_length_m;
  const customMinutes = estimateCrossingMinutes(distanceM, speedKmh);
  const totalSteps = estimateSteps(distanceM);
  const pct = ((speedKmh - MIN_SPEED) / (MAX_SPEED - MIN_SPEED)) * 100;
  const spanRatio = Math.min(100, Math.round((bridge.main_span_m / bridge.total_length_m) * 100));

  const sliderStyle = { '--progress': `${pct.toFixed(1)}%` } as CSSProperties;

  return (
    <section className="comparer-card" aria-labelledby="walk-heading">
      <div className="comparer-head">
        <div>
          <div className="walk-head-row">
            <h2 id="walk-heading">Walk-Time &amp; Crossing Calculator</h2>
            <span className={`pill-tag access-badge access-${bridge.pedestrian_access}`}>
              {getPedestrianLabel(bridge.pedestrian_access)}
            </span>
          </div>
          <p className="muted">
            {bridge.pedestrian_access === 'yes'
              ? `Estimate your crossing time across ${bridge.name}’s open walkway.`
              : bridge.pedestrian_access === 'limited'
                ? `${bridge.name} restricts foot access to guided tours or annual events; estimates below illustrate true crossing scale.`
                : `${bridge.name} carries vehicle or rail traffic only; estimates below put its physical scale into walking terms.`}
          </p>
        </div>

        <div className="mode-switcher" role="group" aria-label="Distance scope">
          <button
            type="button"
            className={`tab-btn${scope === 'main' ? ' active' : ''}`}
            onClick={() => setScope('main')}
          >
            Main Span
          </button>
          <button
            type="button"
            className={`tab-btn${scope === 'total' ? ' active' : ''}`}
            onClick={() => setScope('total')}
          >
            Total Length
          </button>
        </div>
      </div>

      <div className="walk-summary-bar">
        <div>
          <span className="eyebrow">{scope === 'main' ? 'Main Span Distance' : 'Full Crossing Distance'}</span>
          <strong className="walk-big-val">
            {scope === 'main' ? formatMeters(distanceM) : formatTotalLength(distanceM)}
          </strong>
        </div>
        <div>
          <span className="eyebrow">At {speedKmh.toFixed(1)} km/h</span>
          <strong className="walk-big-val accent-text">{formatDuration(customMinutes)}</strong>
        </div>
        <div>
          <span className="eyebrow">Estimated Steps</span>
          <strong className="walk-big-val">{totalSteps.toLocaleString('en-US')}</strong>
          <small className="muted"> (~1,312 steps/km)</small>
        </div>
      </div>

      <div className="walk-controls">
        <label htmlFor={sliderId} className="walk-slider-label">
          <span>Custom Speed</span>
          <span className="mono">{speedKmh.toFixed(1)} km/h ({(speedKmh * 0.621371).toFixed(1)} mph)</span>
        </label>
        <input
          id={sliderId}
          type="range"
          min={MIN_SPEED}
          max={MAX_SPEED}
          step={0.5}
          value={speedKmh}
          style={sliderStyle}
          onInput={(e) => {
            const val = Number((e.target as HTMLInputElement).value);
            e.currentTarget.style.setProperty('--progress', `${(((val - MIN_SPEED) / (MAX_SPEED - MIN_SPEED)) * 100).toFixed(1)}%`);
            setSpeedKmh(val);
          }}
          onChange={(e) => setSpeedKmh(Number(e.target.value))}
          className="range-slider"
        />
        <div className="range-ticks muted mono" aria-hidden="true">
          <span>2.5 km/h</span>
          <span>10 km/h</span>
          <span>18 km/h</span>
          <span>25 km/h</span>
        </div>

        <div className="span-share-meter">
          <label htmlFor={progressId} className="walk-slider-label">
            <span>Main span share of total bridge length</span>
            <span className="mono">{spanRatio}%</span>
          </label>
          <progress id={progressId} max={100} value={spanRatio}>
            {spanRatio}%
          </progress>
        </div>
      </div>

      <div className="preset-grid">
        {PRESETS.map((preset) => {
          const mins = estimateCrossingMinutes(distanceM, preset.speed);
          const isDrive = preset.speed >= 60;
          return (
            <button
              key={preset.label}
              type="button"
              className={`preset-card${!isDrive && Math.abs(speedKmh - preset.speed) < 0.01 ? ' active' : ''}`}
              onClick={() => {
                if (!isDrive) setSpeedKmh(preset.speed);
              }}
              aria-label={`${preset.label} at ${preset.speed} km/h: ${formatDuration(mins)}`}
            >
              <span className="preset-label">{preset.label}</span>
              <strong className="mono preset-time">{formatDuration(mins)}</strong>
              <span className="muted preset-note">
                {preset.speed} km/h &middot; {preset.note}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
