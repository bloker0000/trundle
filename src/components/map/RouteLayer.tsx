import type { Feature, LineString, MultiLineString } from 'geojson'
import { useMemo } from 'react'
import { Layer, Source } from 'react-map-gl/maplibre'
import type { Coordinate } from '../../logic/types.ts'
import { useDrawProgress } from '../../hooks/useDrawProgress.ts'
import { cutIntoDashes, takeRouteStart } from '../../logic/route-shape.ts'
import { readColor } from '../../styles/read-color.ts'
import { growWithZoom } from './zoom-width.ts'

// the route is a road of its own: indigo with a white edge and yellow dashes
const EDGE_WIDTH = { far: 6, near: 30 }
const ROAD_WIDTH = { far: 4, near: 22 }
const DASH_WIDTH = { far: 1, near: 3 }
const DASH_METERS = 20
const GAP_METERS = 20
// zoomed out further the dashes would be smaller than a pixel
const DASHES_MIN_ZOOM = 14
const ROUND_ENDS = { 'line-cap': 'round', 'line-join': 'round' } as const
// a route that is being replaced fades, so you see a new one is on its way
const OUTDATED_OPACITY = 0.45
const FADE = { duration: 300, delay: 0 }
// about as long as the camera takes to fly to the route, so they arrive together
const DRAW_MILLISECONDS = 1100

type RouteLayerProps = {
  coordinates: Coordinate[]
  isShown: boolean
  isOutdated: boolean
  // the layer of the map the route goes under
  beforeId?: string
}

function getOpacity(isShown: boolean, isOutdated: boolean): number {
  if (!isShown) return 0
  return isOutdated ? OUTDATED_OPACITY : 1
}

export function RouteLayer({ coordinates, isShown, isOutdated, beforeId }: RouteLayerProps) {
  // a new route paints itself from start to destination
  const progress = useDrawProgress(coordinates, DRAW_MILLISECONDS)
  const allDashes = useMemo(() => cutIntoDashes(coordinates, DASH_METERS, GAP_METERS), [coordinates])
  const line = useMemo<Feature<LineString>>(
    () => ({
      type: 'Feature',
      geometry: { type: 'LineString', coordinates: takeRouteStart(coordinates, progress) },
      properties: {},
    }),
    [coordinates, progress],
  )
  const dashes = useMemo<Feature<MultiLineString>>(
    () => ({
      type: 'Feature',
      geometry: { type: 'MultiLineString', coordinates: allDashes.slice(0, Math.ceil(allDashes.length * progress)) },
      properties: {},
    }),
    [allDashes, progress],
  )
  const colors = useMemo(() => ({ edge: readColor('paper'), road: readColor('road'), dash: readColor('butter') }), [])
  const opacity = getOpacity(isShown, isOutdated)

  return (
    <>
      <Source id="route" type="geojson" data={line}>
        <Layer
          id="route-edge"
          type="line"
          beforeId={beforeId}
          layout={ROUND_ENDS}
          paint={{
            'line-color': colors.edge,
            'line-width': growWithZoom(EDGE_WIDTH),
            'line-opacity': opacity,
            'line-opacity-transition': FADE,
          }}
        />
        <Layer
          id="route-road"
          type="line"
          beforeId={beforeId}
          layout={ROUND_ENDS}
          paint={{
            'line-color': colors.road,
            'line-width': growWithZoom(ROAD_WIDTH),
            'line-opacity': opacity,
            'line-opacity-transition': FADE,
          }}
        />
      </Source>
      <Source id="route-dashes" type="geojson" data={dashes}>
        <Layer
          id="route-dashes"
          type="line"
          beforeId={beforeId}
          minzoom={DASHES_MIN_ZOOM}
          paint={{
            'line-color': colors.dash,
            'line-width': growWithZoom(DASH_WIDTH),
            'line-opacity': opacity,
            'line-opacity-transition': FADE,
          }}
        />
      </Source>
    </>
  )
}
