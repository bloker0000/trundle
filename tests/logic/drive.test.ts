import { describe, expect, it } from 'vitest'
import { getCoordinateAfter, getMetersAfter } from '../../src/logic/drive.ts'
import { createRouteMeasure } from '../../src/logic/route-progress.ts'
import type { PlannedRoute } from '../../src/logic/types.ts'

// two legs of the same length, the second one takes three times as long
const route: PlannedRoute = {
  distanceMeters: 1372,
  durationSeconds: 240,
  coordinates: [
    [5.0, 52.0],
    [5.01, 52.0],
    [5.02, 52.0],
  ],
  instructions: [
    { text: 'Continue', sign: 0, distanceMeters: 686, durationSeconds: 60, startIndex: 0, endIndex: 1 },
    { text: 'Turn right', sign: 2, distanceMeters: 686, durationSeconds: 180, startIndex: 1, endIndex: 2 },
    { text: 'Arrive', sign: 4, distanceMeters: 0, durationSeconds: 0, startIndex: 2, endIndex: 2 },
  ],
}
const measure = createRouteMeasure(route)

describe('the simulated drive', () => {
  it('starts at the start', () => {
    expect(getMetersAfter(measure, 0)).toBe(0)
    expect(getCoordinateAfter(measure, 0)).toEqual([5.0, 52.0])
  })

  it('drives each step at its own pace', () => {
    expect(getCoordinateAfter(measure, 30)[0]).toBeCloseTo(5.005, 5)
    expect(getCoordinateAfter(measure, 60)[0]).toBeCloseTo(5.01, 5)
    expect(getCoordinateAfter(measure, 150)[0]).toBeCloseTo(5.015, 5)
  })

  it('stays at the end once it is there', () => {
    expect(getCoordinateAfter(measure, 9999)[0]).toBeCloseTo(5.02, 5)
  })
})
