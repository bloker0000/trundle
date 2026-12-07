import { Info, X } from 'lucide-react'
import { Link } from 'react-router'
import { splitPlaceLabel, type Place } from '../logic/places.ts'
import buttons from '../styles/buttons.module.css'
import { Logo } from './Logo.tsx'
import styles from './SearchBar.module.css'
import { TopBarTransition } from './transitions.tsx'

type SearchBarProps = {
  place: Place | null
  onOpen: () => void
  onClear: () => void
}

// looks like a search field, but opens the full screen search
export function SearchBar({ place, onOpen, onClear }: SearchBarProps) {
  return (
    <TopBarTransition>
      <header className={styles.bar}>
        <h1 className={styles.brand}>
          <Logo className={styles.logo} />
        </h1>
        <button
          type="button"
          className={styles.field}
          aria-label={place ? `Destination ${place.label}, pick another` : undefined}
          onClick={onOpen}
        >
          {place ? (
            <span className={styles.value}>{splitPlaceLabel(place.label).main}</span>
          ) : (
            <span className={styles.placeholder}>Where to?</span>
          )}
        </button>
        {place ? (
          <button type="button" className={buttons.icon} aria-label="Clear destination" onClick={onClear}>
            <X aria-hidden="true" />
          </button>
        ) : (
          <Link to="/info" className={`${buttons.icon} ${styles.info}`} aria-label="About Trundle">
            <Info aria-hidden="true" />
          </Link>
        )}
      </header>
    </TopBarTransition>
  )
}
