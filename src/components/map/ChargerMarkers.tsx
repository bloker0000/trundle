import { EvCharger } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { ChargerCollection, Coordinate } from '../../logic/types.ts'
import { countChargerSpots } from '../../logic/chargers.ts'
import { MapMarker } from './MapMarker.tsx'
import styles from './ChargerMarkers.module.css'

type ChargerMarkersProps = {
  chargers: ChargerCollection
  selectedId: string | null
  onSelect: (id: string) => void
}

export function ChargerMarkers({ chargers, selectedId, onSelect }: ChargerMarkersProps) {
  return chargers.features.map(({ geometry, properties }, order) => (
    <MapMarker key={properties.id} coordinate={geometry.coordinates as Coordinate} leavesAnimated>
      <button
        type="button"
        className={styles.marker}
        style={{ '--order': order } as CSSProperties}
        data-has-free-spot={countChargerSpots(properties).free > 0}
        aria-pressed={properties.id === selectedId}
        aria-label={`Charger ${properties.address}`}
        onClick={() => onSelect(properties.id)}
      >
        <EvCharger aria-hidden="true" />
      </button>
    </MapMarker>
  ))
}
