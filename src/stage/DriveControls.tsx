import { Pause, Play } from 'lucide-react'
import { DRIVE_SPEEDS } from '../services/car.ts'
import type { PhoneStatus } from '../logic/stage-messages.ts'
import styles from './DriveControls.module.css'
import { sendToPhone } from './phone-link.ts'

// not part of the app: a real drive has no pause button
export function DriveControls({ status }: { status: PhoneStatus | null }) {
  if (!status?.isDriving) {
    return (
      <div className={styles.controls}>
        <h2 className={styles.title}>Take it for a drive</h2>
        <p>Tap a place on the map, then Route, then Start. The car drives itself and you can speed it up here.</p>
      </div>
    )
  }
  const { isPaused, speed } = status
  return (
    <div className={styles.controls}>
      <h2 className={styles.title}>Drive speed</h2>
      <div className={styles.row}>
        <div className={styles.speeds} role="group" aria-label="Drive speed">
          {DRIVE_SPEEDS.map((option) => (
            <button
              key={option}
              type="button"
              className={styles.speed}
              aria-pressed={option === speed}
              onClick={() => sendToPhone({ type: 'set-speed', speed: option })}
            >
              {option}×
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.pause}
          aria-label={isPaused ? 'Drive on' : 'Pause the drive'}
          onClick={() => sendToPhone({ type: 'set-paused', isPaused: !isPaused })}
        >
          {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      </div>
      <p>1× is as fast as the real thing.</p>
    </div>
  )
}
