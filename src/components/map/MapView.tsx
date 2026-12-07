import 'maplibre-gl/dist/maplibre-gl.css'
import type { StyleSpecification } from 'maplibre-gl'
import { useState, type ReactNode } from 'react'
import { Map } from 'react-map-gl/maplibre'
import { useMapStyle } from '../../hooks/useMapStyle.ts'
import { LaunchScreen } from '../LaunchScreen.tsx'
import './maplibre-worker.ts'
import styles from './MapView.module.css'

const UTRECHT_VIEW = { longitude: 5.14, latitude: 52.08, zoom: 9 }
// the screens never wait for the map style, until it is in the map is only empty
const EMPTY_STYLE: StyleSpecification = { version: 8, sources: {}, layers: [] }
// maplibre gives everything inside the map its own small font, the screens keep the font of trundle
const SCREEN_FONT = { font: 'inherit' }

// the one map of trundle. every screen lies on top of it and adds its own markers and lines, so from
// screen to screen the map stays where it is and keeps moving. a map of its own per screen would be
// handed over only after the screen change, so it would blink in every animation
export function MapView({ children }: { children: ReactNode }) {
  const mapStyle = useMapStyle()
  const [isDrawn, setIsDrawn] = useState(false)
  return (
    <div className={styles.map}>
      {mapStyle.isError && (
        <p className={styles.problem} role="alert">
          The map won’t load. Check your internet and open Trundle again.
        </p>
      )}
      <Map
        mapStyle={mapStyle.data ?? EMPTY_STYLE}
        initialViewState={UTRECHT_VIEW}
        // the credit is shown by MapAttribution, in the part of the map that panels never cover
        attributionControl={false}
        // or the map is empty around you for most of a flight that zooms out
        cancelPendingTileRequestsWhileZooming={false}
        style={SCREEN_FONT}
        onIdle={() => setIsDrawn(mapStyle.isSuccess)}
      >
        {children}
      </Map>
      <LaunchScreen isAppReady={isDrawn || mapStyle.isError} />
    </div>
  )
}
