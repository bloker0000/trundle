import { startTransition, useDeferredValue, useMemo, useRef, useState } from 'react'
import { NavigationType, useNavigationType } from 'react-router'
import type { Coordinate } from '../logic/types.ts'
import { ChargerSheet } from '../components/ChargerSheet.tsx'
import { PlaceSheet } from '../components/PlaceSheet.tsx'
import { SearchBar } from '../components/SearchBar.tsx'
import { ChargerMarkers } from '../components/map/ChargerMarkers.tsx'
import { DemoPlaceMarkers } from '../components/map/DemoPlaceMarkers.tsx'
import { FitToCoordinates } from '../components/map/FitToCoordinates.tsx'
import { MapAttribution } from '../components/map/MapAttribution.tsx'
import { MapButtons } from '../components/map/MapButtons.tsx'
import { DestinationMarker } from '../components/map/PlaceMarkers.tsx'
import { GlidingPosition } from '../components/map/GlidingPosition.tsx'
import { MapScreenTransition } from '../components/transitions.tsx'
import { places } from '../data/places.ts'
import { useCar } from '../hooks/useCar.ts'
import { useChargers } from '../hooks/useChargers.ts'
import { useTrip } from '../hooks/useTrip.ts'
import { getStraightDistanceMeters } from '../logic/distance.ts'
import { isSameSpot, splitPlaceLabel, type Place } from '../logic/places.ts'
import mapScreen from '../styles/map-screen.module.css'

const allCoordinates = places.map((place) => place.coordinate)

// the map with a search bar. a chosen place gets a card with the way to the route planner
export function HomeScreen() {
  const trip = useTrip()
  // a place from the search or the map is new, with a step back it was already there
  const isPlaceNew = useNavigationType() !== NavigationType.Pop
  const here = useCar().coordinate
  const start = trip.from?.coordinate ?? here
  const [areChargersShown, setAreChargersShown] = useState(false)
  const [selectedChargerId, setSelectedChargerId] = useState<string | null>(null)
  // chargers near the chosen place, or near you when nothing is chosen yet. they load before you ask for them,
  // and if they come in late the list grows in a transition
  const chargers = useChargers(trip.to?.coordinate ?? here)
  const shownChargers = useDeferredValue(chargers.data)
  const chargerCoordinates = useMemo(
    () => shownChargers?.features.map((feature) => feature.geometry.coordinates as Coordinate) ?? null,
    [shownChargers],
  )
  const placeCoordinates = useMemo(() => (trip.to ? [trip.to.coordinate] : allCoordinates), [trip.to])
  const visibleArea = useRef<HTMLDivElement>(null)
  const mapButtons = useRef<HTMLDivElement>(null)

  // as transitions, so the place card and the charger list turn into each other
  function closeChargers() {
    startTransition(() => {
      setAreChargersShown(false)
      setSelectedChargerId(null)
    })
  }

  function toggleChargers() {
    if (areChargersShown) closeChargers()
    else startTransition(() => setAreChargersShown(true))
  }

  function planRouteToCharger(charger: Place) {
    closeChargers()
    trip.openScreen('/route', { field: 'to', place: charger })
  }

  return (
    <MapScreenTransition>
      <main className={mapScreen.screen}>
        {trip.to && <DestinationMarker coordinate={trip.to.coordinate} landsIn={isPlaceNew} />}
        {!areChargersShown && (
          <DemoPlaceMarkers
            places={places.filter(
              ({ coordinate }) =>
                !isSameSpot(coordinate, start) && !(trip.to && isSameSpot(coordinate, trip.to.coordinate)),
            )}
            onChoose={trip.chooseDestination}
          />
        )}
        <GlidingPosition coordinate={here} headingDegrees={null} />
        {areChargersShown && shownChargers && (
          <ChargerMarkers chargers={shownChargers} selectedId={selectedChargerId} onSelect={setSelectedChargerId} />
        )}
        <FitToCoordinates
          coordinates={areChargersShown ? chargerCoordinates : placeCoordinates}
          visibleArea={visibleArea}
          mapButtons={mapButtons}
        />

        <SearchBar
          place={trip.to}
          onOpen={() => trip.openSearch('to', '/')}
          onClear={() => trip.chooseDestination(null)}
        />

        <div ref={visibleArea} className={mapScreen.visibleArea}>
          <MapAttribution />
          <MapButtons
            ref={mapButtons}
            position={here}
            chargers={{ areShown: areChargersShown, onToggle: toggleChargers }}
          />
        </div>

        {areChargersShown && (
          <ChargerSheet
            title={trip.to ? `Chargers near ${splitPlaceLabel(trip.to.label).main}` : 'Chargers nearby'}
            chargers={shownChargers}
            isLoading={chargers.isLoading || shownChargers !== chargers.data}
            error={chargers.error}
            selectedId={selectedChargerId}
            onRouteHere={planRouteToCharger}
            onClose={closeChargers}
          />
        )}

        {!areChargersShown && trip.to && (
          <PlaceSheet
            place={trip.to}
            distanceMeters={getStraightDistanceMeters(start, trip.to.coordinate)}
            onRoute={() => trip.openScreen('/route')}
            onShowChargers={() => startTransition(() => setAreChargersShown(true))}
          />
        )}
      </main>
    </MapScreenTransition>
  )
}
