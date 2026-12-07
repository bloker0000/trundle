import { EvCharger, LocateFixed } from 'lucide-react'
import type { Ref } from 'react'
import { useMap } from 'react-map-gl/maplibre'
import type { Coordinate } from '../../logic/types.ts'
import { MapControlTransition } from '../transitions.tsx'
import { FLIGHT } from './camera.ts'
import styles from './MapButtons.module.css'

const STREET_ZOOM = 15

type MapButtonsProps = {
  ref: Ref<HTMLDivElement>
  position: Coordinate
  // only the home screen shows the charger button
  chargers?: { areShown: boolean; onToggle: () => void }
}

export function MapButtons({ ref, position, chargers }: MapButtonsProps) {
  const { current: map } = useMap()
  return (
    <MapControlTransition name="map-buttons">
      <div ref={ref} className={styles.buttons}>
        <button
          type="button"
          className={styles.button}
          aria-label="Go to my location"
          onClick={() => map?.flyTo({ ...FLIGHT, center: position, zoom: STREET_ZOOM })}
        >
          <LocateFixed aria-hidden="true" />
        </button>
        {chargers && (
          <button
            type="button"
            className={styles.button}
            aria-label="Show chargers"
            aria-pressed={chargers.areShown}
            onClick={chargers.onToggle}
          >
            <EvCharger aria-hidden="true" />
          </button>
        )}
      </div>
    </MapControlTransition>
  )
}
