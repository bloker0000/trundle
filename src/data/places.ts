import type { Place } from '../logic/places.ts'

export type PlaceKind = 'castle' | 'palace' | 'fort' | 'town-hall' | 'square'
export type DemoPlace = Place & { kind: PlaceKind }

// the places with recorded routes. a coordinate is also the name of its file in public/recorded/routes,
// so changing one means recording again
export const places: DemoPlace[] = [
  { label: 'Janskerkhof, Utrecht', kind: 'square', coordinate: [5.122255, 52.093029] },
  { label: 'Slot Zuylen, Oud-Zuilen', kind: 'castle', coordinate: [5.073096, 52.127171] },
  { label: 'De Haar Castle, Haarzuilens', kind: 'castle', coordinate: [4.984137, 52.120076] },
  { label: 'Fort bij Rhijnauwen, Bunnik', kind: 'fort', coordinate: [5.1757, 52.075044] },
  { label: 'Slot Zeist, Zeist', kind: 'palace', coordinate: [5.234354, 52.078855] },
  { label: 'Castle tower, IJsselstein', kind: 'castle', coordinate: [5.042316, 52.020854] },
  { label: 'Woerden Castle, Woerden', kind: 'castle', coordinate: [4.887903, 52.085091] },
  { label: 'Hilversum Town Hall, Hilversum', kind: 'town-hall', coordinate: [5.169205, 52.229402] },
  { label: 'Soestdijk Palace, Baarn', kind: 'palace', coordinate: [5.279256, 52.193403] },
  { label: 'Hof, Amersfoort', kind: 'square', coordinate: [5.390219, 52.156518] },
  { label: 'Huis Doorn, Doorn', kind: 'palace', coordinate: [5.338566, 52.03143] },
  { label: 'Markt, Wijk bij Duurstede', kind: 'square', coordinate: [5.345406, 51.97279] },
]

// where the car stands when you open the app
export const firstPlace = places[0]
