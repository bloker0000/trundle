import type { CSSProperties } from 'react'
import { PlaceIcon } from '../PlaceIcon.tsx'
import type { DemoPlace } from '../../data/places.ts'
import type { Place } from '../../logic/places.ts'
import styles from './DemoPlaceMarkers.module.css'
import { MapMarker } from './MapMarker.tsx'

type DemoPlaceMarkersProps = {
  places: DemoPlace[]
  onChoose: (place: Place) => void
}

// every place the demo has routes for, so you can also pick one on the map
export function DemoPlaceMarkers({ places, onChoose }: DemoPlaceMarkersProps) {
  return places.map(({ label, kind, coordinate }, order) => (
    <MapMarker key={label} coordinate={coordinate} leavesAnimated>
      <button
        type="button"
        className={styles.marker}
        style={{ '--order': order } as CSSProperties}
        aria-label={label}
        onClick={() => onChoose({ label, coordinate })}
      >
        <PlaceIcon kind={kind} />
      </button>
    </MapMarker>
  ))
}
