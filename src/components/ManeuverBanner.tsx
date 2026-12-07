import type { RouteInstruction } from '../logic/types.ts'
import { formatDistance } from '../logic/format.ts'
import styles from './ManeuverBanner.module.css'
import { ManeuverIcon } from './ManeuverIcon.tsx'
import { TopBarTransition } from './transitions.tsx'

type ManeuverBannerProps = {
  instruction: RouteInstruction | null
  // a new number means a new turn, which slides in
  instructionIndex: number
  metersToInstruction: number
  hasArrived: boolean
}

export function ManeuverBanner({
  instruction,
  instructionIndex,
  metersToInstruction,
  hasArrived,
}: ManeuverBannerProps) {
  return (
    <TopBarTransition>
      <section className={styles.banner} aria-label="Next step">
        {hasArrived || !instruction ? (
          <p key="arrived" className={`${styles.text} ${styles.next}`} aria-live="polite">
            You’re there
          </p>
        ) : (
          <div key={instructionIndex} className={`${styles.content} ${styles.next}`}>
            <ManeuverIcon sign={instruction.sign} className={styles.icon} />
            <div className={styles.words}>
              <p className={styles.distance}>{formatDistance(metersToInstruction)}</p>
              <p className={styles.text} aria-live="polite">
                {instruction.text}
              </p>
            </div>
          </div>
        )}
      </section>
    </TopBarTransition>
  )
}
