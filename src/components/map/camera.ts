import { easeInOutSine } from '../../logic/motion.ts'

// the whole map, without room kept for panels
export const NO_PADDING = { top: 0, bottom: 0, left: 0, right: 0 }

// every flight goes at this speed, so a street away is quick and the whole map takes longer.
// no maxDuration: maplibre doesnt cap a longer flight at that, it skips the animation
export const FLIGHT = { speed: 2, curve: 1.42, easing: easeInOutSine }
