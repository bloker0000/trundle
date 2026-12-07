import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { firstPlace, places } from '../../src/data/places.ts'
import type { PlannedRoute } from '../../src/logic/types.ts'
import { getCar, setDrivePaused, setDriveSpeed, startDrive, stopDrive } from '../../src/services/car.ts'
import { getNow } from '../../src/services/clock.ts'

const castle = places[1]
const route: PlannedRoute = {
  distanceMeters: 830,
  durationSeconds: 100,
  coordinates: [firstPlace.coordinate, castle.coordinate],
  instructions: [
    { text: 'Continue', sign: 0, distanceMeters: 830, durationSeconds: 100, startIndex: 0, endIndex: 1 },
    { text: 'Arrive', sign: 4, distanceMeters: 0, durationSeconds: 0, startIndex: 1, endIndex: 1 },
  ],
}

beforeEach(() => void vi.useFakeTimers())
afterEach(() => {
  stopDrive()
  vi.useRealTimers()
})

describe('the car', () => {
  it('goes back to where it stood when you stop on the way', () => {
    startDrive(route)
    vi.advanceTimersByTime(5000)
    expect(getCar().coordinate).not.toEqual(firstPlace.coordinate)
    stopDrive()
    expect(getCar()).toMatchObject({ coordinate: firstPlace.coordinate, isDriving: false })
  })

  it('stands still while paused', () => {
    startDrive(route)
    vi.advanceTimersByTime(1000)
    setDrivePaused(true)
    const { coordinate } = getCar()
    vi.advanceTimersByTime(3000)
    expect(getCar().coordinate).toEqual(coordinate)
  })

  it('lets the clock run as fast as the drive', () => {
    setDriveSpeed(12)
    startDrive(route)
    vi.advanceTimersByTime(100)
    const before = getNow()
    vi.advanceTimersByTime(2000)
    expect(getNow() - before).toBeCloseTo(24_000, -2)
  })

  it('is parked at the destination after it arrives', () => {
    setDriveSpeed(12)
    startDrive(route)
    vi.advanceTimersByTime(20_000)
    expect(getCar().isDriving).toBe(false)
    stopDrive()
    expect(getCar().coordinate).toEqual(castle.coordinate)
  })
})
