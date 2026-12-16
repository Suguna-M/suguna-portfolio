import { useEffect, useMemo, useState } from 'react'

export const ease = [0.22, 1, 0.36, 1]

/** Live clock for a given IANA timezone, e.g. "09:41". */
export function useLocalTime(timeZone) {
  const fmt = useMemo(
    () =>
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone,
      }),
    [timeZone],
  )
  const [now, setNow] = useState(() => fmt.format(new Date()))

  useEffect(() => {
    const id = setInterval(() => setNow(fmt.format(new Date())), 15000)
    return () => clearInterval(id)
  }, [fmt])

  return now
}

/** Lock body scroll while `locked` is true. */
export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [locked])
}

export function wrap(min, max, v) {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}
