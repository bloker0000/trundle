import { useSyncExternalStore } from 'react'
import { getCar, subscribeToCar } from '../services/car.ts'

export function useCar() {
  return useSyncExternalStore(subscribeToCar, getCar)
}
