import { BatteryFull, SignalHigh, Wifi } from 'lucide-react'
import styles from './Phone.module.css'
import { connectPhone } from './phone-link.ts'

// the app runs in a frame of its own, so it fills the phone the way it fills a real screen
export function Phone({ clockTime }: { clockTime: string }) {
  return (
    <div className={styles.phone}>
      <span className={styles.volume} />
      <span className={styles.power} />
      <div className={styles.screen}>
        <iframe
          ref={connectPhone}
          className={styles.app}
          src="/app/"
          title="Trundle on a phone"
          allow="screen-wake-lock"
        />
        <div className={styles.statusBar} aria-hidden="true">
          <span className={styles.clock}>{clockTime}</span>
          <span className={styles.camera} />
          <span className={styles.signals}>
            <SignalHigh />
            <Wifi />
            <BatteryFull />
          </span>
        </div>
        <span className={styles.homeBar} aria-hidden="true" />
      </div>
    </div>
  )
}
