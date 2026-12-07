import { MapControlTransition } from '../transitions.tsx'
import styles from './MapAttribution.module.css'

// the map data needs its credit in view, so it sits in the visible part of the map and not under a panel
export function MapAttribution() {
  return (
    <MapControlTransition name="map-credit">
      <p className={styles.attribution}>
        <a href="https://openfreemap.org" target="_blank" rel="noreferrer">
          OpenFreeMap
        </a>{' '}
        <a href="https://www.openmaptiles.org/" target="_blank" rel="noreferrer">
          © OpenMapTiles
        </a>{' '}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          © OpenStreetMap
        </a>
      </p>
    </MapControlTransition>
  )
}
