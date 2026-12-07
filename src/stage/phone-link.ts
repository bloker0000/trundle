import type { PhoneStatus, StageCommand } from '../logic/stage-messages.ts'

// the page's side of the conversation with the app in the phone

let phoneWindow: Window | null = null
let status: PhoneStatus | null = null
const listeners = new Set<() => void>()

function handleMessage({ data, origin, source }: MessageEvent<PhoneStatus>) {
  if (origin !== window.location.origin || source !== phoneWindow || data.type !== 'phone-status') return
  status = data
  listeners.forEach((listener) => listener())
}

export function connectPhone(frame: HTMLIFrameElement | null) {
  phoneWindow = frame?.contentWindow ?? null
}

export function subscribeToPhone(listener: () => void) {
  listeners.add(listener)
  if (listeners.size === 1) window.addEventListener('message', handleMessage)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('message', handleMessage)
  }
}

export function getPhoneStatus(): PhoneStatus | null {
  return status
}

export function sendToPhone(command: StageCommand) {
  phoneWindow?.postMessage(command, window.location.origin)
}
