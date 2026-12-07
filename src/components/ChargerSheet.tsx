import { LoaderCircle, Navigation2, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { ChargerCollection, Coordinate } from '../logic/types.ts'
import { countChargerSpots, getHighestPower } from '../logic/chargers.ts'
import { formatDistance, formatPower } from '../logic/format.ts'
import type { Place } from '../logic/places.ts'
import { getProblemMessage } from '../logic/problems.ts'
import buttons from '../styles/buttons.module.css'
import { Sheet } from './Sheet.tsx'
// after Sheet, or its css wins from the changes in here
import styles from './ChargerSheet.module.css'

type ChargerSheetProps = {
  title: string
  chargers: ChargerCollection | null | undefined
  isLoading: boolean
  error: unknown
  selectedId: string | null
  onRouteHere: (place: Place) => void
  onClose: () => void
}

export function ChargerSheet({
  title,
  chargers,
  isLoading,
  error,
  selectedId,
  onRouteHere,
  onClose,
}: ChargerSheetProps) {
  const selectedRow = useRef<HTMLLIElement>(null)
  // a tap on a marker on the map brings that charger into view in the list
  useEffect(() => {
    selectedRow.current?.scrollIntoView({ block: 'nearest' })
  }, [selectedId])

  return (
    <Sheet label="Chargers" className={styles.sheet}>
      <div className={styles.top}>
        <h2 className={styles.title}>{title}</h2>
        <button type="button" className={buttons.icon} aria-label="Close chargers" onClick={onClose}>
          <X aria-hidden="true" />
        </button>
      </div>

      {isLoading && !chargers && (
        <p className={styles.message} role="status">
          <LoaderCircle className={styles.spinner} aria-hidden="true" />
          Looking for chargers
        </p>
      )}
      {error !== null && !chargers && (
        <p className={styles.message} role="alert">
          {getProblemMessage(error)}
        </p>
      )}
      {chargers && chargers.features.length === 0 && (
        <p className={styles.message}>The demo has no chargers for this spot.</p>
      )}

      {chargers && chargers.features.length > 0 && (
        <ul className={styles.list}>
          {chargers.features.map(({ geometry, properties }) => {
            const spots = countChargerSpots(properties)
            const isSelected = properties.id === selectedId
            return (
              <li
                key={properties.id}
                ref={isSelected ? selectedRow : undefined}
                className={styles.row}
                aria-current={isSelected}
              >
                <div className={styles.facts}>
                  <p className={styles.address}>{properties.address}</p>
                  <p className={spots.free > 0 ? styles.free : styles.full}>
                    {spots.free} of {spots.total} free
                  </p>
                  <p className={styles.details}>
                    {formatDistance(properties.distanceMeters)}, up to {formatPower(getHighestPower(properties))},{' '}
                    {properties.operator}
                  </p>
                </div>
                <button
                  type="button"
                  className={buttons.primary}
                  aria-label={`Route to ${properties.address}`}
                  onClick={() =>
                    onRouteHere({ label: properties.address, coordinate: geometry.coordinates as Coordinate })
                  }
                >
                  <Navigation2 aria-hidden="true" />
                  Route
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </Sheet>
  )
}
