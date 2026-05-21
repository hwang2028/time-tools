import { useCountdown } from '../../hooks/useCountdown'
import TimerDigits from './TimerDigits'
import ProgressRing from './ProgressRing'
import TargetPicker from './TargetPicker'

function CountdownTimer() {
  const c = useCountdown()

  if (!c.targetISO) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-6 text-center">Set a Countdown</h2>
        <TargetPicker onSet={c.setTarget} />
      </div>
    )
  }

  const isRunning = c.status === 'running'

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-xl font-semibold">{c.label}</h2>

      <ProgressRing progress={c.progress} />

      <TimerDigits
        days={c.days}
        hours={c.hours}
        minutes={c.minutes}
        seconds={c.seconds}
        running={isRunning}
      />

      <div className="text-sm text-text-muted">
        {new Date(c.targetISO).toLocaleString('en-US', {
          dateStyle: 'long',
          timeStyle: 'short',
        })}
      </div>

      <div className="flex gap-3">
        {c.status === 'idle' && (
          <button
            type="button"
            onClick={c.start}
            className="px-8 py-2.5 bg-accent text-white font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
          >
            Start
          </button>
        )}
        {c.status === 'running' && (
          <button
            type="button"
            onClick={c.pause}
            className="px-8 py-2.5 bg-yellow-500 text-black font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
          >
            Pause
          </button>
        )}
        {c.status === 'paused' && (
          <>
            <button
              type="button"
              onClick={c.start}
              className="px-8 py-2.5 bg-accent text-white font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={c.reset}
              className="px-8 py-2.5 bg-slate-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
              Reset
            </button>
          </>
        )}
        {c.status === 'completed' && (
          <>
            <div className="text-lg font-bold text-break">Time's up!</div>
            <button
              type="button"
              onClick={c.reset}
              className="px-8 py-2.5 bg-accent text-white font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
              New Countdown
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default CountdownTimer
