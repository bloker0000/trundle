import { useQuery } from '@tanstack/react-query'
import { shouldRetry } from '../logic/problems.ts'
import type { Coordinate } from '../logic/types.ts'
import { fetchChargers } from '../services/recorded-data.ts'

export function useChargers(near: Coordinate | null) {
  return useQuery({
    queryKey: ['chargers', near],
    queryFn: ({ signal }) => (near ? fetchChargers(near, signal) : null),
    enabled: near !== null,
    staleTime: Infinity,
    retry: shouldRetry,
  })
}
