import { DriveControls } from './DriveControls.tsx'
import { Phone } from './Phone.tsx'
import { Road } from './Road.tsx'
import styles from './Stage.module.css'
import { usePhoneStatus } from './usePhoneStatus.ts'

// the page around the phone, on anything bigger than a phone
export function Stage() {
  const status = usePhoneStatus()
  const isMoving = status !== null && status.isDriving && !status.isPaused
  return (
    <main className={styles.stage}>
      <div className={styles.intro}>
        <p className={styles.name}>Trundle</p>
        <h1 className={styles.heading}>
          Small car, <br />
          small roads
        </h1>
        <p>
          In the Netherlands you can drive a microcar from 16. It does 45 km/h and isn’t allowed on the motorway, so
          Trundle finds the way around it.
        </p>
      </div>
      <div className={styles.phone}>
        <Road isMoving={isMoving} speed={status?.speed ?? 1} />
        <Phone clockTime={status?.clockTime ?? ''} />
      </div>
      <div className={styles.side}>
        <DriveControls status={status} />
        <p className={styles.credit}>A demo with a made-up brand and real routes.</p>
      </div>
    </main>
  )
}
