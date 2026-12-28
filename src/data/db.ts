import rawData from './bridges.json';
import type {
  Bridge,
  BridgesDataset,
  BridgeType,
  Country,
  CrosslinkSite,
  Era,
  Material,
  PedestrianAccess,
  Region,
} from '../types';

export const dataset = rawData as BridgesDataset;

export const regionsMap = new Map<string, Region>(dataset.regions.map((r) => [r.id, r]));
export const typesMap = new Map<string, BridgeType>(dataset.types.map((t) => [t.id, t]));
export const materialsMap = new Map<string, Material>(dataset.materials.map((m) => [m.id, m]));
export const erasMap = new Map<string, Era>(dataset.eras.map((e) => [e.id, e]));
export const countriesMap = new Map<string, Country>(dataset.countries.map((c) => [c.id, c]));
export const bridgesMap = new Map<string, Bridge>(dataset.bridges.map((b) => [b.id, b]));

export const LANDMARK_SITE_URL = (
  import.meta.env.VITE_LANDMARK_SITE_URL ?? 'https://landmark-index.mac9001.workers.dev'
).replace(/\/$/, '');

export const MOUNTAIN_SITE_URL = (
  import.meta.env.VITE_MOUNTAIN_SITE_URL ?? 'https://mountain-index.mac9001.workers.dev'
).replace(/\/$/, '');

export const WATERFALL_SITE_URL = (
  import.meta.env.VITE_WATERFALL_SITE_URL ?? 'https://www.waterfallindex.fun'
).replace(/\/$/, '');

export function getCrosslinkUrl(site: CrosslinkSite, slug: string): string {
  if (site === 'landmark') return `${LANDMARK_SITE_URL}/landmarks/${slug}/`;
  if (site === 'mountain') return `${MOUNTAIN_SITE_URL}/ranges/${slug}/`;
  return `${WATERFALL_SITE_URL}/falls/${slug}/`;
}

export function getCrosslinkSiteLabel(site: CrosslinkSite): string {
  if (site === 'landmark') return 'Landmark Index';
  if (site === 'mountain') return 'Mountain Index';
  return 'Waterfall Index';
}

export function formatMeters(meters: number | null): string {
  if (meters == null || !Number.isFinite(meters)) return '—';
  const feet = Math.round(meters * 3.28084);
  const mStr = Number.isInteger(meters)
    ? meters.toLocaleString('en-US')
    : meters.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return `${mStr} m (${feet.toLocaleString('en-US')} ft)`;
}

export function formatSpanShort(meters: number): string {
  if (meters >= 10000) {
    const km = meters / 1000;
    return `${km.toFixed(km >= 100 ? 1 : 2)} km`;
  }
  const mStr = Number.isInteger(meters)
    ? meters.toLocaleString('en-US')
    : meters.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return `${mStr} m`;
}

export function formatTotalLength(meters: number | null): string {
  if (meters == null || !Number.isFinite(meters)) return '—';
  if (meters >= 1000) {
    const km = meters / 1000;
    const mi = km * 0.621371;
    const kmStr = km >= 100 ? km.toFixed(1) : km >= 10 ? km.toFixed(2) : km.toFixed(2);
    return `${kmStr} km (${mi.toFixed(mi >= 10 ? 1 : 2)} mi)`;
  }
  return formatMeters(meters);
}

export function formatCoords(lat: number, lon: number): string {
  const ns = lat >= 0 ? 'N' : 'S';
  const ew = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(3)}° ${ns}, ${Math.abs(lon).toFixed(3)}° ${ew}`;
}

export function getPedestrianLabel(access: PedestrianAccess): string {
  if (access === 'yes') return 'Open to pedestrians';
  if (access === 'limited') return 'Guided / seasonal access';
  return 'Vehicle or rail only';
}

export function estimateCrossingMinutes(distanceMeters: number, speedKmh: number): number {
  if (!Number.isFinite(distanceMeters) || !Number.isFinite(speedKmh) || distanceMeters <= 0 || speedKmh <= 0) {
    return 0;
  }
  const km = distanceMeters / 1000;
  return (km / speedKmh) * 60;
}

export function estimateSteps(distanceMeters: number): number {
  if (!Number.isFinite(distanceMeters) || distanceMeters <= 0) return 0;
  return Math.round((distanceMeters / 1000) * 1312);
}

export function formatDuration(totalMinutes: number): string {
  if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) return '0 sec';
  const totalSeconds = Math.round(totalMinutes * 60);
  if (totalSeconds < 60) return `${totalSeconds} sec`;
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return minutes > 0 ? `${hours} hr ${minutes} min` : `${hours} hr`;
  }
  if (minutes >= 10 || seconds === 0) {
    return `${minutes} min`;
  }
  return `${minutes} min ${seconds} sec`;
}

export function getBridgeStandings(bridge: Bridge) {
  const inRegion = dataset.bridges
    .filter((b) => b.region_id === bridge.region_id)
    .sort((a, b) => b.main_span_m - a.main_span_m || a.rank - b.rank);
  const inType = dataset.bridges
    .filter((b) => b.type_id === bridge.type_id)
    .sort((a, b) => b.main_span_m - a.main_span_m || a.rank - b.rank);
  const inCountry = dataset.bridges
    .filter((b) => b.country_id === bridge.country_id)
    .sort((a, b) => b.main_span_m - a.main_span_m || a.rank - b.rank);
  return {
    spanRank: bridge.span_rank,
    lengthRank: bridge.length_rank,
    towerRank: bridge.tower_rank,
    clearanceRank: bridge.clearance_rank,
    ageRank: bridge.age_rank,
    regionRank: inRegion.findIndex((b) => b.id === bridge.id) + 1,
    regionTotal: inRegion.length,
    typeRank: inType.findIndex((b) => b.id === bridge.id) + 1,
    typeTotal: inType.length,
    countryRank: inCountry.findIndex((b) => b.id === bridge.id) + 1,
    countryTotal: inCountry.length,
  };
}

export const SKYLINE_BENCHMARKS = [
  { id: 'burj-khalifa', name: 'Burj Khalifa', lengthM: 828, note: 'World’s tallest building' },
  { id: 'eiffel-tower', name: 'Eiffel Tower', lengthM: 330, note: 'Parisian iron tower height' },
  { id: 'rms-titanic', name: 'RMS Titanic', lengthM: 269, note: 'Length overall' },
  { id: 'nfl-field', name: 'NFL Football Field', lengthM: 109.7, note: 'Including end zones' },
] as const;

export const VERTICAL_BENCHMARKS = [
  { id: 'eiffel-tower', name: 'Eiffel Tower', heightM: 330 },
  { id: 'statue-of-liberty', name: 'Statue of Liberty', heightM: 93 },
] as const;
