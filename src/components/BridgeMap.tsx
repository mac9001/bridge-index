import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { feature, mesh } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import countriesTopo from 'world-atlas/countries-110m.json';
import { formatCoords, formatSpanShort, typesMap } from '../data/db';
import type { Bridge } from '../types';

const W = 880;
const H = 430;

const topo = countriesTopo as unknown as Topology<{
  countries: GeometryCollection;
  land: GeometryCollection;
}>;
const worldLand = feature(topo, topo.objects.land);
const countryBorders = mesh(topo, topo.objects.countries, (a, b) => a !== b);
const graticule = geoGraticule10();

interface Props {
  bridges: Bridge[];
  focusBridge?: Bridge;
  height?: number;
  defaultZoom?: boolean;
  showLocalityStrip?: boolean;
}

export function BridgeMap({
  bridges,
  focusBridge,
  height = 410,
  defaultZoom = Boolean(focusBridge),
  showLocalityStrip = false,
}: Props) {
  const canZoomFocus = Boolean(focusBridge);
  const canZoomCollection = !focusBridge && bridges.length > 0 && bridges.length < 100;
  const canZoom = canZoomFocus || canZoomCollection;

  const [zoom, setZoom] = useState(defaultZoom && canZoom);
  const uid = useId().replace(/:/g, '');
  const frameClipId = `bi-frame-${uid}`;

  const { path, project, isZoomed } = useMemo(() => {
    const projection = geoNaturalEarth1();
    let zoomed = false;

    if (zoom && focusBridge && canZoomFocus) {
      const latPad = 14;
      const lonPad = 24;
      const s = Math.max(-82, focusBridge.lat - latPad);
      const n = Math.min(82, focusBridge.lat + latPad);
      const w = Math.max(-178, focusBridge.lon - lonPad);
      const e = Math.min(178, focusBridge.lon + lonPad);
      projection.fitExtent(
        [
          [24, 24],
          [W - 24, H - 24],
        ],
        {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'MultiPoint',
            coordinates: [
              [w, s],
              [e, n],
              [w, n],
              [e, s],
            ],
          },
        }
      );
      zoomed = true;
    } else if (zoom && bridges.length > 0 && canZoomCollection) {
      const lats = bridges.map((b) => b.lat);
      const lons = bridges.map((b) => b.lon);
      const minLon = Math.min(...lons);
      const maxLon = Math.max(...lons);
      const minLat = Math.min(...lats);
      const maxLat = Math.max(...lats);
      const span = maxLon - minLon;
      if (span < 200) {
        const latPad = Math.max(10, (maxLat - minLat) * 0.25);
        const lonPad = Math.max(14, span * 0.25);
        projection.fitExtent(
          [
            [28, 28],
            [W - 28, H - 28],
          ],
          {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'MultiPoint',
              coordinates: [
                [Math.max(-178, minLon - lonPad), Math.max(-82, minLat - latPad)],
                [Math.min(178, maxLon + lonPad), Math.min(82, maxLat + latPad)],
                [Math.max(-178, minLon - lonPad), Math.min(82, maxLat + latPad)],
                [Math.min(178, maxLon + lonPad), Math.max(-82, minLat - latPad)],
              ],
            },
          }
        );
        zoomed = true;
      } else {
        projection.fitExtent(
          [
            [8, 8],
            [W - 8, H - 8],
          ],
          { type: 'Sphere' }
        );
      }
    } else {
      projection.fitExtent(
        [
          [8, 8],
          [W - 8, H - 8],
        ],
        { type: 'Sphere' }
      );
    }

    return {
      path: geoPath(projection),
      project: (lon: number, lat: number) => projection([lon, lat]),
      isZoomed: zoomed,
    };
  }, [zoom, focusBridge, bridges, canZoomFocus, canZoomCollection]);

  const landPath = path(worldLand) ?? '';
  const bordersPath = path(countryBorders) ?? '';
  const spherePath = path({ type: 'Sphere' }) ?? '';
  const graticulePath = path(graticule) ?? '';

  const osmUrl = focusBridge
    ? `https://www.openstreetmap.org/?mlat=${focusBridge.lat}&mlon=${focusBridge.lon}#map=13/${focusBridge.lat}/${focusBridge.lon}`
    : '';

  return (
    <div className="world-map-wrap">
      {canZoom && (
        <div className="map-toolbar">
          <button type="button" className={!zoom ? 'on' : ''} onClick={() => setZoom(false)}>
            World view
          </button>
          <button type="button" className={zoom ? 'on' : ''} onClick={() => setZoom(true)}>
            Zoom to region
          </button>
          <span className="map-toolbar-meta muted">
            {focusBridge
              ? `${focusBridge.country_name} · ${formatCoords(focusBridge.lat, focusBridge.lon)}`
              : `${bridges.length} ${bridges.length === 1 ? 'bridge' : 'bridges'} plotted`}
          </span>
        </div>
      )}

      <div className="map-frame">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="world-map-svg"
          style={{ maxBlockSize: `${height}px` }}
          role="img"
          aria-label={
            focusBridge
              ? `Natural Earth location map centered on ${focusBridge.name} in ${focusBridge.country_name}`
              : `Natural Earth world atlas plotting ${bridges.length} bridges`
          }
        >
          <defs>
            <clipPath id={frameClipId}>
              <rect width={W} height={H} rx={10} />
            </clipPath>
          </defs>

          <g clipPath={`url(#${frameClipId})`}>
            <rect className="map-ocean" width={W} height={H} />
            <path className="map-sphere" d={spherePath} />
            <path className="map-graticule" d={graticulePath} />
            <path className="map-land" d={landPath} />
            <path className="map-borders" d={bordersPath} />

            <g>
              {bridges
                .filter((b) => b.id !== focusBridge?.id)
                .map((b) => {
                  const xy = project(b.lon, b.lat);
                  if (!xy) return null;
                  if (isZoomed && (xy[0] < -16 || xy[0] > W + 16 || xy[1] < -16 || xy[1] > H + 16)) {
                    return null;
                  }
                  const tName = typesMap.get(b.type_id)?.name ?? b.type_id;
                  return (
                    <Link key={b.id} to={`/bridges/${b.id}/`}>
                      <circle
                        className={b.unesco ? 'map-pin-peer map-pin-unesco' : 'map-pin-peer'}
                        cx={xy[0]}
                        cy={xy[1]}
                        r={isZoomed ? 5.2 : 4.2}
                      >
                        <title>{`${b.name} (${b.country_name}) — ${tName}, ${formatSpanShort(b.main_span_m)} main span`}</title>
                      </circle>
                    </Link>
                  );
                })}
            </g>

            {focusBridge && (() => {
              const xy = project(focusBridge.lon, focusBridge.lat);
              if (!xy) return null;
              return (
                <g transform={`translate(${xy[0]},${xy[1]})`}>
                  <circle className="map-pin-halo" r={16} />
                  <circle className="map-pin-ring" r={9.5} />
                  <circle className="map-pin-active" r={5.6}>
                    <title>{`${focusBridge.name} — ${focusBridge.city_waterway}, ${focusBridge.country_name}`}</title>
                  </circle>
                </g>
              );
            })()}
          </g>
        </svg>
      </div>

      {showLocalityStrip && focusBridge && (
        <ul className="map-locality-list">
          <li>
            <span className="map-dot" aria-hidden="true" />
            <strong>{focusBridge.name}</strong>
            <span className="muted">
              {' '}
              &middot; {focusBridge.city_waterway}, {focusBridge.country_name}
            </span>
            <span className="map-site-tag">{formatCoords(focusBridge.lat, focusBridge.lon)}</span>
            <p className="muted map-locality-note">
              <span>Main span {formatSpanShort(focusBridge.main_span_m)}</span>
              <span> &middot; Opened {focusBridge.opened_display}</span>
              <span> &middot; </span>
              <a href={osmUrl} target="_blank" rel="noreferrer">
                OpenStreetMap &nearr;
              </a>
            </p>
          </li>
        </ul>
      )}
    </div>
  );
}
