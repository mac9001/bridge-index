import type { Bridge, BridgeType, Country, Era, FaqEntry, Material, Region } from '../types';
import {
  dataset,
  erasMap,
  estimateCrossingMinutes,
  estimateSteps,
  formatDuration,
  formatMeters,
  formatTotalLength,
  getPedestrianLabel,
  materialsMap,
  regionsMap,
  typesMap,
} from './db';

const TYPE_MECHANICS: Record<string, string> = {
  suspension:
    'In a suspension layout, massive twin main cables drape across tall towers in a natural catenary curve and anchor into deep bedrock or concrete gravity blocks on each bank. Vertical suspender ropes transfer roadway gravity straight upward into those steel cables, allowing remarkably thin, lightweight decks to cross deep maritime straits without obstructing mid-channel shipping.',
  'cable-stayed':
    'Unlike suspension bridges, cable-stayed structures connect diagonal stay cables straight from each tower pylon down to the deck itself. Because the stays pull inward at opposing angles, the deck resists that tension in longitudinal compression—eliminating massive shore anchorages and enabling balanced-cantilever assembly cleanly over deep valleys, shipping harbors, or congested urban rivers.',
  arch:
    'Arch bridges carry loads predominantly through compression along a curved structural rib. Whether pinned into canyon rock cliffs (true arches) or balanced internally with a horizontal tension deck (tied arches), curved ribs channel weight cleanly into solid foundations—making steel, concrete, and masonry arches uniquely durable across gorges, harbors, and rail corridors.',
  'cantilever-truss':
    'Cantilever and triangulated truss bridges project balanced steel arms outward from stout pier towers, often supporting a simpler central suspended truss between opposing tips. Every diagonal web member resists predictable tension or compression under concentrated freight-train and highway loads, producing extraordinarily stiff crossings immune to excessive sag.',
  'beam-viaduct':
    'Multi-span beam viaducts and coastal causeways break broad crossings into dozens or hundreds of economical, repeatable pier-to-pier spans. Engineers cast standardized prestressed concrete box girders or steel troughs on shore and float or launch them rapidly onto marine piles, conquering vast deltas, shallow lagoons, and icy straits.',
  movable:
    'Movable bridges solve the eternal tug-of-war between low urban street grades and tall-masted commercial shipping. Through counterbalanced bascule leaves, horizontal swing pivots, vertical-lift decks, tilting arches, or overhead gondola transporters, the crossing opens mechanically on demand to preserve navigable waterway clearance.',
  'aqueduct-masonry':
    'Ancient and historic masonry crossings harness cut limestone, granite, sandstone, or kiln-fired brick locked together in semicircular or segmental arches. Without modern tensile steel, these structures survive millennia purely through precision stone dressing, deep river piers, wide flood-relief openings, and dead-weight compressive stability.',
};

const MATERIAL_CONTEXT: Record<string, string> = {
  steel:
    'Structural steel offers an unmatched strength-to-weight ratio for long spans, allowing rolled box girders, riveted trusses, and galvanized parallel-wire cables to flex predictably under typhoons, thermal swings, and seismic acceleration. Regular protective coatings and dehumidified cable enclosures help flagship steel bridges surpass a century of heavy service.',
  'reinforced-concrete':
    'Reinforced and prestressed concrete combine compressive stone-like durability with embedded high-tensile steel tendons cast inside waterproof marine formwork. In salt-spray estuaries and humid deltas, post-tensioned concrete segments dramatically lower long-term painting costs while adding mass that resists hurricane uplift.',
  'stone-masonry':
    'Dressed stone and kiln-fired brick resist weathering, acid moisture, and fire far longer than exposed iron or timber. Placed carefully so mortar joints—or dry-laid friction faces—stay constantly under compression, historic masonry arches regularly serve centuries beyond their builders’ lifetimes.',
  'cast-iron':
    'Cast and wrought iron defined the pivotal bridge between ancient stone masonry and twentieth-century structural steel. Brittle cast iron excelled inside pure compression ribs during the early Industrial Revolution, while forged ductile wrought iron enabled the first long-span chains, trusses, and railway viaduct lattices.',
  'timber-composite':
    'Timber carpentry and lightweight composite wire-rope systems emphasize elasticity, renewable craft, and minimal gorge footprint. Interlocking mortise-and-tenon wooden arches avoid corrosive fasteners, while modern steel-rope pedestrian spans pair flexible suspension cables with open-mesh or cedar walkways.',
};

const ERA_CONTEXT: Record<string, string> = {
  'ancient-medieval':
    'Built before the Industrial Revolution, ancient and medieval bridges relied on timber falsework, gravity-locked stone voussoirs, and hand-driven cofferdams. Builders compensated for limited tensile materials through deep starling piers, low water-gradient surveying, and steep humpback ramps.',
  'industrial-19c':
    'Nineteenth-century engineers industrialized bridge construction with rolling mills, steam derricks, pressurized underwater caissons, and wire-cable spinning machines. Monumental rail viaducts and river crossings unlocked national commerce across previously impassable estuaries.',
  'classic-steel-20c':
    'Between 1900 and 1979, riveted structural steel and Art Deco tower aesthetics transformed metropolitan skylines. Engineers learned critical lessons about aerodynamic flutter after early mid-century failures, introducing stiffened box trusses and deep vertical clearances for ocean liners.',
  'modern-mega-span':
    'Late-twentieth-century breakthroughs in finite-element wind modeling, welded orthotropic steel decks, and high-strength strand cables pushed safe clear spans rapidly past one and then nearly two kilometers while slashing dead weight.',
  'twenty-first-century':
    'Contemporary bridge engineering integrates GPS-guided marine caisson sinking, seismic friction-pendulum bearings, dehumidified cable wraps, and drone-inspected steel health monitoring—conquering two-kilometer sea straits and sheer 500-meter mountain gorges.',
};

function getRegionContext(region: Region): string {
  switch (region.id) {
    case 'north-america':
      return 'Across North America, bridge design reflects sweeping geographic extremes: fog-shrouded Pacific straits, deep Great Lakes winter gales, broad Mississippi alluvial channels, hurricane-swept Gulf barrier keys, and sheer Rocky Mountain and Sierra Madre canyons. That variety spawned early steel-wire cable spinning, colossal coastal trestles, and long-span canyon arches.';
    case 'europe':
      return 'Europe preserves an unbroken two-thousand-year timeline of structural crossings—allowing travelers to move within a single day from unmortared Roman aqueducts and medieval shop-lined arches to Victorian railway cantilevers, tilting pedestrian eyes, and seismic Mediterranean cable-stayed straits.';
    case 'east-asia':
      return 'East Asia anchors the modern global race for span length, total viaduct scale, and extreme gorge height. Soft Yangtze delta silts, deep Pacific typhoons, fault-zone coastal straits, and steep western karst canyons pushed engineers in China, Japan, South Korea, and Russia to pioneer record-breaking foundations and kilometer-class stays.';
    case 'south-southeast-asia':
      return 'Monsoon hydrology, shifting alluvial riverbeds, tropical marine corrosion, and dramatic Himalayan topography define South and Southeast Asian crossings. Modern mega-projects here prioritize deep scour-resistant pile groups, natural rubber seismic isolators, and cyclone-hardened deck silhouettes.';
    case 'middle-east-africa':
      return 'Crossings across the Middle East and Africa link continents across vital maritime chokepoints, bridge dramatic rift and coastal gorges, and relieve congested equatorial lagoons—pairing Safavid hydraulic masonry heritage with two-kilometer fault-aware suspension engineering.';
    case 'latin-america-oceania':
      return 'Harbor geography, interoceanic shipping canals, and dense coastal metropolitan corridors shape Latin American and Oceanian bridge engineering, producing globally recognizable steel through-arches, multi-kilometer bay viaducts, and sculptural contemporary river footbridges.';
    default:
      return region.description;
  }
}

export function buildBridgeEditorial(bridge: Bridge): {
  overview: string;
  structuralAnalysis: string;
  scaleContext: string;
  regionalHistory: string;
  visitorContext: string;
} {
  const region = regionsMap.get(bridge.region_id);
  const type = typesMap.get(bridge.type_id);
  const material = materialsMap.get(bridge.material_id);
  const era = erasMap.get(bridge.era_id);

  const lengthToSpan = bridge.total_length_m / bridge.main_span_m;
  const spanMultipleEiffel = bridge.main_span_m / 330;
  const spanMultipleTitanic = bridge.main_span_m / 269;
  const walkMinSpan = estimateCrossingMinutes(bridge.main_span_m, 5.5);
  const walkMinTotal = estimateCrossingMinutes(bridge.total_length_m, 5.5);
  const stepsTotal = estimateSteps(bridge.total_length_m);

  const regionPeers = dataset.bridges.filter((b) => b.region_id === bridge.region_id);
  const typePeers = dataset.bridges.filter((b) => b.type_id === bridge.type_id);
  const avgTypeSpan = Math.round(typePeers.reduce((acc, b) => acc + b.main_span_m, 0) / Math.max(1, typePeers.length));

  const overview = `${bridge.name} stands in ${bridge.city_waterway}, ${bridge.country_name}, within the ${region?.name ?? bridge.region_id} corridor of Bridge Index. Completed in ${bridge.opened_display}, it exemplifies the ${era?.name ?? bridge.era_id} phase of civil engineering by pairing a ${type?.name.toLowerCase() ?? bridge.type_id} structural form with ${material?.name.toLowerCase() ?? bridge.material_id} construction. Ranked #${bridge.span_rank} worldwide in this atlas by main unsupported span (${formatMeters(bridge.main_span_m)}) and #${bridge.length_rank} by overall length (${formatTotalLength(bridge.total_length_m)}), the crossing illustrates how local waterway width, foundation depth, and terrain geometry dictate structural form.`;

  const structuralAnalysis = `${bridge.engineering_note} ${TYPE_MECHANICS[bridge.type_id] ?? ''} ${MATERIAL_CONTEXT[bridge.material_id] ?? ''} Compared against the ${typePeers.length} ${type?.name.toLowerCase() ?? ''} bridges documented in Bridge Index—which average ${avgTypeSpan.toLocaleString('en-US')} m across their primary spans—${bridge.name} represents a ${bridge.main_span_m >= avgTypeSpan ? 'large-scale' : 'compact or specialized'} benchmark for this structural family.`;

  const spanComparison =
    bridge.main_span_m >= 330
      ? `Its clear main span alone measures roughly ${spanMultipleEiffel.toFixed(1)}× the height of the Eiffel Tower laid horizontally, or ${spanMultipleTitanic.toFixed(1)}× the length of the RMS Titanic.`
      : `Laid side by side with iconic vertical benchmarks, its ${bridge.main_span_m.toLocaleString('en-US')} m primary span equals roughly ${(bridge.main_span_m / 109.7).toFixed(1)} NFL football fields including end zones, or ${Math.round((bridge.main_span_m / 330) * 100)}% of the Eiffel Tower’s total height.`;

  const ratioNote =
    lengthToSpan >= 4
      ? `Because approach viaducts, trestles, or flanking spans stretch its total crossing to ${formatTotalLength(bridge.total_length_m)}, the structure’s overall length is ${lengthToSpan.toFixed(1)}× its primary span—typical of shallow-water causeways and wide delta corridors.`
      : `Its overall length (${formatTotalLength(bridge.total_length_m)}) stays tightly proportioned at ${lengthToSpan.toFixed(1)}× the main span, concentrating structural mass directly over the central gorge or navigation channel.`;

  const clearanceNote =
    bridge.clearance_m >= 100
      ? `Rising ${formatMeters(bridge.clearance_m)} vertically above terrain or water, the deck commands extreme canyon elevation—placing it #${bridge.clearance_rank} among all 100 bridges in vertical clearance.`
      : `With ${formatMeters(bridge.clearance_m)} of clearance beneath the deck and a maximum tower or structural elevation of ${formatMeters(bridge.tower_height_m)}, the profile balances vessel headroom, approach ramp gradients, and wind exposure.`;

  const scaleContext = `${spanComparison} ${ratioNote} ${clearanceNote}`;

  const regionalHistory = `${bridge.history_note} ${ERA_CONTEXT[bridge.era_id] ?? ''} Within ${region?.name ?? bridge.region_id}, Bridge Index profiles ${regionPeers.length} landmark crossings; ${bridge.name}${bridge.unesco ? ' holds UNESCO World Heritage recognition' : ' serves as a flagship regional corridor'}, reflecting the geographic and economic priorities of ${bridge.country_name}.`;

  const accessProse =
    bridge.pedestrian_access === 'yes'
      ? `Pedestrians can walk directly across ${bridge.name}. At a brisk walking pace of 5.5 km/h (3.4 mph), covering the main span takes roughly ${formatDuration(walkMinSpan)}, while the full end-to-end crossing averages ${formatDuration(walkMinTotal)} and approximately ${stepsTotal.toLocaleString('en-US')} steps.`
      : bridge.pedestrian_access === 'limited'
        ? `Public foot access on ${bridge.name} is restricted to guided skywalk tours, catwalk excursions, or special annual events rather than unrestricted daily walkways. For scale reference, walking its full ${formatTotalLength(bridge.total_length_m)} corridor at 5.5 km/h would require roughly ${formatDuration(walkMinTotal)} (${stepsTotal.toLocaleString('en-US')} steps).`
        : `${bridge.name} carries dedicated vehicle or railway traffic without an open public pedestrian walkway. Even from adjacent shoreline viewpoints, visualizing its human scale helps: crossing the entire ${formatTotalLength(bridge.total_length_m)} alignment on foot at 5.5 km/h would take approximately ${formatDuration(walkMinTotal)} (${stepsTotal.toLocaleString('en-US')} steps), whereas crossing solely the main span would take ${formatDuration(walkMinSpan)}.`;

  const visitorContext = `${accessProse} Access status is classified as "${getPedestrianLabel(bridge.pedestrian_access)}"—always verify local authority schedules, wind closures, and ticketing before planning a bridge walk or viewing visit. Geographic coordinates (${bridge.lat.toFixed(4)}°, ${bridge.lon.toFixed(4)}°) link directly to OpenStreetMap above for viewing platforms, transit approaches, and harbor vantage points.`;

  return {
    overview,
    structuralAnalysis,
    scaleContext,
    regionalHistory,
    visitorContext,
  };
}

export function buildBridgeFaqs(bridge: Bridge): FaqEntry[] {
  const type = typesMap.get(bridge.type_id);
  const material = materialsMap.get(bridge.material_id);
  const region = regionsMap.get(bridge.region_id);
  const walkTotal = formatDuration(estimateCrossingMinutes(bridge.total_length_m, 5.5));
  const walkSpan = formatDuration(estimateCrossingMinutes(bridge.main_span_m, 5.5));

  return [
    {
      q: `How long is the main span of the ${bridge.name}?`,
      a: `The ${bridge.name} has a primary unsupported main span of ${formatMeters(bridge.main_span_m)}, ranking #${bridge.span_rank} among the 100 bridges in Bridge Index. Its end-to-end total length including approach spans is ${formatTotalLength(bridge.total_length_m)} (ranked #${bridge.length_rank}).`,
    },
    {
      q: `How tall is the ${bridge.name} and what is its clearance?`,
      a: `The maximum tower or structural height of ${bridge.name} reaches ${formatMeters(bridge.tower_height_m)} (ranked #${bridge.tower_rank}), while vertical clearance beneath the deck above water or valley floor measures ${formatMeters(bridge.clearance_m)} (ranked #${bridge.clearance_rank}).`,
    },
    {
      q: `What type of bridge is the ${bridge.name} and what is it built from?`,
      a: `${bridge.name} is classified as a ${type?.name ?? bridge.type_id} bridge constructed primarily from ${material?.name.toLowerCase() ?? bridge.material_id}. ${bridge.engineering_note}`,
    },
    {
      q: `When did the ${bridge.name} open?`,
      a: `Located in ${bridge.city_waterway}, ${bridge.country_name} (${region?.name ?? bridge.region_id}), ${bridge.name} opened in ${bridge.opened_display}, making it #${bridge.age_rank} oldest among the 100 iconic bridges cataloged here.`,
    },
    {
      q: `Can you walk across the ${bridge.name}, and how long would it take?`,
      a: `Pedestrian access is currently listed as "${getPedestrianLabel(bridge.pedestrian_access)}". At a brisk 5.5 km/h pace, walking the main span equals roughly ${walkSpan}, and traversing the full length equals roughly ${walkTotal} (${estimateSteps(bridge.total_length_m).toLocaleString('en-US')} steps).`,
    },
  ];
}

export function buildRegionEditorial(region: Region, bridges: Bridge[]): string[] {
  const sortedSpan = [...bridges].sort((a, b) => b.main_span_m - a.main_span_m);
  const oldest = [...bridges].sort((a, b) => a.opened_year - b.opened_year)[0];
  const tallest = [...bridges].sort((a, b) => b.tower_height_m - a.tower_height_m)[0];
  const longest = [...bridges].sort((a, b) => b.total_length_m - a.total_length_m)[0];
  const countriesCount = new Set(bridges.map((b) => b.country_id)).size;
  const unescoCount = bridges.filter((b) => b.unesco).length;
  const typeCounts = new Map<string, number>();
  for (const b of bridges) {
    typeCounts.set(b.type_id, (typeCounts.get(b.type_id) ?? 0) + 1);
  }
  const topTypeId = [...typeCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  const topTypeName = topTypeId ? typesMap.get(topTypeId)?.name : 'mixed structural';

  return [
    getRegionContext(region),
    `Within Bridge Index, ${region.name} encompasses ${bridges.length} documented iconic bridges across ${countriesCount} ${countriesCount === 1 ? 'country' : 'countries'}, including ${unescoCount} UNESCO-recognized heritage crossings. The most widely represented structural system here is ${topTypeName?.toLowerCase() ?? 'varied'} engineering, led in clear unsupported main span by ${sortedSpan[0]?.name ?? 'its flagship crossing'} at ${formatMeters(sortedSpan[0]?.main_span_m ?? 0)}.`,
    `Measured across structural extremes, the tallest tower or apex in ${region.name} belongs to ${tallest?.name ?? ''} (${formatMeters(tallest?.tower_height_m ?? 0)}), the longest total end-to-end crossing is ${longest?.name ?? ''} (${formatTotalLength(longest?.total_length_m ?? 0)}), and the earliest enduring milestone dates to ${oldest?.opened_display ?? ''} at ${oldest?.name ?? ''}. Use the Natural Earth regional map and card grid below to compare span proportions, materials, and opening eras side by side.`,
  ];
}

export function buildTypeEditorial(type: BridgeType, bridges: Bridge[]): string[] {
  const sortedSpan = [...bridges].sort((a, b) => b.main_span_m - a.main_span_m);
  const avgSpan = Math.round(bridges.reduce((a, b) => a + b.main_span_m, 0) / Math.max(1, bridges.length));
  const avgClearance = Math.round(bridges.reduce((a, b) => a + b.clearance_m, 0) / Math.max(1, bridges.length));
  const oldest = [...bridges].sort((a, b) => a.opened_year - b.opened_year)[0];
  const newest = [...bridges].sort((a, b) => b.opened_year - a.opened_year)[0];

  return [
    TYPE_MECHANICS[type.id] ?? type.description,
    `Bridge Index catalogs ${bridges.length} ${type.name.toLowerCase()} bridges spanning from ${oldest?.opened_display ?? ''} (${oldest?.name ?? ''}) through ${newest?.opened_display ?? ''} (${newest?.name ?? ''}). Across this collection, primary unsupported spans average ${avgSpan.toLocaleString('en-US')} m—topped by ${sortedSpan[0]?.name ?? ''} at ${formatMeters(sortedSpan[0]?.main_span_m ?? 0)}—while vertical deck clearances average ${avgClearance.toLocaleString('en-US')} m.`,
    `Choosing a ${type.name.toLowerCase()} crossing involves careful trade-offs among foundation soil stability, shipping headroom, seismic resilience, aerodynamic wind stiffness, and maintenance access over a 100-year service life. Explore each bridge profile below to compare true-scale skyline bars, material pairings, and estimated crossing times.`,
  ];
}

export function buildMaterialEditorial(material: Material, bridges: Bridge[]): string[] {
  const sortedSpan = [...bridges].sort((a, b) => b.main_span_m - a.main_span_m);
  const oldest = [...bridges].sort((a, b) => a.opened_year - b.opened_year)[0];
  const regionsCount = new Set(bridges.map((b) => b.region_id)).size;

  return [
    MATERIAL_CONTEXT[material.id] ?? material.description,
    `Across ${regionsCount} global regions, Bridge Index documents ${bridges.length} crossings constructed primarily in ${material.name.toLowerCase()}. The oldest example here is ${oldest?.name ?? ''} (${oldest?.opened_display ?? ''}, ${oldest?.country_name ?? ''}), while the longest clear main span achieved in this material category belongs to ${sortedSpan[0]?.name ?? ''} (${formatMeters(sortedSpan[0]?.main_span_m ?? 0)}).`,
    `Material choice profoundly shapes maintenance cycles and silhouette thickness: tension-capable metals favor slender decks across kilometer-wide channels, whereas stone, brick, and concrete favor robust durability against saltwater corrosion, flood currents, and centuries of thermal cycling.`,
  ];
}

export function buildEraEditorial(era: Era, bridges: Bridge[]): string[] {
  const sortedSpan = [...bridges].sort((a, b) => b.main_span_m - a.main_span_m);
  const countriesCount = new Set(bridges.map((b) => b.country_id)).size;
  const avgSpan = Math.round(bridges.reduce((a, b) => a + b.main_span_m, 0) / Math.max(1, bridges.length));

  return [
    ERA_CONTEXT[era.id] ?? era.description,
    `The ${era.name} collection includes ${bridges.length} landmark bridges spanning ${countriesCount} ${countriesCount === 1 ? 'country' : 'countries'}. Average primary span length across this historical window sits at ${avgSpan.toLocaleString('en-US')} m, peaking at ${sortedSpan[0]?.name ?? ''} (${formatMeters(sortedSpan[0]?.main_span_m ?? 0)}).`,
    `Reading bridges chronologically reveals how structural bottlenecks—first stone weight, then brittle cast iron, later wind-induced aeroelastic flutter, and finally seabed earthquakes—spurred breakthroughs in materials science, computer modeling, and foundation engineering.`,
  ];
}

export function buildCountryEditorial(country: Country, bridges: Bridge[]): string[] {
  const region = regionsMap.get(country.region_id);
  const regionalPeers = dataset.bridges.filter((b) => b.region_id === country.region_id && b.country_id !== country.id);
  const topSpan = [...bridges].sort((a, b) => b.main_span_m - a.main_span_m)[0];
  const oldest = [...bridges].sort((a, b) => a.opened_year - b.opened_year)[0];
  const longest = [...bridges].sort((a, b) => b.total_length_m - a.total_length_m)[0];
  const unescoCount = bridges.filter((b) => b.unesco).length;

  const paras = [
    `${country.name} sits within the ${region?.name ?? country.region_id} region of Bridge Index and is represented by ${bridges.length} ${bridges.length === 1 ? 'iconic bridge' : 'iconic bridges'} in our 100-structure global dataset${unescoCount > 0 ? `, including ${unescoCount} UNESCO-recognized crossing${unescoCount === 1 ? '' : 's'}` : ''}. ${topSpan ? `Its longest main unsupported span in this atlas belongs to ${topSpan.name} (${formatMeters(topSpan.main_span_m)}), crossing ${topSpan.city_waterway}.` : ''}`,
  ];

  if (bridges.length === 1 && topSpan) {
    const type = typesMap.get(topSpan.type_id);
    const mat = materialsMap.get(topSpan.material_id);
    const era = erasMap.get(topSpan.era_id);
    paras.push(
      `Profiled in detail on its dedicated page, ${topSpan.name} exemplifies ${type?.name.toLowerCase() ?? topSpan.type_id} engineering built from ${mat?.name.toLowerCase() ?? topSpan.material_id} during the ${era?.name ?? topSpan.era_id}. ${topSpan.engineering_note} ${topSpan.history_note}`
    );
    paras.push(
      `With a total length of ${formatTotalLength(topSpan.total_length_m)}, tower or maximum structural height of ${formatMeters(topSpan.tower_height_m)}, and deck clearance of ${formatMeters(topSpan.clearance_m)}, ${topSpan.name} ranks #${topSpan.span_rank} worldwide by main span and #${topSpan.length_rank} by overall length inside Bridge Index. Compare it directly against ${regionalPeers.slice(0, 3).map((b) => b.name).join(', ')} and other ${region?.name ?? ''} crossings through the interactive comparer and atlas map.`
    );
  } else {
    paras.push(
      `Spanning from ${oldest?.name ?? ''} (${oldest?.opened_display ?? ''}) to the latest additions in our dataset, ${country.name}’s featured crossings illustrate diverse terrain adaptations across waterways, straits, and urban canyons. The longest end-to-end crossing documented here is ${longest?.name ?? ''} at ${formatTotalLength(longest?.total_length_m ?? 0)}.`
    );
    paras.push(
      `Engineers across ${country.name} have applied varied structural families—balancing local material availability, shipping clearance, wind exposure, and seismic design codes—to unify communities and freight corridors. Select any bridge card below for its Natural Earth map, true-scale skyline bars, and interactive walk-time calculator.`
    );
  }

  return paras;
}

export function buildGroupFaqs(label: string, bridges: Bridge[]): FaqEntry[] {
  if (!bridges.length) return [];
  const longestSpan = [...bridges].sort((a, b) => b.main_span_m - a.main_span_m)[0];
  const tallest = [...bridges].sort((a, b) => b.tower_height_m - a.tower_height_m)[0];
  const oldest = [...bridges].sort((a, b) => a.opened_year - b.opened_year)[0];
  const pedestrianCount = bridges.filter((b) => b.pedestrian_access === 'yes').length;

  return [
    {
      q: `Which ${label} bridge has the longest main span?`,
      a: `${longestSpan.name} in ${longestSpan.country_name} leads ${label} crossings with a clear main span of ${formatMeters(longestSpan.main_span_m)}, ranking #${longestSpan.span_rank} overall in Bridge Index.`,
    },
    {
      q: `Which ${label} bridge is tallest and oldest?`,
      a: `By structural height from base to crown, ${tallest.name} reaches ${formatMeters(tallest.tower_height_m)}. Historically, the oldest documented crossing in this group is ${oldest.name} (${oldest.opened_display}).`,
    },
    {
      q: `How many ${label} bridges are open to pedestrians?`,
      a: `${pedestrianCount} of the ${bridges.length} ${label} bridges in Bridge Index allow open public pedestrian crossings; check individual detail pages for guided skywalks or vehicle-only notices.`,
    },
  ];
}
