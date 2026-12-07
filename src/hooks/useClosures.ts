import { useQuery } from '@tanstack/react-query'
import { fetchClosures } from '../services/recorded-data.ts'

export function useClosures() {
  return useQuery({
    queryKey: ['closures'],
    queryFn: ({ signal }) => fetchClosures(signal),
    staleTime: Infinity,
  })
}
