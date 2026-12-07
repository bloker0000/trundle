import { MapPin } from 'lucide-react'
import { useState } from 'react'
import type { Coordinate } from '../../logic/types.ts'
import { MapMarker } from './MapMarker.tsx'
import styles from './PlaceMarkers.module.css'

// the tip of the 44 px pin icon sits 2 of its 24 units above the bottom of the box,
// so the marker moves down that far to put the tip on the address
const PIN_TIP_GAP_PIXELS = 4
const PIN_TIP_OFFSET: [number, number] = [0, PIN_TIP_GAP_PIXELS]

type DestinationMarkerProps = {
  coordinate: Coordinate
  // the pin lands on a newly chosen place, so it does not drop again on every screen
  landsIn?: boolean
}

export function DestinationMarker({ coordinate, landsIn = false }: DestinationMarkerProps) {
  const spot = coordinate.join(',')
  const [shownSpot, setShownSpot] = useState(spot)
  const [hasMoved, setHasMoved] = useState(false)
  if (shownSpot !== spot) {
    setShownSpot(spot)
    setHasMoved(true)
  }
  return (
    // a new place is a new marker, so the pin leaves the old one and lands again
    <MapMarker key={spot} coordinate={coordinate} anchor="bottom" offset={PIN_TIP_OFFSET} leavesAnimated>
      <MapPin
        className={landsIn || hasMoved ? `${styles.destination} ${styles.lands}` : styles.destination}
        aria-label="Destination"
        role="img"
      />
    </MapMarker>
  )
}

export function StartMarker({ coordinate }: { coordinate: Coordinate }) {
  return (
    <MapMarker key={coordinate.join(',')} coordinate={coordinate} leavesAnimated>
      <span className={styles.start} aria-label="Start" role="img" />
    </MapMarker>
  )
}
