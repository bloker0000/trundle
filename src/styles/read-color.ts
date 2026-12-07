// the map paints on a canvas and cant use css variables, so it reads the colors from global.css
export function readColor(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim()
}
