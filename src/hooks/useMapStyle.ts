import { useQuery } from '@tanstack/react-query'
import { fetchMapStyle } from '../services/map-style.ts'

export function useMapStyle() {
  return useQuery({
    queryKey: ['map-style'],
    queryFn: ({ signal }) => fetchMapStyle(signal),
    staleTime: Infinity,
  })
}
