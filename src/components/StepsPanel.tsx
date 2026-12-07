import { MapIcon } from 'lucide-react'
import type { PlannedRoute } from '../logic/types.ts'
import { formatDistance, formatDuration } from '../logic/format.ts'
import buttons from '../styles/buttons.module.css'
import { ManeuverIcon } from './ManeuverIcon.tsx'
import styles from './StepsPanel.module.css'
import { SheetTransition } from './transitions.tsx'

type StepsPanelProps = {
  route: PlannedRoute
  onShowMap: () => void
}

// every turn of the route in a list, over the map, the way you read a route before you leave
export function StepsPanel({ route, onShowMap }: StepsPanelProps) {
  return (
    <SheetTransition>
      <section className={styles.panel} aria-label="Steps of the route">
        <div className={styles.top}>
          <h2 className={styles.title}>
            {formatDuration(route.durationSeconds)}
            <span className={styles.distance}>{formatDistance(route.distanceMeters)}</span>
          </h2>
          <button type="button" className={buttons.secondary} onClick={onShowMap}>
            <MapIcon aria-hidden="true" />
            Map
          </button>
        </div>
        <ol className={styles.steps}>
          {route.instructions.map((instruction) => (
            <li key={`${instruction.startIndex}-${instruction.sign}`} className={styles.step}>
              <ManeuverIcon sign={instruction.sign} className={styles.icon} />
              <div className={styles.words}>
                <p className={styles.text}>{instruction.text}</p>
                {instruction.distanceMeters > 0 && (
                  <p className={styles.stepDistance}>{formatDistance(instruction.distanceMeters)}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </SheetTransition>
  )
}
