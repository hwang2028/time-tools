import type { PomodoroPhase } from '../../types'

function SessionLabel({ phase }: { phase: PomodoroPhase }) {
  return (
    <div
      className={`text-lg font-semibold px-4 py-1 rounded-full inline-block ${
        phase === 'work'
          ? 'bg-red-500/20 text-red-400'
          : 'bg-green-500/20 text-green-400'
      }`}
    >
      {phase === 'work' ? 'Focus Time' : 'Break Time'}
    </div>
  )
}

export default SessionLabel
