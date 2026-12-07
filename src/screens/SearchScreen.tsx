import { ArrowLeft, LocateFixed, X } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router'
import { PlaceIcon } from '../components/PlaceIcon.tsx'
import { PageTransition, TopBarTransition } from '../components/transitions.tsx'
import { places } from '../data/places.ts'
import { useCar } from '../hooks/useCar.ts'
import { useGoBack } from '../hooks/useGoBack.ts'
import { readHomeSteps, type HistoryState } from '../logic/history-state.ts'
import { isSameSpot, searchPlaces, splitPlaceLabel, type Place } from '../logic/places.ts'
import { readSearchTarget, readTrip, withoutSearchTarget, withPlace } from '../logic/trip.ts'
import buttons from '../styles/buttons.module.css'
import styles from './SearchScreen.module.css'

type ResultRowProps = {
  icon: ReactNode
  main: string
  detail: string
  onChoose: () => void
}

function ResultRow({ icon, main, detail, onChoose }: ResultRowProps) {
  return (
    <li>
      <button type="button" className={styles.row} onClick={onChoose}>
        <span className={styles.rowIcon}>{icon}</span>
        <span className={styles.rowText}>
          <span className={styles.rowMain}>{main}</span>
          <span className={styles.rowDetail}>{detail}</span>
        </span>
      </button>
    </li>
  )
}

// the whole screen for finding a start or a destination
export function SearchScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const goBack = useGoBack()
  const [params] = useSearchParams()
  const { field, back } = readSearchTarget(params)
  const trip = readTrip(params)
  const here = useCar().coordinate
  const [query, setQuery] = useState('')
  const inputId = useId()

  const isStart = field === 'from'
  const otherEnd = isStart ? trip.to?.coordinate : (trip.from?.coordinate ?? here)
  const results = searchPlaces(places, query).filter(
    ({ coordinate }) => !(otherEnd && isSameSpot(coordinate, otherEnd)) && !(isStart && isSameSpot(coordinate, here)),
  )
  const isHereOffered = isStart && query.trim() === '' && !(otherEnd && isSameSpot(here, otherEnd))

  // no place means: start where you are. the result takes the place of this screen in the history,
  // so it is one navigation and one smooth transition
  function finish(place: Place | null) {
    const search = withPlace(withoutSearchTarget(params), field, place, Date.now()).toString()
    const state: HistoryState = { homeSteps: back === '/' ? 0 : readHomeSteps(location.state) }
    navigate({ pathname: back, search }, { replace: true, state })
  }

  return (
    <PageTransition>
      <main className={styles.page}>
        <TopBarTransition>
          <header className={styles.header}>
            <button
              type="button"
              className={buttons.icon}
              aria-label="Back"
              onClick={() => goBack({ pathname: back, search: withoutSearchTarget(params).toString() })}
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <form
              role="search"
              className={styles.form}
              onSubmit={(event) => {
                event.preventDefault()
                if (results.length > 0) finish(results[0])
              }}
            >
              <label className="visually-hidden" htmlFor={inputId}>
                {isStart ? 'Find a start' : 'Find a destination'}
              </label>
              <input
                id={inputId}
                className={styles.input}
                type="search"
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                placeholder={isStart ? 'Start from' : 'Where to?'}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              {query && (
                <button type="button" className={buttons.icon} aria-label="Clear text" onClick={() => setQuery('')}>
                  <X aria-hidden="true" />
                </button>
              )}
            </form>
          </header>
        </TopBarTransition>

        <div className={styles.body}>
          <ul className={styles.list} aria-label="Places">
            {isHereOffered && (
              <ResultRow
                icon={<LocateFixed aria-hidden="true" />}
                main="My location"
                detail="Where the car is now"
                onChoose={() => finish(null)}
              />
            )}
            {results.map((place) => {
              const { main, detail } = splitPlaceLabel(place.label)
              return (
                <ResultRow
                  key={place.label}
                  icon={<PlaceIcon kind={place.kind} />}
                  main={main}
                  detail={detail}
                  onChoose={() => finish({ label: place.label, coordinate: place.coordinate })}
                />
              )
            })}
          </ul>
          <p className={styles.message} role="status">
            {results.length === 0
              ? 'No place found. The demo only knows a few places around Utrecht.'
              : 'The demo has recorded routes between these places.'}
          </p>
        </div>
      </main>
    </PageTransition>
  )
}
