import { formatCoordinate, parseCoordinate } from './coordinates.ts'
import type { Place } from './places.ts'

// the trip lives in the url, so back, reload and sharing a link all keep it

export type TripField = 'from' | 'to'
export type ReturnPath = '/' | '/route'

export type Trip = {
  // no start means: from where you are
  from: Place | null
  to: Place | null
  // when the trip was planned, so a route from your own location is planned again for a new trip
  plannedAt: string | null
}

const placeKeys: Record<TripField, { coordinate: string; label: string }> = {
  from: { coordinate: 'from', label: 'fromName' },
  to: { coordinate: 'to', label: 'toName' },
}
const PLANNED_AT_KEY = 'plannedAt'
// the search screen also needs to know which field they fill and where to go back to
const FIELD_KEY = 'field'
const RETURN_PATH_KEY = 'back'

function readPlace(params: URLSearchParams, field: TripField): Place | null {
  const keys = placeKeys[field]
  const coordinate = parseCoordinate(params.get(keys.coordinate))
  if (!coordinate) return null
  return { label: params.get(keys.label) ?? '', coordinate }
}

export function readTrip(params: URLSearchParams): Trip {
  return { from: readPlace(params, 'from'), to: readPlace(params, 'to'), plannedAt: params.get(PLANNED_AT_KEY) }
}

export function withPlace(params: URLSearchParams, field: TripField, place: Place | null, now: number) {
  const next = new URLSearchParams(params)
  const keys = placeKeys[field]
  if (place) {
    next.set(keys.coordinate, formatCoordinate(place.coordinate))
    next.set(keys.label, place.label)
  } else {
    next.delete(keys.coordinate)
    next.delete(keys.label)
  }
  next.set(PLANNED_AT_KEY, String(now))
  return next
}

// start becomes destination and the other way round. starting from your location turns into
// driving to where you are now
export function withSwappedPlaces(params: URLSearchParams, here: Place, now: number) {
  const { from, to } = readTrip(params)
  return withPlace(withPlace(params, 'from', to, now), 'to', from ?? here, now)
}

export function withSearchTarget(params: URLSearchParams, field: TripField, back: ReturnPath) {
  const next = new URLSearchParams(params)
  next.set(FIELD_KEY, field)
  next.set(RETURN_PATH_KEY, back)
  return next
}

export function readSearchTarget(params: URLSearchParams): { field: TripField; back: ReturnPath } {
  return {
    field: params.get(FIELD_KEY) === 'from' ? 'from' : 'to',
    back: params.get(RETURN_PATH_KEY) === '/route' ? '/route' : '/',
  }
}

export function withoutSearchTarget(params: URLSearchParams) {
  const next = new URLSearchParams(params)
  next.delete(FIELD_KEY)
  next.delete(RETURN_PATH_KEY)
  return next
}
