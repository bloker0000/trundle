import type { CSSProperties } from 'react'
import type { DriveSpeed } from '../services/car.ts'
import styles from './Road.module.css'

// 0,0 is the middle of the phone. the road stays clear of the texts, which are centred next to it
const PATH = 'M-1900 620C-1500 620-1250 300-900 320S-300 420 0 0 600-420 900-320 1500-620 1900-620'
// one dash passes in this time at real speed
const DASH_SECONDS = 1.6

// the road of the route on the map, running on behind the phone. its dashes move while the car drives
export function Road({ isMoving, speed }: { isMoving: boolean; speed: DriveSpeed }) {
  return (
    <svg
      className={styles.road}
      style={{ '--dash-duration': `${DASH_SECONDS / Math.sqrt(speed)}s` } as CSSProperties}
      data-is-moving={isMoving}
      viewBox="-1900 -800 3800 1600"
      aria-hidden="true"
    >
      <path className={styles.edge} d={PATH} />
      <path className={styles.surface} d={PATH} />
      <path className={styles.dashes} d={PATH} />
    </svg>
  )
}
