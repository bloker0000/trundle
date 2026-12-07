import type { Coordinate } from './types.ts'

const FULL_TURN_DEGREES = 360
const HALF_TURN_DEGREES = 180
const CUBIC = 3

export function lerp(from: number, to: number, share: number): number {
  return from + (to - from) * share
}

export function lerpCoordinate(from: Coordinate, to: Coordinate, share: number): Coordinate {
  return [lerp(from[0], to[0], share), lerp(from[1], to[1], share)]
}

// the turn between two directions the short way round, from -180 to 180 degrees
export function getShortestTurn(from: number, to: number): number {
  const turn = (to - from) % FULL_TURN_DEGREES
  return ((turn + FULL_TURN_DEGREES + HALF_TURN_DEGREES) % FULL_TURN_DEGREES) - HALF_TURN_DEGREES
}

// from 350 to 10 degrees goes through north, not all the way back through south
export function lerpAngle(from: number, to: number, share: number): number {
  return from + getShortestTurn(from, to) * share
}

// fast at the start and calm at the end, for things that arrive
export function easeOutCubic(share: number): number {
  return 1 - (1 - share) ** CUBIC
}

// calm at both ends without a rush in the middle, for a camera that leaves and arrives
export function easeInOutSine(share: number): number {
  return (1 - Math.cos(Math.PI * share)) / 2
}

// the part of a gap a smooth follower closes in one frame, the same at any frame rate
export function getFollowShare(elapsedMilliseconds: number, timeConstantMilliseconds: number): number {
  return 1 - Math.exp(-elapsedMilliseconds / timeConstantMilliseconds)
}
