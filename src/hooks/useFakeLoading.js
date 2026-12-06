import { useEffect, useState } from 'react'

/** Simulated network latency: true for `ms` after mount and whenever deps change. */
export function useFakeLoading(deps = [], ms = 700) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), ms)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return loading
}
