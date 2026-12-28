import { describe, expect, it } from 'vitest';
import {
  bridgesMap,
  countriesMap,
  dataset,
  erasMap,
  estimateCrossingMinutes,
  estimateSteps,
  formatCoords,
  formatDuration,
  formatMeters,
  formatTotalLength,
  materialsMap,
  regionsMap,
  typesMap,
} from './db';
import { BRIDGE_LISTS, getListBridges } from './lists';

const REQUIRED_FLAGSHIPS = [
  '1915-canakkale-bridge',
  'akashi-kaikyo-bridge',
  'golden-gate-bridge',
  'brooklyn-bridge',
  'tower-bridge',
  'london-bridge',
  'sydney-harbour-bridge',
  'millau-viaduct',
  'duge-bridge',
  'russky-bridge',
  'forth-bridge',
  'quebec-bridge',
  'danyang-kunshan-grand-bridge',
  'hong-kong-zhuhai-macau-bridge',
  'pont-du-gard',
  'rialto-bridge',
  'ponte-vecchio',
  'charles-bridge',
  'stari-most',
  'victoria-falls-bridge',
  'chenab-rail-bridge',
  'iron-bridge',
  'arouca-516',
  'capilano-suspension-bridge',
  'royal-gorge-bridge',
];

describe('Bridge Index normalized dataset', () => {
  it('contains 100 unique bridges with ranks 1..100 across 40+ countries and all 6 regions', () => {
    expect(dataset.counts.bridges).toBe(100);
    expect(dataset.bridges).toHaveLength(100);
    expect(bridgesMap.size).toBe(100);
    expect(dataset.countries.length).toBeGreaterThanOrEqual(40);
    expect(new Set(dataset.bridges.map((b) => b.region_id)).size).toBe(6);
    expect(new Set(dataset.bridges.map((b) => b.type_id)).size).toBe(7);
    expect(new Set(dataset.bridges.map((b) => b.material_id)).size).toBe(5);
    expect(new Set(dataset.bridges.map((b) => b.era_id)).size).toBe(5);

    const ranks = dataset.bridges.map((b) => b.rank);
    expect(ranks[0]).toBe(1);
    expect(ranks[99]).toBe(100);
    expect(new Set(ranks).size).toBe(100);

    for (const id of REQUIRED_FLAGSHIPS) {
      expect(bridgesMap.has(id)).toBe(true);
    }
  });

  it('enforces valid foreign keys, numeric constraints, and coordinates', () => {
    for (const b of dataset.bridges) {
      expect(regionsMap.has(b.region_id)).toBe(true);
      expect(typesMap.has(b.type_id)).toBe(true);
      expect(materialsMap.has(b.material_id)).toBe(true);
      expect(erasMap.has(b.era_id)).toBe(true);
      expect(countriesMap.has(b.country_id)).toBe(true);
      expect(b.main_span_m).toBeGreaterThan(0);
      expect(b.total_length_m).toBeGreaterThanOrEqual(b.main_span_m);
      expect(b.tower_height_m).toBeGreaterThan(0);
      expect(b.clearance_m).toBeGreaterThan(0);
      expect(b.lat).toBeGreaterThanOrEqual(-90);
      expect(b.lat).toBeLessThanOrEqual(90);
      expect(b.lon).toBeGreaterThanOrEqual(-180);
      expect(b.lon).toBeLessThanOrEqual(180);
      expect(['yes', 'limited', 'no']).toContain(b.pedestrian_access);
    }
    for (const c of dataset.countries) {
      expect(dataset.bridges.some((b) => b.country_id === c.id)).toBe(true);
    }
  });

  it('populates all 8 curated Top 10 lists with 10 unique bridges each', () => {
    expect(BRIDGE_LISTS).toHaveLength(8);
    for (const list of BRIDGE_LISTS) {
      const items = getListBridges(list.id);
      expect(items).toHaveLength(10);
      expect(new Set(items.map((b) => b.id)).size).toBe(10);
    }
    expect(getListBridges('longest-main-span')[0].id).toBe('1915-canakkale-bridge');
    expect(getListBridges('longest-overall')[0].id).toBe('danyang-kunshan-grand-bridge');
    expect(getListBridges('highest-deck')[0].id).toBe('duge-bridge');
    expect(getListBridges('tallest-structures')[0].id).toBe('millau-viaduct');
  });

  it('formats dimensions, coordinates, durations, and steps accurately', () => {
    expect(formatMeters(2023)).toBe('2,023 m (6,637 ft)');
    expect(formatTotalLength(164800)).toBe('164.8 km (102.4 mi)');
    expect(formatTotalLength(275)).toBe('275 m (902 ft)');
    expect(formatCoords(37.8199, -122.4783)).toBe('37.820° N, 122.478° W');
    expect(estimateCrossingMinutes(1000, 5)).toBeCloseTo(12, 4);
    expect(estimateSteps(1000)).toBe(1312);
    expect(formatDuration(12)).toBe('12 min');
    expect(formatDuration(0.5)).toBe('30 sec');
    expect(formatDuration(95)).toBe('1 hr 35 min');
  });
});
