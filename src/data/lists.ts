import type { Bridge, BridgeListDef } from '../types';
import { dataset } from './db';

export const BRIDGE_LISTS: BridgeListDef[] = [
  {
    id: 'longest-main-span',
    title: 'Top 10 Longest Main Spans',
    eyebrow: 'World Span Records',
    shortDesc: 'The ten widest single unsupported spans between main towers in Bridge Index.',
    metricLabel: 'Main Span',
    metricKey: 'main_span_m',
    intro: [
      'A bridge’s main span—the clear unsupported leap between its two primary piers or towers—is civil engineering’s purest test of tensile strength, wind stability, and foundation ambition. Every extra hundred meters forces cables to carry exponentially more self-weight while fighting vortex shedding across exposed straits.',
      'All ten leaders in this ranking are pure suspension bridges built since 1998, when Japan’s Akashi Kaikyō Bridge set a benchmark that stood for nearly a quarter-century before Turkey’s 1915 Çanakkale Bridge pushed the global ceiling past two full kilometers.',
    ],
    methodology: 'Sorted strictly descending by main_span_m (center-to-center main unsupported span between towers), breaking ties by featured rank.',
  },
  {
    id: 'longest-overall',
    title: 'Top 10 Longest Bridges Overall',
    eyebrow: 'End-to-End Length',
    shortDesc: 'High-speed rail viaducts, bay trestles, and sea-crossing links ranked by total length.',
    metricLabel: 'Total Length',
    metricKey: 'total_length_m',
    intro: [
      'While main-span records belong to catenary suspension towers over deep navigation channels, end-to-end total length is conquered by repeatable viaduct manufacturing. Precast prestressed concrete box girders allow crews to stamp out tens of kilometers across rice deltas, shallow lagoons, and icy coastal straits.',
      'These ten crossings reshape regional geography—turning multi-hour ferries into reliable motorway or high-speed rail corridors—led by China’s 164.8 km Danyang–Kunshan Grand Bridge and Louisiana’s twin Lake Pontchartrain Causeway trestles.',
    ],
    methodology: 'Sorted strictly descending by total_length_m, including integrated approach viaducts and linked bridge-tunnel crossings where traditionally reported.',
  },
  {
    id: 'tallest-structures',
    title: 'Top 10 Tallest Bridge Structures',
    eyebrow: 'Structural Height',
    shortDesc: 'Skyscraper-scale pylons, canyon arches, and tower masts ranked from base to apex.',
    metricLabel: 'Tower / Max Height',
    metricKey: 'tower_height_m',
    intro: [
      'Tall bridge structures blur the line between horizontal infrastructure and vertical skyscrapers. Whether climbing out of sheer limestone gorges like France’s 343 m Millau Viaduct or anchoring ultra-long stay cables across typhoon-prone shipping lanes, height delivers both geometry and stiffness.',
      'A tall pylon cuts diagonal cable tension, while tall gorge arches translate deck gravity straight down to stable rock ledges hundreds of meters below the road or railway line.',
    ],
    methodology: 'Sorted strictly descending by tower_height_m (full structural elevation from lowest visible base or pier footing to tower crown or apex).',
  },
  {
    id: 'highest-deck',
    title: 'Top 10 Highest Bridge Decks',
    eyebrow: 'Clearance Above Canyon',
    shortDesc: 'The highest road, rail, and footbridge decks measured vertically above valley floors.',
    metricLabel: 'Clearance / Drop',
    metricKey: 'clearance_m',
    intro: [
      'Deck height measures the terrifying drop between the roadway or walkway and the river, gorge, or shipping lane directly beneath it—independent of whether the bridge has tall towers rising above the traffic lane. Karst mountains, granite canyons, and Himalayan valleys dominate this category.',
      'Led by China’s 565 m Duge Bridge and Mexico’s 403 m Baluarte Bridge, these dizzying crossings replace treacherous hours-long switchback descents with straight, level transit across mountain barriers.',
    ],
    methodology: 'Sorted strictly descending by clearance_m (maximum vertical clearance beneath the deck above terrain or mean water level).',
  },
  {
    id: 'oldest-bridges',
    title: 'Top 10 Oldest Standing Bridges',
    eyebrow: 'Enduring Masonry & Timber',
    shortDesc: 'Roman aqueducts, Sui-dynasty segmental arches, and medieval icons still spanning today.',
    metricLabel: 'Opened',
    metricKey: 'opened_year',
    intro: [
      'Centuries before structural steel or reinforced concrete existed, stone masons and master carpenters built bridges that outlasted empires. Pure compression geometry—dressing limestone, granite, or ashlar voussoirs so gravity locks every block tightly against its neighbor—explains why Roman and medieval spans still carry visitors today.',
      'This list spans nearly 1,600 years of pre-industrial genius, from the dry-laid Pont du Gard (c. 60 CE) and China’s remarkably flat Anji Bridge (605 CE) to Venice’s Rialto and Isfahan’s double-deck Khaju weir bridge.',
    ],
    methodology: 'Sorted ascending by opened_year (earliest known original completion year of the standing historic bridge design, noting later rebuilds where documented).',
  },
  {
    id: 'iconic-suspension',
    title: 'Top 10 Iconic Suspension Bridges',
    eyebrow: 'Catenary Icons',
    shortDesc: 'Historic and record-setting catenary suspension crossings celebrated worldwide.',
    metricLabel: 'Main Span',
    metricKey: 'main_span_m',
    intro: [
      'Suspension bridges occupy a unique place in the human imagination: slender steel ribbons suspended against harbor fog, strait currents, and dramatic skylines. Their curved catenary cables pull pure tension directly into shoreline anchorages while supporting graceful, thin stiffening decks.',
      'This curated Top 10 blends all-time record breakers with defining heritage milestones—spanning 19th-century cable spinning in Brooklyn to Art Deco silhouettes in San Francisco and two-kilometer engineering feats across Turkey’s Dardanelles.',
    ],
    methodology: 'Filtered to type_id = "suspension" and ordered by main_span_m descending with featured heritage significance.',
  },
  {
    id: 'record-cable-stayed',
    title: 'Top 10 Record Cable-Stayed Bridges',
    eyebrow: 'Diagonal-Stay Pioneers',
    shortDesc: 'The longest modern cable-stayed bridges balancing decks directly from towering pylons.',
    metricLabel: 'Main Span',
    metricKey: 'main_span_m',
    intro: [
      'Between 200 m and roughly 1,100 m, cable-stayed bridges have largely overtaken both trusses and short suspension designs because diagonal stay cables require less steel, eliminate massive shoreline gravity anchorages, and erect cleanly as balanced cantilevers.',
      'From Russia’s 1,104 m Russky Bridge and Istanbul’s hybrid Yavuz Sultan Selim crossing to France’s graceful Pont de Normandie and Greece’s seismically isolated Rion–Antirion pylons, these spans define modern highway aesthetics.',
    ],
    methodology: 'Filtered to type_id = "cable-stayed" and sorted descending by main_span_m.',
  },
  {
    id: 'unesco-and-historic',
    title: 'Top 10 UNESCO & Historic Bridges',
    eyebrow: 'World Heritage Crossings',
    shortDesc: 'UNESCO-inscribed aqueducts, railway arches, cantilever icons, and transporter bridges.',
    metricLabel: 'Opened',
    metricKey: 'opened_year',
    intro: [
      'Only a select group of bridges worldwide are inscribed directly on—or form a defining centerpiece within—UNESCO World Heritage sites. Together they trace humanity’s leap from Roman unmortared hydraulics to ironworking, railway alpine geometry, and industrial steel.',
      'Spanning from Segovia’s granite aqueduct and Mostar’s rebuilt Ottoman arch to Shropshire’s Iron Bridge, Porto’s Dom Luís I, Scotland’s Forth Bridge, and Spain’s gondola transporter at Vizcaya, this collection honors timeless engineering heritage.',
    ],
    methodology: 'Filtered to bridges with unesco = true, ordered chronologically by opened_year ascending (highlighting the earliest ten heritage milestones).',
  },
];

export const listsMap = new Map<string, BridgeListDef>(BRIDGE_LISTS.map((l) => [l.id, l]));

export function getListBridges(listId: string): Bridge[] {
  switch (listId) {
    case 'longest-main-span':
      return [...dataset.bridges].sort((a, b) => b.main_span_m - a.main_span_m || a.rank - b.rank).slice(0, 10);
    case 'longest-overall':
      return [...dataset.bridges].sort((a, b) => b.total_length_m - a.total_length_m || a.rank - b.rank).slice(0, 10);
    case 'tallest-structures':
      return [...dataset.bridges].sort((a, b) => b.tower_height_m - a.tower_height_m || a.rank - b.rank).slice(0, 10);
    case 'highest-deck':
      return [...dataset.bridges].sort((a, b) => b.clearance_m - a.clearance_m || a.rank - b.rank).slice(0, 10);
    case 'oldest-bridges':
      return [...dataset.bridges].sort((a, b) => a.opened_year - b.opened_year || a.rank - b.rank).slice(0, 10);
    case 'iconic-suspension': {
      const priority = [
        '1915-canakkale-bridge',
        'akashi-kaikyo-bridge',
        'golden-gate-bridge',
        'brooklyn-bridge',
        'great-belt-fixed-link',
        'yi-sun-sin-bridge',
        'osman-gazi-bridge',
        'humber-bridge',
        'verrazzano-narrows-bridge',
        'mackinac-bridge',
      ];
      return priority
        .map((id) => dataset.bridges.find((b) => b.id === id))
        .filter((b): b is Bridge => Boolean(b));
    }
    case 'record-cable-stayed':
      return [...dataset.bridges]
        .filter((b) => b.type_id === 'cable-stayed')
        .sort((a, b) => b.main_span_m - a.main_span_m || a.rank - b.rank)
        .slice(0, 10);
    case 'unesco-and-historic':
      return [...dataset.bridges]
        .filter((b) => b.unesco)
        .sort((a, b) => a.opened_year - b.opened_year || a.rank - b.rank)
        .slice(0, 10);
    default:
      return [];
  }
}

export function formatListMetric(bridge: Bridge, key: BridgeListDef['metricKey']): string {
  if (key === 'opened_year') return bridge.opened_display;
  const val = bridge[key];
  if (key === 'total_length_m' && val >= 1000) {
    return `${(val / 1000).toFixed(val >= 100000 ? 1 : 2)} km`;
  }
  const str = Number.isInteger(val)
    ? val.toLocaleString('en-US')
    : val.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return `${str} m`;
}
