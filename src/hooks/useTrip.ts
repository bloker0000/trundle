import { useCallback, useMemo } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router'
import { readHomeSteps, type HistoryState } from '../logic/history-state.ts'
import type { Place } from '../logic/places.ts'
import {
  readTrip,
  withPlace,
  withSearchTarget,
  withSwappedPlaces,
  type ReturnPath,
  type TripField,
} from '../logic/trip.ts'

export function useTrip() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const trip = useMemo(() => readTrip(params), [params])
  const homeSteps = readHomeSteps(location.state)

  const chooseDestination = useCallback(
    (place: Place | null) => setParams((current) => withPlace(current, 'to', place, Date.now())),
    [setParams],
  )

  const swapPlaces = useCallback(
    (here: Place) => setParams((current) => withSwappedPlaces(current, here, Date.now())),
    [setParams],
  )

  // another screen for the same trip, like the planner or the driving screen, with one place changed if given
  const openScreen = useCallback(
    (pathname: string, change?: { field: TripField; place: Place | null }) => {
      const next = change ? withPlace(params, change.field, change.place, Date.now()) : params
      const state: HistoryState = { homeSteps: homeSteps + 1 }
      navigate({ pathname, search: next.toString() }, { state })
    },
    [navigate, params, homeSteps],
  )

  const openSearch = useCallback(
    (field: TripField, back: ReturnPath) => {
      const state: HistoryState = { homeSteps: homeSteps + 1 }
      navigate({ pathname: '/search', search: withSearchTarget(params, field, back).toString() }, { state })
    },
    [navigate, params, homeSteps],
  )

  // back to the home screen in one go, or there straight away when this screen was opened from a link
  const goHome = useCallback(() => {
    if (homeSteps > 0) navigate(-homeSteps)
    else navigate({ pathname: '/', search: params.toString() }, { replace: true })
  }, [navigate, params, homeSteps])

  return { ...trip, chooseDestination, swapPlaces, openScreen, openSearch, goHome }
}
