import { useState, useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage'
import type { Clock } from '../types'

export function useWorldClocks() {
  const [clocks, setClocks] = useLocalStorage<Clock[]>('world-clocks', [])
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  function addClock(timezone: string) {
    const exists = clocks.find((c) => c.timezone === timezone)
    if (exists) return
    const label = timezone.split('/').pop()!.replace(/_/g, ' ')
    setClocks((prev) => [...prev, { id: crypto.randomUUID(), timezone, label }])
  }

  function removeClock(id: string) {
    setClocks((prev) => prev.filter((c) => c.id !== id))
  }

  return { clocks, now, addClock, removeClock }
}
