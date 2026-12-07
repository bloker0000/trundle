import { useState } from 'react'
import { useLocation } from 'react-router'
import type { Coordinate } from '../../logic/types.ts'
import { useClosures } from '../../hooks/useClosures.ts'
import { useRoute } from '../../hooks/useRoute.ts'
import { useTrip } from '../../hooks/useTrip.ts'
import { ClosuresLayer, LOWEST_CLOSURES_LAYER } from './ClosuresLayer.tsx'
import { RouteLayer } from './RouteLayer.tsx'

const ROUTE_PATHS = ['/route', '/navigate']

// the lines stay on the map while the screens change. as part of a screen they were taken off and put back
// every time, and blinked. it also has the route to a chosen place ready before you ask for it
export function MapLines() {
  const { pathname } = useLocation()
  const trip = useTrip()
  const closures = useClosures()
  const route = useRoute({
    from: trip.from?.coordinate ?? null,
    to: trip.to?.coordinate ?? null,
    plannedAt: trip.plannedAt,
  })
  const coordinates = route.data?.coordinates ?? null
  const isRouteShown = ROUTE_PATHS.includes(pathname) && coordinates !== null
  // a hidden line keeps its route until it has faded out, the next one only draws itself once you can see it
  const [drawnCoordinates, setDrawnCoordinates] = useState<Coordinate[] | null>(null)
  if (isRouteShown && drawnCoordinates !== coordinates) setDrawnCoordinates(coordinates)

  return (
    <>
      {closures.data && <ClosuresLayer closures={closures.data} />}
      {drawnCoordinates && (
        <RouteLayer
          coordinates={drawnCoordinates}
          isShown={isRouteShown}
          isOutdated={route.isPlaceholderData}
          beforeId={closures.data && LOWEST_CLOSURES_LAYER}
        />
      )}
    </>
  )
}
