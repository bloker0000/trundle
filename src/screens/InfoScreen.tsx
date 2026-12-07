import { ChevronLeft } from 'lucide-react'
import { Logo } from '../components/Logo.tsx'
import { PageTransition, TopBarTransition } from '../components/transitions.tsx'
import { useGoBack } from '../hooks/useGoBack.ts'
import styles from './InfoScreen.module.css'

export function InfoScreen() {
  const goBack = useGoBack()
  return (
    <PageTransition>
      <main className={styles.page}>
        <TopBarTransition>
          <header className={styles.header}>
            <button type="button" className={styles.back} onClick={() => goBack('/')}>
              <ChevronLeft aria-hidden="true" />
              To the map
            </button>
            <Logo className={styles.logo} />
          </header>
        </TopBarTransition>

        <article className={styles.article}>
          <h1>About Trundle</h1>
          <p>
            Trundle plans routes for a microcar. You only drive on roads where you’re allowed with your 45&nbsp;km/h,
            also when a normal route planner would send you onto the motorway.
          </p>

          <h2>Where it never sends you</h2>
          <ul>
            <li>Motorways and expressways (signs G1 and G3)</li>
            <li>Roads with a C9 sign, unless microcars are excepted</li>
            <li>Roads with a C6 or C12 sign</li>
            <li>Cycle paths and footpaths</li>
          </ul>
          <p>
            The roads come from OpenStreetMap, a map kept up by volunteers. Not every sign is right on it, so always
            follow the signs on the road.
          </p>

          <h2>What’s real in this demo</h2>
          <p>
            Trundle is a made-up brand and the car drives by itself. The routes are real: I recorded them from my own
            route planner on 3 December 2026, with the road closures and chargers of that day. They don’t change
            anymore.
          </p>
          <p>Your own location is never asked for.</p>

          <h2>Sources</h2>
          <ul>
            <li>Map and roads: OpenStreetMap contributors, with map tiles from OpenFreeMap</li>
            <li>Closures and chargers: NDW open data</li>
            <li>Routes: GraphHopper</li>
          </ul>
        </article>
      </main>
    </PageTransition>
  )
}
