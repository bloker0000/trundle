import { startTransition, useLayoutEffect, useState, type ReactNode } from 'react'
import { NavigationType, Router, UNSAFE_createBrowserHistory as createBrowserHistory } from 'react-router'

// the page around the phone lives at /, the app itself here
const BASE_PATH = '/app'

// react router's BrowserRouter with one change. react shows a step back or forward inside the browser's
// popstate event at once, so the back button would never animate. a moment later it is a normal transition
// like every other screen change. a swipe back the phone already animated itself is shown straight away
export function AnimatedBrowserRouter({ children }: { children: ReactNode }) {
  const [history] = useState(() => createBrowserHistory({ v5Compat: true }))
  const [shown, setShown] = useState({ action: history.action, location: history.location })

  useLayoutEffect(() => {
    let isAnimatedByBrowser = false
    function rememberBrowserAnimation(event: PopStateEvent) {
      isAnimatedByBrowser = event.hasUAVisualTransition
    }
    // added before the history's own listener, so it is known by the time the history reports the step
    window.addEventListener('popstate', rememberBrowserAnimation)
    const stopListening = history.listen(({ action, location }) => {
      const show = () => setShown({ action, location })
      if (action !== NavigationType.Pop) startTransition(show)
      else if (isAnimatedByBrowser) show()
      else setTimeout(() => startTransition(show))
    })
    return () => {
      stopListening()
      window.removeEventListener('popstate', rememberBrowserAnimation)
    }
  }, [history])

  return (
    <Router basename={BASE_PATH} location={shown.location} navigationType={shown.action} navigator={history}>
      {children}
    </Router>
  )
}
