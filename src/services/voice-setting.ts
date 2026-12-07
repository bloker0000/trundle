const STORAGE_KEY = 'trundle.voice'
const listeners = new Set<() => void>()

// off until you turn it on, a website that starts talking by itself is a bad surprise.
// storage can be blocked, for example in a private window, then it just starts off
function readStoredSetting(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

let isVoiceOn = readStoredSetting()

export function subscribeToVoiceSetting(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getVoiceSetting(): boolean {
  return isVoiceOn
}

export function setVoiceSetting(next: boolean) {
  isVoiceOn = next
  try {
    localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off')
  } catch {
    // the setting then only lasts until the page closes
  }
  listeners.forEach((listener) => listener())
}
