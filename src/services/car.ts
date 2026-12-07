import { firstPlace, places } from '../data/places.ts'
import { getCoordinateAfter, getMetersAfter } from '../logic/drive.ts'
import { findNearestPlace } from '../logic/places.ts'
import { ARRIVAL_DISTANCE_METERS, createRouteMeasure, type RouteMeasure } from '../logic/route-progress.ts'
import type { Coordinate, PlannedRoute } from '../logic/types.ts'
import { skipTime } from './clock.ts'

// nobody visits this demo from a car, so this one drives the route itself and stands in for the gps

// how many times faster than a real drive
const speeds = { real: 1, quick: 4, fast: 12 } as const
export type DriveSpeed = (typeof speeds)[keyof typeof speeds]
export const DRIVE_SPEEDS: DriveSpeed[] = Object.values(speeds)

export type Car = {
  coordinate: Coordinate
  isDriving: boolean
  isPaused: boolean
  speed: DriveSpeed
}

export const FIX_MILLISECONDS = 100
// a hidden tab hardly gets any ticks, then the car waits instead of jumping ahead
const MAX_STEP_MILLISECONDS = 300
const MILLISECONDS_PER_SECOND = 1000

type Drive = {
  measure: RouteMeasure
  drivenSeconds: number
  lastTickAt: number
  timer: ReturnType<typeof setInterval>
}

let car: Car = { coordinate: firstPlace.coordinate, isDriving: false, isPaused: false, speed: speeds.quick }
// where the car goes back to when you stop on the way
let parkedAt = firstPlace.coordinate
let drive: Drive | null = null
const listeners = new Set<() => void>()

function updateCar(change: Partial<Car>) {
  car = { ...car, ...change }
  listeners.forEach((listener) => listener())
}

function moveCar() {
  if (!drive) return
  const { measure } = drive
  const tickAt = performance.now()
  const realMilliseconds = Math.min(tickAt - drive.lastTickAt, MAX_STEP_MILLISECONDS)
  const drivenMilliseconds = car.isPaused ? 0 : realMilliseconds * car.speed
  drive.lastTickAt = tickAt
  drive.drivenSeconds += drivenMilliseconds / MILLISECONDS_PER_SECOND
  skipTime(drivenMilliseconds - realMilliseconds)

  const routeMeters = measure.distanceAt[measure.distanceAt.length - 1]
  const metersLeft = routeMeters - getMetersAfter(measure, drive.drivenSeconds)
  if (metersLeft <= ARRIVAL_DISTANCE_METERS) {
    // routes only start at the places, so from a charger the next one starts at the place around the corner
    parkedAt = findNearestPlace(places, measure.route.coordinates[measure.route.coordinates.length - 1]).coordinate
  }
  if (metersLeft <= 0) clearInterval(drive.timer)
  updateCar({ coordinate: getCoordinateAfter(measure, drive.drivenSeconds), isDriving: metersLeft > 0 })
}

export function startDrive(route: PlannedRoute) {
  stopDrive()
  drive = {
    measure: createRouteMeasure(route),
    drivenSeconds: 0,
    lastTickAt: performance.now(),
    timer: setInterval(moveCar, FIX_MILLISECONDS),
  }
  updateCar({ coordinate: route.coordinates[0], isDriving: true, isPaused: false })
}

export function stopDrive() {
  if (!drive) return
  clearInterval(drive.timer)
  drive = null
  updateCar({ coordinate: parkedAt, isDriving: false, isPaused: false })
}

export function setDriveSpeed(speed: DriveSpeed) {
  updateCar({ speed })
}

export function setDrivePaused(isPaused: boolean) {
  updateCar({ isPaused })
}

export function subscribeToCar(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getCar(): Car {
  return car
}
