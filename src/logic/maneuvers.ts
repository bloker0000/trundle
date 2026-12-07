// the turn signs graphhopper puts on each instruction
const Sign = {
  uTurnUnknown: -98,
  uTurnLeft: -8,
  keepLeft: -7,
  leaveRoundabout: -6,
  sharpLeft: -3,
  left: -2,
  slightLeft: -1,
  straight: 0,
  slightRight: 1,
  right: 2,
  sharpRight: 3,
  finish: 4,
  waypoint: 5,
  roundabout: 6,
  keepRight: 7,
  uTurnRight: 8,
} as const

export type ManeuverKind =
  'straight' | 'slight-left' | 'slight-right' | 'left' | 'right' | 'u-turn' | 'roundabout' | 'arrive'

const kindBySign = new Map<number, ManeuverKind>([
  [Sign.uTurnUnknown, 'u-turn'],
  [Sign.uTurnLeft, 'u-turn'],
  [Sign.uTurnRight, 'u-turn'],
  [Sign.keepLeft, 'slight-left'],
  [Sign.slightLeft, 'slight-left'],
  [Sign.keepRight, 'slight-right'],
  [Sign.slightRight, 'slight-right'],
  [Sign.left, 'left'],
  [Sign.sharpLeft, 'left'],
  [Sign.right, 'right'],
  [Sign.sharpRight, 'right'],
  [Sign.roundabout, 'roundabout'],
  [Sign.leaveRoundabout, 'roundabout'],
  [Sign.finish, 'arrive'],
  [Sign.waypoint, 'arrive'],
])

export function getManeuverKind(sign: number): ManeuverKind {
  return kindBySign.get(sign) ?? 'straight'
}
