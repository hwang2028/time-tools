export interface Clock {
  id: string
  timezone: string
  label: string
}

export type CountdownStatus = 'idle' | 'running' | 'paused' | 'completed'

export interface CountdownState {
  targetISO: string | null
  label: string
  status: CountdownStatus
}

export type PomodoroPhase = 'work' | 'break'
export type PomodoroStatus = 'idle' | 'running' | 'paused'

export interface PomodoroState {
  workMinutes: number
  breakMinutes: number
  longBreakMinutes: number
  sessionsUntilLongBreak: number
  phase: PomodoroPhase
  status: PomodoroStatus
  remainingSeconds: number
  completedSessions: number
  lastTickTimestamp: number | null
}
