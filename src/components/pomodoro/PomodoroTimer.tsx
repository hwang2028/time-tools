import { usePomodoro } from '../../hooks/usePomodoro'
import CircularProgress from './CircularProgress'
import SessionLabel from './SessionLabel'
import PomodoroControls from './PomodoroControls'
import PomodoroSettings from './PomodoroSettings'

function PomodoroTimer() {
  const p = usePomodoro()

  const ringColor = p.phase === 'work' ? 'var(--color-work)' : 'var(--color-break)'

  return (
    <div className="flex flex-col items-center gap-5">
      <SessionLabel phase={p.phase} />

      <CircularProgress progress={p.progress} color={ringColor}>
        <span className="text-5xl font-mono tabular-nums font-bold tracking-tight">
          {p.displayTime}
        </span>
      </CircularProgress>

      <div className="text-sm text-text-muted">
        Session {p.completedSessions + 1}
      </div>

      <PomodoroControls
        status={p.status}
        onStart={p.start}
        onPause={p.pause}
        onReset={p.reset}
        onSkip={p.skip}
      />

      <PomodoroSettings
        workMinutes={p.workMinutes}
        breakMinutes={p.breakMinutes}
        longBreakMinutes={p.longBreakMinutes}
        sessionsUntilLongBreak={p.sessionsUntilLongBreak}
        onChange={p.updateSetting}
        disabled={p.status !== 'idle'}
      />
    </div>
  )
}

export default PomodoroTimer
