import { ListOrdered, LoaderCircle, Navigation2 } from 'lucide-react'
import { useNow } from '../hooks/useNow.ts'
import { formatClockTime, formatDistance, formatDuration } from '../logic/format.ts'
import { getProblemMessage } from '../logic/problems.ts'
import type { PlannedRoute } from '../logic/types.ts'
import buttons from '../styles/buttons.module.css'
import styles from './RouteSheet.module.css'
import { Sheet } from './Sheet.tsx'

const MILLISECONDS_PER_SECOND = 1000

type RouteSheetProps = {
  route: PlannedRoute | null | undefined
  isLoading: boolean
  error: unknown
  onStart: () => void
  onShowSteps: () => void
  onRetry: () => void
}

function RouteFigures({ route }: { route: PlannedRoute }) {
  const now = useNow()
  const arrival = new Date(now + route.durationSeconds * MILLISECONDS_PER_SECOND)
  return (
    <div className={styles.figures}>
      <p className={styles.duration}>{formatDuration(route.durationSeconds)}</p>
      <p className={styles.facts}>
        <span>{formatDistance(route.distanceMeters)}</span>
        <span>arrive {formatClockTime(arrival)}</span>
      </p>
    </div>
  )
}

export function RouteSheet({ route, isLoading, error, onStart, onShowSteps, onRetry }: RouteSheetProps) {
  return (
    <Sheet label="Route">
      {error !== null && !route && (
        <div className={styles.problem} role="alert">
          <p>{getProblemMessage(error)}</p>
          <button type="button" className={buttons.secondary} onClick={onRetry}>
            Try again
          </button>
        </div>
      )}

      {isLoading && !route && (
        <p className={styles.message} role="status">
          <LoaderCircle className={styles.spinner} aria-hidden="true" />
          Finding a route
        </p>
      )}

      {route && (
        <>
          <RouteFigures route={route} />
          <div className={styles.actions}>
            <button type="button" className={`${buttons.primary} ${buttons.large}`} onClick={onStart}>
              <Navigation2 aria-hidden="true" />
              Start
            </button>
            <button type="button" className={buttons.secondary} onClick={onShowSteps}>
              <ListOrdered aria-hidden="true" />
              Steps
            </button>
          </div>
          <p className={styles.notice}>
            Always follow the road signs. Not every road that’s closed to microcars is right on the map.
          </p>
        </>
      )}
    </Sheet>
  )
}
