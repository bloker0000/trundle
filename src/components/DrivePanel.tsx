import { Volume2, VolumeX, X } from 'lucide-react'
import { formatClockTime, formatCountdown, formatDistance } from '../logic/format.ts'
import styles from './DrivePanel.module.css'
import { SheetTransition } from './transitions.tsx'

type DrivePanelProps = {
  remainingSeconds: number
  remainingMeters: number
  arrival: Date
  isVoiceOn: boolean
  onToggleVoice: () => void
  onStop: () => void
}

export function DrivePanel({
  remainingSeconds,
  remainingMeters,
  arrival,
  isVoiceOn,
  onToggleVoice,
  onStop,
}: DrivePanelProps) {
  return (
    <SheetTransition>
      <section className={styles.panel} aria-label="Drive">
        <button type="button" className={styles.stop} aria-label="Stop navigating" onClick={onStop}>
          <X aria-hidden="true" />
        </button>
        <div className={styles.figures}>
          <p className={styles.countdown}>
            {formatCountdown(remainingSeconds)}
            {/* without "left" the timer reads like a clock time next to the arrival time */}
            <span className={styles.still}> left</span>
          </p>
          <p className={styles.facts}>
            <span>{formatDistance(remainingMeters)}</span>
            <span>arrive {formatClockTime(arrival)}</span>
          </p>
        </div>
        <button
          type="button"
          className={styles.voice}
          aria-label="Spoken directions"
          aria-pressed={isVoiceOn}
          onClick={onToggleVoice}
        >
          {isVoiceOn ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
        </button>
      </section>
    </SheetTransition>
  )
}
