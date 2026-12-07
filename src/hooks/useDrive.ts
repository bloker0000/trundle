import { useEffect } from 'react'
import type { PlannedRoute } from '../logic/types.ts'
import { startDrive, stopDrive } from '../services/car.ts'

// the car drives the route for as long as the driving screen is open
export function useDrive(route: PlannedRoute | null) {
  useEffect(() => {
    if (!route) return
    startDrive(route)
    return stopDrive
  }, [route])
}
