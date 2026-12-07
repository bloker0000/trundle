import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { Coordinate } from '../logic/types.ts'
import { getCar } from '../services/car.ts'
import { fetchRoute } from '../services/recorded-data.ts'
import { shouldRetry } from '../logic/problems.ts'

type RouteRequest = {
  from: Coordinate | null
  to: Coordinate | null
  // when you planned it, so a route from your own location is planned again for a new trip
  plannedAt: string | null
}

export function useRoute({ from, to, plannedAt }: RouteRequest) {
  return useQuery({
    queryKey: ['route', from ?? `here-${plannedAt}`, to],
    // without a chosen start the route begins where you are now, driving on doesnt replan it
    queryFn: ({ signal }) => (to ? fetchRoute(from ?? getCar().coordinate, to, signal) : null),
    enabled: to !== null,
    staleTime: Infinity,
    placeholderData: keepPreviousData,
    retry: shouldRetry,
  })
}
