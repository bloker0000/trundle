import {
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  CornerUpLeft,
  CornerUpRight,
  Flag,
  RotateCcw,
  Undo2,
  type LucideIcon,
} from 'lucide-react'
import { getManeuverKind, type ManeuverKind } from '../logic/maneuvers.ts'

const iconByKind: Record<ManeuverKind, LucideIcon> = {
  straight: ArrowUp,
  'slight-left': ArrowUpLeft,
  'slight-right': ArrowUpRight,
  left: CornerUpLeft,
  right: CornerUpRight,
  'u-turn': Undo2,
  // roundabouts in the netherlands go counterclockwise
  roundabout: RotateCcw,
  arrive: Flag,
}

export function ManeuverIcon({ sign, className }: { sign: number; className?: string }) {
  const Icon = iconByKind[getManeuverKind(sign)]
  return <Icon className={className} aria-hidden="true" />
}
