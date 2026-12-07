import { useEffect } from 'react'

// keeps the screen on while you drive, a web app loses the gps once the screen turns off
export function useWakeLock(isActive: boolean) {
  useEffect(() => {
    if (!isActive || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | null = null
    let isStopped = false

    async function requestLock() {
      try {
        lock = await navigator.wakeLock.request('screen')
        if (isStopped) void lock.release()
      } catch {
        lock = null
      }
    }

    // the browser drops the lock when the page is hidden, so ask again when it comes back
    function handleVisibilityChange() {
      if (document.visibilityState === 'visible') void requestLock()
    }

    void requestLock()
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      isStopped = true
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      void lock?.release()
    }
  }, [isActive])
}
