const TICK_MILLISECONDS = 1000

// the clock of the phone runs along with a sped up drive, so the arrival time stays the same
let skippedMilliseconds = 0
let now = Date.now()
let timer: ReturnType<typeof setInterval> | undefined
const listeners = new Set<() => void>()

function tick() {
  now = Date.now() + skippedMilliseconds
  listeners.forEach((listener) => listener())
}

// one shared clock that ticks every second while something on screen shows the time
export function subscribeToClock(listener: () => void) {
  listeners.add(listener)
  if (!timer) {
    now = Date.now() + skippedMilliseconds
    timer = setInterval(tick, TICK_MILLISECONDS)
  }
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) {
      clearInterval(timer)
      timer = undefined
    }
  }
}

export function getNow(): number {
  return now
}

export function skipTime(milliseconds: number) {
  skippedMilliseconds += milliseconds
  tick()
}
