import { describe, expect, it } from 'vitest'
import {
  easeInOutSine,
  easeOutCubic,
  getFollowShare,
  getShortestTurn,
  lerpAngle,
  lerpCoordinate,
} from '../../src/logic/motion.ts'

describe('getShortestTurn', () => {
  it('turns through north when that is shorter', () => {
    expect(getShortestTurn(350, 10)).toBe(20)
    expect(getShortestTurn(10, 350)).toBe(-20)
  })

  it('does not turn when the direction stays the same', () => {
    expect(getShortestTurn(90, 90)).toBe(0)
    expect(getShortestTurn(90, 450)).toBe(0)
  })
})

describe('lerpAngle', () => {
  it('goes halfway the short way round', () => {
    expect(lerpAngle(350, 10, 0.5)).toBe(360)
  })
})

describe('lerpCoordinate', () => {
  it('goes part of the way between two points', () => {
    expect(lerpCoordinate([4, 52], [5, 53], 0.25)).toEqual([4.25, 52.25])
  })
})

describe('easeOutCubic', () => {
  it('starts at 0, ends at 1 and is past the middle halfway', () => {
    expect(easeOutCubic(0)).toBe(0)
    expect(easeOutCubic(1)).toBe(1)
    expect(easeOutCubic(0.5)).toBeGreaterThan(0.5)
  })
})

describe('easeInOutSine', () => {
  it('starts at 0, ends at 1 and is in the middle halfway', () => {
    expect(easeInOutSine(0)).toBe(0)
    expect(easeInOutSine(1)).toBe(1)
    expect(easeInOutSine(0.5)).toBeCloseTo(0.5, 10)
  })

  it('is calm at both ends', () => {
    expect(easeInOutSine(0.1)).toBeLessThan(0.1)
    expect(easeInOutSine(0.9)).toBeGreaterThan(0.9)
  })
})

describe('getFollowShare', () => {
  it('closes the same gap after the same time, in one long frame or two short ones', () => {
    const oneFrame = getFollowShare(32, 120)
    const half = getFollowShare(16, 120)
    const twoFrames = 1 - (1 - half) * (1 - half)
    expect(twoFrames).toBeCloseTo(oneFrame, 10)
  })
})
