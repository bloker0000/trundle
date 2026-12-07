import { useSyncExternalStore } from 'react'
import { getNow, subscribeToClock } from '../services/clock.ts'

export function useNow() {
  return useSyncExternalStore(subscribeToClock, getNow)
}
