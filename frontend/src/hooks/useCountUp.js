import { useEffect, useState } from 'react'

export function useCountUp(target, duration = 900, enabled = true) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!enabled) return undefined

    const end = Number(target) || 0
    if (end === 0) {
      setValue(0)
      return undefined
    }

    let startTime = null
    let frame = null

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.round(end * eased))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, duration, enabled])

  return value
}
