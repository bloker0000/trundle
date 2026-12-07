import type { LayerSpecification, StyleSpecification } from 'maplibre-gl'
import { readColor } from '../styles/read-color.ts'

// free openstreetmap map without a key. if it ever stops, point this at another style with the same layer names
const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty'

// the 3d buildings hide the road in the tilted view while driving, the shaded relief only shows far out,
// and the pink and yellow of hospitals and schools shout louder than the route
const HIDDEN_LAYERS = /^(building-3d|natural_earth|landuse_(hospital|school)|poi_r(20|7|1)|highway-shield)/

// the map in the colors of trundle. first match wins, so motorways come before the other roads:
// they fade into the ground, a microcar cant use them anyway
const lineColors: [pattern: RegExp, color: string][] = [
  [/motorway.*casing/, 'map-motorway-edge'],
  [/motorway/, 'map-motorway'],
  [/(tunnel|road|bridge)_.*casing/, 'map-road-edge'],
  [/(tunnel|road|bridge)_(link|secondary_tertiary|trunk_primary)$/, 'map-main-road'],
  [/(tunnel|road|bridge)_(minor|street|service_track|path_pedestrian)$/, 'map-road'],
  [/^waterway/, 'map-water'],
]
const fillColors: [pattern: RegExp, color: string][] = [
  [/^water$/, 'map-water'],
  [/^(park|landcover_(wood|grass)|landuse_(pitch|track|cemetery))$/, 'map-green'],
  [/^landuse_residential$/, 'map-town'],
  [/^building$/, 'map-building'],
]

function findColor(colors: [pattern: RegExp, color: string][], layerId: string): string | null {
  const match = colors.find(([pattern]) => pattern.test(layerId))
  return match ? readColor(match[1]) : null
}

function paintLayer(layer: LayerSpecification): LayerSpecification {
  if (layer.type === 'background') {
    return { ...layer, paint: { ...layer.paint, 'background-color': readColor('map-ground') } }
  }
  if (layer.type === 'line') {
    const color = findColor(lineColors, layer.id)
    return color ? { ...layer, paint: { ...layer.paint, 'line-color': color } } : layer
  }
  if (layer.type === 'fill') {
    const color = findColor(fillColors, layer.id)
    if (!color) return layer
    return { ...layer, paint: { ...layer.paint, 'fill-color': color, 'fill-outline-color': color } }
  }
  return layer
}

export async function fetchMapStyle(signal?: AbortSignal): Promise<StyleSpecification> {
  const response = await fetch(MAP_STYLE_URL, { signal })
  if (!response.ok) throw new Error(`map style answered ${response.status}`)
  const style = (await response.json()) as StyleSpecification
  return { ...style, layers: style.layers.filter(({ id }) => !HIDDEN_LAYERS.test(id)).map(paintLayer) }
}
