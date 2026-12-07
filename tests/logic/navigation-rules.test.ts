import { describe, expect, it } from 'vitest'
import { getAnnouncement } from '../../src/logic/announcements.ts'
import { getManeuverKind } from '../../src/logic/maneuvers.ts'
import type { RouteProgress } from '../../src/logic/route-progress.ts'

function progressWith(metersToNextInstruction: number, hasArrived = false): RouteProgress {
  return {
    remainingMeters: 1000,
    remainingSeconds: 90,
    routeBearing: 0,
    nextInstruction: {
      text: 'Turn left onto Kerkweg',
      sign: -2,
      distanceMeters: 200,
      durationSeconds: 20,
      startIndex: 4,
      endIndex: 8,
    },
    nextInstructionIndex: 3,
    metersToNextInstruction,
    hasArrived,
  }
}

describe('getAnnouncement', () => {
  it('stays quiet while the turn is far away', () => {
    expect(getAnnouncement(progressWith(900))).toBeNull()
  })

  it('warns early with the distance rounded to 50 m', () => {
    expect(getAnnouncement(progressWith(262))).toEqual({
      key: '3-early',
      text: 'In 250 meters, turn left onto Kerkweg',
    })
  })

  it('says the turn itself right before it', () => {
    expect(getAnnouncement(progressWith(40))).toEqual({ key: '3-now', text: 'Turn left onto Kerkweg' })
  })

  it('says you arrived', () => {
    expect(getAnnouncement(progressWith(0, true))?.key).toBe('arrived')
  })
})

describe('getManeuverKind', () => {
  it('reads the graphhopper turn signs', () => {
    expect(getManeuverKind(-2)).toBe('left')
    expect(getManeuverKind(2)).toBe('right')
    expect(getManeuverKind(6)).toBe('roundabout')
    expect(getManeuverKind(4)).toBe('arrive')
  })

  it('treats an unknown sign as straight on', () => {
    expect(getManeuverKind(42)).toBe('straight')
  })
})
