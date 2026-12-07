import { startTransition, useDeferredValue, useRef, useState } from 'react'
import { Navigate } from 'react-router'
import { RouteHeader } from '../components/RouteHeader.tsx'
import { RouteSheet } from '../components/RouteSheet.tsx'
import { StepsPanel } from '../components/StepsPanel.tsx'
import { FitToCoordinates } from '../components/map/FitToCoordinates.tsx'
import { MapAttribution } from '../components/map/MapAttribution.tsx'
import { MapButtons } from '../components/map/MapButtons.tsx'
import { DestinationMarker, StartMarker } from '../components/map/PlaceMarkers.tsx'
import { GlidingPosition } from '../components/map/GlidingPosition.tsx'
import { MapScreenTransition } from '../components/transitions.tsx'
import { places } from '../data/places.ts'
import { useCar } from '../hooks/useCar.ts'
import { useRoute } from '../hooks/useRoute.ts'
import { useTrip } from '../hooks/useTrip.ts'
import { findNearestPlace, isSameSpot } from '../logic/places.ts'
import mapScreen from '../styles/map-screen.module.css'

// the route planner: start and destination at the top, the route on the map, the numbers at the bottom
export function RouteScreen() {
  const trip = useTrip()
  const here = useCar().coordinate
  const route = useRoute({
    from: trip.from?.coordinate ?? null,
    to: trip.to?.coordinate ?? null,
    plannedAt: trip.plannedAt,
  })
  const [areStepsShown, setAreStepsShown] = useState(false)
  const visibleArea = useRef<HTMLDivElement>(null)
  const mapButtons = useRef<HTMLDivElement>(null)
  // while a new route loads the old one stays on the map, but its numbers are not for this trip
  const currentRoute = route.isPlaceholderData ? undefined : route.data
  // the new numbers come in as a transition, so the sheet grows to them instead of jumping
  const shownRoute = useDeferredValue(currentRoute)

  if (!trip.to) return <Navigate to="/" replace />
  // routes only start at the places, so a trip to a charger cant be turned around
  const destination = trip.to.coordinate
  const canSwap = places.some((place) => isSameSpot(place.coordinate, destination))

  return (
    <MapScreenTransition>
      <main className={mapScreen.screen}>
        {trip.from && <StartMarker coordinate={trip.from.coordinate} />}
        <DestinationMarker coordinate={trip.to.coordinate} />
        <GlidingPosition coordinate={here} headingDegrees={null} />
        {/* fits on the deferred route, after the sheet has grown to its numbers, or it ends up over the route */}
        <FitToCoordinates
          coordinates={shownRoute?.coordinates ?? null}
          visibleArea={visibleArea}
          mapButtons={mapButtons}
        />

        <RouteHeader
          from={trip.from}
          to={trip.to}
          canSwap={canSwap}
          onBack={trip.goHome}
          onChangeStart={() => trip.openSearch('from', '/route')}
          onChangeDestination={() => trip.openSearch('to', '/route')}
          onSwap={() => trip.swapPlaces(findNearestPlace(places, here))}
        />

        <div ref={visibleArea} className={mapScreen.visibleArea}>
          <MapAttribution />
          <MapButtons ref={mapButtons} position={here} />
        </div>

        {areStepsShown && shownRoute ? (
          <StepsPanel route={shownRoute} onShowMap={() => startTransition(() => setAreStepsShown(false))} />
        ) : (
          <RouteSheet
            route={shownRoute}
            isLoading={route.isFetching || shownRoute !== currentRoute}
            error={route.error}
            onStart={() => trip.openScreen('/navigate')}
            onShowSteps={() => startTransition(() => setAreStepsShown(true))}
            onRetry={() => void route.refetch()}
          />
        )}
      </main>
    </MapScreenTransition>
  )
}
