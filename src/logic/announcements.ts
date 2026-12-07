import type { RouteProgress } from './route-progress.ts'

// a first warning some way before the turn, and the turn itself right before it
const EARLY_WARNING_METERS = 300
const TURN_NOW_METERS = 60
const ROUND_EARLY_DISTANCE_TO = 50

export type Announcement = {
  // a new key means a new thing to say, the same key is never said twice
  key: string
  text: string
}

function lowerFirstLetter(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1)
}

export function getAnnouncement(progress: RouteProgress): Announcement | null {
  if (progress.hasArrived) return { key: 'arrived', text: 'You have arrived.' }
  const { nextInstruction, nextInstructionIndex, metersToNextInstruction } = progress
  if (!nextInstruction) return null
  if (metersToNextInstruction <= TURN_NOW_METERS) {
    return { key: `${nextInstructionIndex}-now`, text: nextInstruction.text }
  }
  if (metersToNextInstruction <= EARLY_WARNING_METERS) {
    const meters = Math.round(metersToNextInstruction / ROUND_EARLY_DISTANCE_TO) * ROUND_EARLY_DISTANCE_TO
    return {
      key: `${nextInstructionIndex}-early`,
      text: `In ${meters} meters, ${lowerFirstLetter(nextInstruction.text)}`,
    }
  }
  return null
}
