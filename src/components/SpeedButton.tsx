import { FastForward } from 'lucide-react'
import { DRIVE_SPEEDS, setDriveSpeed, type DriveSpeed } from '../services/car.ts'
import styles from './SpeedButton.module.css'

// only on a real phone, in the phone frame the controls stand next to the phone
export function SpeedButton({ speed }: { speed: DriveSpeed }) {
  const nextSpeed = DRIVE_SPEEDS[(DRIVE_SPEEDS.indexOf(speed) + 1) % DRIVE_SPEEDS.length]
  return (
    <button
      type="button"
      className={styles.button}
      aria-label={`Driving at ${speed} times real speed, change to ${nextSpeed} times`}
      onClick={() => setDriveSpeed(nextSpeed)}
    >
      <FastForward aria-hidden="true" />
      {speed}×
    </button>
  )
}
