import { ArrowDownUp, ArrowLeft } from 'lucide-react'
import { splitPlaceLabel, type Place } from '../logic/places.ts'
import buttons from '../styles/buttons.module.css'
import styles from './RouteHeader.module.css'
import { TopBarTransition } from './transitions.tsx'

type RouteHeaderProps = {
  // no start means: from where you are
  from: Place | null
  to: Place
  canSwap: boolean
  onBack: () => void
  onChangeStart: () => void
  onChangeDestination: () => void
  onSwap: () => void
}

// the start ring, the dashes and the pin are one drawing, so they line up on every screen.
// each centre sits on the middle of its 52 px field: 26 and 52 + 8 + 26 = 86
function TripConnector() {
  return (
    <svg className={styles.connector} viewBox="0 0 36 112" aria-hidden="true">
      <circle className={styles.ring} cx="18" cy="26" r="6" />
      <line className={styles.dashes} x1="18" y1="36.5" x2="18" y2="72.5" />
      {/* the map pin of the icon set, moved so its middle lands on 86 */}
      <g transform="translate(5 73) scale(1.0833)">
        <path
          className={styles.pin}
          d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
        />
        <circle className={styles.pinHole} cx="12" cy="10" r="3" />
      </g>
    </svg>
  )
}

export function RouteHeader({
  from,
  to,
  canSwap,
  onBack,
  onChangeStart,
  onChangeDestination,
  onSwap,
}: RouteHeaderProps) {
  const startLabel = from ? splitPlaceLabel(from.label).main : 'My location'
  return (
    <TopBarTransition>
      <header className={styles.header}>
        <button type="button" className={buttons.icon} aria-label="Back to the map" onClick={onBack}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <div className={styles.fields}>
          <TripConnector />
          <button
            type="button"
            className={styles.field}
            data-is-here={from === null}
            aria-label={`Start ${startLabel}, change`}
            onClick={onChangeStart}
          >
            {startLabel}
          </button>
          <button
            type="button"
            className={styles.field}
            aria-label={`Destination ${to.label}, change`}
            onClick={onChangeDestination}
          >
            {splitPlaceLabel(to.label).main}
          </button>
        </div>
        <button
          type="button"
          className={`${buttons.icon} ${styles.swap}`}
          aria-label="Swap start and destination"
          disabled={!canSwap}
          onClick={onSwap}
        >
          <ArrowDownUp aria-hidden="true" />
        </button>
      </header>
    </TopBarTransition>
  )
}
