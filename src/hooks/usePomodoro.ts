import { useEffect, useRef, useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { formatMmSs } from '../utils/time'
import { playNotification } from '../utils/sound'
import type { PomodoroState, PomodoroPhase, PomodoroStatus } from '../types'

const defaultState: PomodoroState = {
  workMinutes: 25,
  breakMinutes: 5,
  longBreakMinutes: 15,
  sessionsUntilLongBreak: 4,
  phase: 'work',
  status: 'idle',
  remainingSeconds: 25 * 60,
  completedSessions: 0,
  lastTickTimestamp: null,
}

export function usePomodoro() {
  const [state, setState] = useLocalStorage<PomodoroState>('pomodoro', defaultState)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const {
    workMinutes,
    breakMinutes,
    longBreakMinutes,
    sessionsUntilLongBreak,
    phase,
    status,
    remainingSeconds,
    completedSessions,
  } = state

  function clearTimer() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  // catch-up on mount if running
  useEffect(() => {
    if (status === 'running' && state.lastTickTimestamp) {
      const elapsed = Math.floor((Date.now() - state.lastTickTimestamp) / 1000)
      if (elapsed > 0) {
        setState((prev) => {
          const newRemaining = Math.max(0, prev.remainingSeconds - elapsed)
          if (newRemaining === 0) {
            // will be handled by the running effect
            return { ...prev, remainingSeconds: 0, lastTickTimestamp: Date.now() }
          }
          return { ...prev, remainingSeconds: newRemaining, lastTickTimestamp: Date.now() }
        })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const tick = useCallback(() => {
    setState((prev) => {
      if (prev.remainingSeconds <= 1) {
        return prev // will be handled by next effect cycle
      }
      return { ...prev, remainingSeconds: prev.remainingSeconds - 1, lastTickTimestamp: Date.now() }
    })
  }, [setState])

  // handle phase transition when remaining reaches 0
  useEffect(() => {
    if (status !== 'running') return
    if (remainingSeconds > 0) return

    playNotification()

    setState((prev) => {
      if (prev.phase === 'work') {
        const newCompleted = prev.completedSessions + 1
        const isLongBreak = newCompleted % prev.sessionsUntilLongBreak === 0
        const breakSecs = isLongBreak
          ? prev.longBreakMinutes * 60
          : prev.breakMinutes * 60
        return {
          ...prev,
          phase: 'break' as PomodoroPhase,
          remainingSeconds: breakSecs,
          completedSessions: newCompleted,
          lastTickTimestamp: Date.now(),
        }
      } else {
        return {
          ...prev,
          phase: 'work' as PomodoroPhase,
          remainingSeconds: prev.workMinutes * 60,
          lastTickTimestamp: Date.now(),
        }
      }
    })
  }, [remainingSeconds, status, setState])

  // manage interval based on status
  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = setInterval(tick, 1000)
    } else {
      clearTimer()
    }
    return clearTimer
  }, [status, tick])

  function start() {
    setState((prev) => ({
      ...prev,
      status: 'running' as PomodoroStatus,
      lastTickTimestamp: Date.now(),
    }))
  }

  function pause() {
    setState((prev) => ({ ...prev, status: 'paused' as PomodoroStatus }))
  }

  function reset() {
    clearTimer()
    setState((prev) => ({
      ...prev,
      phase: 'work' as PomodoroPhase,
      status: 'idle' as PomodoroStatus,
      remainingSeconds: prev.workMinutes * 60,
      lastTickTimestamp: null,
    }))
  }

  function skip() {
    clearTimer()
    setState((prev) => {
      if (prev.phase === 'work') {
        const newCompleted = prev.completedSessions + 1
        const isLongBreak = newCompleted % prev.sessionsUntilLongBreak === 0
        const breakSecs = isLongBreak
          ? prev.longBreakMinutes * 60
          : prev.breakMinutes * 60
        return {
          ...prev,
          phase: 'break' as PomodoroPhase,
          remainingSeconds: breakSecs,
          completedSessions: newCompleted,
          status: 'idle' as PomodoroStatus,
          lastTickTimestamp: null,
        }
      } else {
        return {
          ...prev,
          phase: 'work' as PomodoroPhase,
          remainingSeconds: prev.workMinutes * 60,
          status: 'idle' as PomodoroStatus,
          lastTickTimestamp: null,
        }
      }
    })
  }

  function updateSetting(key: string, value: number) {
    setState((prev) => {
      const updated = { ...prev, [key]: value }
      if (prev.status === 'idle' && prev.phase === 'work' && key === 'workMinutes') {
        updated.remainingSeconds = value * 60
      }
      if (prev.status === 'idle' && prev.phase === 'break' && key === 'breakMinutes') {
        updated.remainingSeconds = value * 60
      }
      return updated
    })
  }

  // progress: for work, it's remaining/total work; for break, remaining/total break
  const totalSeconds =
    phase === 'work'
      ? workMinutes * 60
      : (completedSessions % sessionsUntilLongBreak === 0 && completedSessions > 0)
        ? longBreakMinutes * 60
        : breakMinutes * 60

  const progress = totalSeconds > 0
    ? Math.max(0, Math.min(100, (remainingSeconds / totalSeconds) * 100))
    : 0

  return {
    phase,
    status,
    remainingSeconds,
    displayTime: formatMmSs(remainingSeconds),
    progress,
    completedSessions,
    workMinutes,
    breakMinutes,
    longBreakMinutes,
    sessionsUntilLongBreak,
    updateSetting,
    start,
    pause,
    reset,
    skip,
  }
}
