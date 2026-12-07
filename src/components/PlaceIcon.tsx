import { Castle, Crown, Landmark, Shield, Store, type LucideIcon } from 'lucide-react'
import type { PlaceKind } from '../data/places.ts'

const iconByKind: Record<PlaceKind, LucideIcon> = {
  castle: Castle,
  palace: Crown,
  fort: Shield,
  'town-hall': Landmark,
  square: Store,
}

export function PlaceIcon({ kind }: { kind: PlaceKind }) {
  const Icon = iconByKind[kind]
  return <Icon aria-hidden="true" />
}
