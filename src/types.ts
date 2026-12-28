export interface Region {
  id: string;
  name: string;
  sort_order: number;
  description: string;
}

export interface BridgeType {
  id: string;
  name: string;
  sort_order: number;
  description: string;
}

export interface Material {
  id: string;
  name: string;
  sort_order: number;
  description: string;
}

export interface Era {
  id: string;
  name: string;
  sort_order: number;
  description: string;
}

export interface Country {
  id: string;
  name: string;
  iso2: string;
  region_id: string;
}

export type PedestrianAccess = 'yes' | 'limited' | 'no';
export type CrosslinkSite = 'landmark' | 'mountain' | 'waterfall';

export interface BridgeCrosslink {
  target_site: CrosslinkSite;
  target_slug: string;
  target_name: string;
  relation_note: string;
}

export interface Bridge {
  rank: number;
  id: string;
  name: string;
  country_id: string;
  country_name: string;
  country_iso2: string;
  region_id: string;
  city_waterway: string;
  type_id: string;
  material_id: string;
  era_id: string;
  opened_year: number;
  opened_display: string;
  main_span_m: number;
  total_length_m: number;
  tower_height_m: number;
  clearance_m: number;
  pedestrian_access: PedestrianAccess;
  unesco: boolean;
  lat: number;
  lon: number;
  summary: string;
  engineering_note: string;
  history_note: string;
  wikipedia_slug: string;
  span_rank: number;
  length_rank: number;
  tower_rank: number;
  clearance_rank: number;
  age_rank: number;
  crosslinks: BridgeCrosslink[];
}

export interface BridgesDataset {
  generatedAt: string;
  counts: {
    bridges: number;
    regions: number;
    types: number;
    materials: number;
    eras: number;
    countries: number;
    unesco: number;
    crosslinks: number;
  };
  regions: Region[];
  types: BridgeType[];
  materials: Material[];
  eras: Era[];
  countries: Country[];
  bridges: Bridge[];
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface BridgeListDef {
  id: string;
  title: string;
  eyebrow: string;
  shortDesc: string;
  metricLabel: string;
  metricKey: 'main_span_m' | 'total_length_m' | 'tower_height_m' | 'clearance_m' | 'opened_year';
  intro: string[];
  methodology: string;
}
