import { useEffect, useState } from 'react'
import { Logo } from './Logo.tsx'
import styles from './LaunchScreen.module.css'

// on a slow connection the app opens anyway, the map then fills in while you look at it
const LONGEST_WAIT_MILLISECONDS = 3000

// covers the app until the map is drawn, like the launch screen of any phone app
export function LaunchScreen({ isAppReady }: { isAppReady: boolean }) {
  const [hasWaited, setHasWaited] = useState(false)
  const [isGone, setIsGone] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setHasWaited(true), LONGEST_WAIT_MILLISECONDS)
    return () => clearTimeout(timer)
  }, [])

  if (isGone) return null
  return (
    <div className={styles.screen} data-is-done={isAppReady || hasWaited} onTransitionEnd={() => setIsGone(true)}>
      <Logo className={styles.logo} />
    </div>
  )
}
