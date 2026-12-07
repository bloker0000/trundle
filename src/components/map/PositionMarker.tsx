import { Navigation2 } from 'lucide-react'
import type { Coordinate } from '../../logic/types.ts'
import { MapMarker } from './MapMarker.tsx'
import styles from './PositionMarker.module.css'

type PositionMarkerProps = {
  coordinate: Coordinate
  headingDegrees: number | null
}

export function PositionMarker({ coordinate, headingDegrees }: PositionMarkerProps) {
  return (
    <MapMarker
      coordinate={coordinate}
      rotationDegrees={headingDegrees ?? 0}
      rotationAlignment="map"
      pitchAlignment="map"
    >
      <div className={styles.position} aria-label="Your location" role="img">
        {headingDegrees !== null && <Navigation2 className={styles.arrow} aria-hidden="true" />}
      </div>
    </MapMarker>
  )
}
