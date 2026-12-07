import CheapRuler from 'cheap-ruler'
import type { Coordinate, PlannedRoute, RouteInstruction } from './types.ts'

// close enough to the end of the route to say you have arrived
export const ARRIVAL_DISTANCE_METERS = 25

export type RouteMeasure = {
  route: PlannedRoute
  ruler: CheapRuler
  // meters from the start of the route to each coordinate
  distanceAt: number[]
}

export type RouteProgress = {
  remainingMeters: number
  remainingSeconds: number
  routeBearing: number
  nextInstruction: RouteInstruction | null
  nextInstructionIndex: number
  metersToNextInstruction: number
  hasArrived: boolean
}

export function createRouteMeasure(route: PlannedRoute): RouteMeasure {
  const ruler = new CheapRuler(route.coordinates[0][1], 'meters')
  const distanceAt = [0]
  for (let i = 1; i < route.coordinates.length; i++) {
    distanceAt.push(distanceAt[i - 1] + ruler.distance(route.coordinates[i - 1], route.coordinates[i]))
  }
  return { route, ruler, distanceAt }
}

function findInstructionIndex(instructions: RouteInstruction[], segmentIndex: number): number {
  const index = instructions.findIndex(
    (instruction) => instruction.startIndex <= segmentIndex && segmentIndex < instruction.endIndex,
  )
  return index === -1 ? instructions.length - 1 : index
}

// the time left in the current instruction counts for the part you have not driven yet
function sumRemainingSeconds(measure: RouteMeasure, instructionIndex: number, traveledMeters: number): number {
  const { instructions } = measure.route
  const current = instructions[instructionIndex]
  const instructionEnd = measure.distanceAt[current.endIndex]
  const instructionLength = instructionEnd - measure.distanceAt[current.startIndex]
  const shareLeft = instructionLength > 0 ? (instructionEnd - traveledMeters) / instructionLength : 0
  const laterSeconds = instructions
    .slice(instructionIndex + 1)
    .reduce((total, instruction) => total + instruction.durationSeconds, 0)
  return Math.max(0, shareLeft * current.durationSeconds + laterSeconds)
}

export function measureProgress(measure: RouteMeasure, position: Coordinate): RouteProgress {
  const { route, ruler, distanceAt } = measure
  const nearest = ruler.pointOnLine(route.coordinates, position)
  const traveledMeters = distanceAt[nearest.index] + ruler.distance(route.coordinates[nearest.index], nearest.point)
  const remainingMeters = Math.max(0, distanceAt[distanceAt.length - 1] - traveledMeters)
  const instructionIndex = findInstructionIndex(route.instructions, nearest.index)
  const nextInstructionIndex = instructionIndex + 1
  const nextInstruction = route.instructions[nextInstructionIndex] ?? null
  const segmentEnd = route.coordinates[Math.min(nearest.index + 1, route.coordinates.length - 1)]

  return {
    remainingMeters,
    remainingSeconds: sumRemainingSeconds(measure, instructionIndex, traveledMeters),
    routeBearing: ruler.bearing(route.coordinates[nearest.index], segmentEnd),
    nextInstruction,
    nextInstructionIndex,
    metersToNextInstruction: nextInstruction
      ? distanceAt[nextInstruction.startIndex] - traveledMeters
      : remainingMeters,
    hasArrived: remainingMeters <= ARRIVAL_DISTANCE_METERS,
  }
}
