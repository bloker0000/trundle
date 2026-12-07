import { EvCharger, Navigation2 } from 'lucide-react'
import { formatDistance } from '../logic/format.ts'
import { splitPlaceLabel, type Place } from '../logic/places.ts'
import buttons from '../styles/buttons.module.css'
import styles from './PlaceSheet.module.css'
import { Sheet } from './Sheet.tsx'

type PlaceSheetProps = {
  place: Place
  // in a straight line, the route is longer
  distanceMeters: number
  onRoute: () => void
  onShowChargers: () => void
}

export function PlaceSheet({ place, distanceMeters, onRoute, onShowChargers }: PlaceSheetProps) {
  const { main, detail } = splitPlaceLabel(place.label)
  return (
    <Sheet label="Chosen place">
      <div>
        <h2 className={styles.main}>{main}</h2>
        {detail && <p className={styles.detail}>{detail}</p>}
        <p className={styles.distance}>{formatDistance(distanceMeters)} away in a straight line</p>
      </div>
      <div className={styles.actions}>
        <button type="button" className={`${buttons.primary} ${buttons.large}`} onClick={onRoute}>
          <Navigation2 aria-hidden="true" />
          Route
        </button>
        <button type="button" className={buttons.secondary} onClick={onShowChargers}>
          <EvCharger aria-hidden="true" />
          Chargers
        </button>
      </div>
    </Sheet>
  )
}
