import { useSyncExternalStore } from 'react'

const istTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())

const subscribe = (onTick: () => void) => {
  const id = setInterval(onTick, 15_000)
  return () => clearInterval(id)
}

/** Current time in IST. The prerendered HTML shows a placeholder until the page loads. */
export const useIstClock = () => useSyncExternalStore(subscribe, istTime, () => '--:--')
