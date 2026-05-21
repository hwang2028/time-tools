import { useState, useEffect, useRef, useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { calcRemaining, breakdownMs } from '../utils/time'
import { playNotification } from '../utils/sound'
import type { CountdownState } from '../types'

const defaultState: CountdownState = {
  targetISO: null,
  label: '',
  status: 'idle',
}

export function useCountdown() {
  const [state, setState] = useLocalStorage<CountdownState>('countdown', defaultState)
  const originalDurationRef = useRef<number>(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const [remainingMs, setRemainingMs] = useState(0)

  const targetISO = state.targetISO
  const { status, label } = state

  function clearTimer() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const tick = useCallback(() => {
    if (!targetISO) return
    const remaining = calcRemaining(targetISO)
    setRemainingMs(remaining)
    if (remaining <= 0) {
      clearTimer()
      playNotification()
      setState((prev) => ({ ...prev, status: 'completed' }))
    }
  }, [targetISO, setState])

  // recalculate remaining on mount / target change
  useEffect(() => {
    if (targetISO) {
      setRemainingMs(calcRemaining(targetISO))
    }
  }, [targetISO])

  // handle running state
  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = setInterval(tick, 100)
    } else {
      clearTimer()
    }
    return clearTimer
  }, [status, tick])

  function setTarget(iso: string, lbl: string) {
    originalDurationRef.current = new Date(iso).getTime() - Date.now()
    setRemainingMs(Math.max(0, originalDurationRef.current))
    setState({ targetISO: iso, label: lbl, status: 'idle' })
  }

  function start() {
    if (!targetISO) return
    originalDurationRef.current = new Date(targetISO).getTime() - Date.now()
    setState((prev) => ({ ...prev, status: 'running' }))
  }

  function pause() {
    setState((prev) => ({ ...prev, status: 'paused' }))
  }

  function reset() {
    clearTimer()
    setRemainingMs(0)
    setState(defaultState)
  }

  const progress =
    originalDurationRef.current > 0
      ? Math.max(0, Math.min(100, (remainingMs / originalDurationRef.current) * 100))
      : 0

  const breakdown = breakdownMs(remainingMs)

  return {
    targetISO,
    label,
    status,
    remainingMs,
    ...breakdown,
    progress,
    setTarget,
    start,
    pause,
    reset,
  }
}
