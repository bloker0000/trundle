import { describe, expect, it } from 'vitest'
import { getCatchUpView, type CameraView, type FollowedPoint } from '../../src/logic/catch-up.ts'

const from: CameraView = {
  center: [5.06, 52.1],
  bearing: 0,
  zoom: 10,
  pitch: 0,
  padding: { top: 120, bottom: 200, left: 28, right: 90 },
}
const goal = { zoom: 16, pitch: 45, padding: { top: 300, bottom: 0, left: 0, right: 0 } }
const pointThen: FollowedPoint = { coordinate: [5.12, 52.09], bearingDegrees: 20 }
const pointNow: FollowedPoint = { coordinate: [5.121, 52.091], bearingDegrees: 30 }

describe('getCatchUpView', () => {
  it('leaves from where the camera was', () => {
    const view = getCatchUpView({ from, pointThen, pointNow: pointThen, goal }, 0)
    expect(view.center[0]).toBeCloseTo(from.center[0], 10)
    expect(view.center[1]).toBeCloseTo(from.center[1], 10)
    expect(view).toMatchObject({ bearing: 0, zoom: 10, pitch: 0, padding: from.padding })
  })

  it('ends on the point, also when that moved on', () => {
    const view = getCatchUpView({ from, pointThen, pointNow, goal }, 1)
    expect(view).toEqual({ center: pointNow.coordinate, bearing: 30, ...goal })
  })

  it('never moves the point further away on the screen while it zooms in', () => {
    const shares = Array.from({ length: 21 }, (_, step) => step / 20)
    const gaps = shares.map((share) => {
      const { center, zoom } = getCatchUpView({ from, pointThen, pointNow: pointThen, goal }, share)
      return Math.abs(center[0] - pointThen.coordinate[0]) * 2 ** zoom
    })
    gaps.slice(1).forEach((gap, index) => expect(gap).toBeLessThan(gaps[index]))
  })

  it('turns the short way round, through north', () => {
    const view = getCatchUpView(
      { from: { ...from, bearing: -10 }, pointThen: { ...pointThen, bearingDegrees: 350 }, pointNow: pointThen, goal },
      0,
    )
    expect(view.bearing).toBe(20)
  })
})
