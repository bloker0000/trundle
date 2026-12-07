import { useMemo } from 'react'
import { Layer, Source } from 'react-map-gl/maplibre'
import type { ClosureCollection } from '../../logic/types.ts'
import { readColor } from '../../styles/read-color.ts'
import { growWithZoom } from './zoom-width.ts'

// below this zoom level hundreds of closures in the whole country only clutter the map
const CLOSURES_MIN_ZOOM = 9
const CLOSED_WIDTH = { far: 2, near: 9 }
// a white border keeps a red closure visible on red or orange main roads of the map
const CLOSED_BORDER_WIDTH = { far: 4, near: 13 }
const LANES_WIDTH = { far: 1.5, near: 5 }
const POINT_RADIUS_PIXELS = 7
const POINT_BORDER_PIXELS = 2.5

// the lowest one, the route goes under it
export const LOWEST_CLOSURES_LAYER = 'closures-lanes'

export function ClosuresLayer({ closures }: { closures: ClosureCollection }) {
  const colors = useMemo(
    () => ({ closed: readColor('signal'), lanes: readColor('amber'), border: readColor('paper') }),
    [],
  )
  return (
    <Source id="closures" type="geojson" data={closures}>
      <Layer
        id={LOWEST_CLOSURES_LAYER}
        type="line"
        minzoom={CLOSURES_MIN_ZOOM}
        filter={['all', ['==', ['geometry-type'], 'LineString'], ['!', ['get', 'blocksRoad']]]}
        paint={{ 'line-color': colors.lanes, 'line-width': growWithZoom(LANES_WIDTH) }}
      />
      <Layer
        id="closures-closed-border"
        type="line"
        minzoom={CLOSURES_MIN_ZOOM}
        filter={['all', ['==', ['geometry-type'], 'LineString'], ['get', 'blocksRoad']]}
        paint={{ 'line-color': colors.border, 'line-width': growWithZoom(CLOSED_BORDER_WIDTH) }}
      />
      <Layer
        id="closures-closed"
        type="line"
        minzoom={CLOSURES_MIN_ZOOM}
        filter={['all', ['==', ['geometry-type'], 'LineString'], ['get', 'blocksRoad']]}
        paint={{ 'line-color': colors.closed, 'line-width': growWithZoom(CLOSED_WIDTH) }}
      />
      <Layer
        id="closures-points"
        type="circle"
        minzoom={CLOSURES_MIN_ZOOM}
        filter={['==', ['geometry-type'], 'Point']}
        paint={{
          'circle-color': colors.closed,
          'circle-radius': POINT_RADIUS_PIXELS,
          'circle-stroke-color': colors.border,
          'circle-stroke-width': POINT_BORDER_PIXELS,
        }}
      />
    </Source>
  )
}
