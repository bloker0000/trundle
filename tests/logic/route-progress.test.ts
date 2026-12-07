import CheapRuler from 'cheap-ruler'
import { describe, expect, it } from 'vitest'
import type { Coordinate, PlannedRoute } from '../../src/logic/types.ts'
import { createRouteMeasure, measureProgress } from '../../src/logic/route-progress.ts'

// a straight road going east in two legs, with a turn halfway
const start: Coordinate = [4.0, 52.0]
const turn: Coordinate = [4.01, 52.0]
const end: Coordinate = [4.02, 52.0]
const ruler = new CheapRuler(52, 'meters')
const legMeters = ruler.distance(start, turn)

const route: PlannedRoute = {
  distanceMeters: legMeters * 2,
  durationSeconds: 120,
  coordinates: [start, turn, end],
  instructions: [
    {
      text: 'Continue',
      sign: 0,
      distanceMeters: legMeters,
      durationSeconds: 60,
      startIndex: 0,
      endIndex: 1,
    },
    {
      text: 'Turn right onto Kerkstraat',
      sign: 2,
      distanceMeters: legMeters,
      durationSeconds: 60,
      startIndex: 1,
      endIndex: 2,
    },
    {
      text: 'Arrive at destination',
      sign: 4,
      distanceMeters: 0,
      durationSeconds: 0,
      startIndex: 2,
      endIndex: 2,
    },
  ],
}
const measure = createRouteMeasure(route)

describe('measureProgress', () => {
  it('at the start everything is still ahead', () => {
    const progress = measureProgress(measure, start)
    expect(progress.remainingMeters).toBeCloseTo(legMeters * 2, 0)
    expect(progress.remainingSeconds).toBeCloseTo(120, 0)
    expect(progress.nextInstruction?.text).toBe('Turn right onto Kerkstraat')
    expect(progress.metersToNextInstruction).toBeCloseTo(legMeters, 0)
    expect(progress.hasArrived).toBe(false)
  })

  it('halfway the first leg, time and distance count down by the part driven', () => {
    const progress = measureProgress(measure, [4.005, 52.0])
    expect(progress.remainingMeters).toBeCloseTo(legMeters * 1.5, 0)
    expect(progress.remainingSeconds).toBeCloseTo(90, 0)
    expect(progress.metersToNextInstruction).toBeCloseTo(legMeters / 2, 0)
  })

  it('after the turn the next thing is the destination', () => {
    const progress = measureProgress(measure, [4.015, 52.0])
    expect(progress.nextInstruction?.text).toBe('Arrive at destination')
    expect(progress.metersToNextInstruction).toBeCloseTo(legMeters / 2, 0)
  })

  it('knows the direction of the road, east is 90 degrees', () => {
    expect(measureProgress(measure, start).routeBearing).toBeCloseTo(90, 0)
  })

  it('says you have arrived at the end', () => {
    expect(measureProgress(measure, end).hasArrived).toBe(true)
  })
})
