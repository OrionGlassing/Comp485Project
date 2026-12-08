import { useEffect, useState } from 'react'

// Counts down from `seconds` once mounted, then calls onDone. Returns whole seconds left.
export function useCountdown(seconds: number, onDone: () => void) {
  const [left, setLeft] = useState(seconds)

  useEffect(() => {
    const end = Date.now() + seconds * 1000
    const timer = setInterval(() => {
      const remaining = Math.ceil((end - Date.now()) / 1000)
      if (remaining <= 0) {
        clearInterval(timer)
        onDone()
      } else {
        setLeft(remaining)
      }
    }, 250)
    return () => clearInterval(timer)
  }, [seconds, onDone])

  return left
}
