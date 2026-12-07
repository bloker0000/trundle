import polyline from '@mapbox/polyline'
import { formatCoordinate } from '../logic/coordinates.ts'
import { AppProblem } from '../logic/problems.ts'
import type { ChargerCollection, ClosureCollection, Coordinate, PlannedRoute } from '../logic/types.ts'

// the demo has no server: the routes, chargers and closures are files, recorded once from the real route planner

const FOLDER = '/recorded'
const NOT_FOUND = 404

type RecordedRoute = Omit<PlannedRoute, 'coordinates'> & { path: string }

async function getJson<Data>(file: string, signal?: AbortSignal): Promise<Data> {
  const response = await fetch(`${FOLDER}/${file}`, { signal }).catch((error: unknown) => {
    if (signal?.aborted) throw error
    throw new AppProblem('offline')
  })
  if (!response.ok) throw new AppProblem(response.status === NOT_FOUND ? 'not-recorded' : 'offline')
  return (await response.json()) as Data
}

// a polyline holds latitude first, the map wants longitude first
function readPath(path: string): Coordinate[] {
  return polyline.decode(path).map(([latitude, longitude]) => [longitude, latitude])
}

// one file per destination, with the route from every place in it
export async function fetchRoute(from: Coordinate, to: Coordinate, signal?: AbortSignal): Promise<PlannedRoute> {
  const routes = await getJson<Record<string, RecordedRoute>>(`routes/${formatCoordinate(to)}.json`, signal)
  const recorded = routes[formatCoordinate(from)]
  if (!recorded) throw new AppProblem('not-recorded')
  const { path, ...route } = recorded
  return { ...route, coordinates: readPath(path) }
}

export function fetchClosures(signal?: AbortSignal) {
  return getJson<ClosureCollection>('closures.json', signal)
}

export async function fetchChargers(near: Coordinate, signal?: AbortSignal): Promise<ChargerCollection> {
  const chargersByPlace = await getJson<Record<string, ChargerCollection>>('chargers.json', signal)
  return chargersByPlace[formatCoordinate(near)] ?? { type: 'FeatureCollection', features: [] }
}
