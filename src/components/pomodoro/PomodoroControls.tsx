import type { PomodoroStatus } from '../../types'

interface Props {
  status: PomodoroStatus
  onStart: () => void
  onPause: () => void
  onReset: () => void
  onSkip: () => void
}

function PomodoroControls({ status, onStart, onPause, onReset, onSkip }: Props) {
  return (
    <div className="flex gap-3 flex-wrap justify-center">
      {status === 'idle' && (
        <Btn onClick={onStart} color="bg-accent text-white">
          Start
        </Btn>
      )}
      {status === 'running' && (
        <>
          <Btn onClick={onPause} color="bg-yellow-500 text-black">
            Pause
          </Btn>
          <Btn onClick={onSkip} color="bg-slate-600 text-white">
            Skip
          </Btn>
        </>
      )}
      {status === 'paused' && (
        <>
          <Btn onClick={onStart} color="bg-accent text-white">
            Resume
          </Btn>
          <Btn onClick={onSkip} color="bg-slate-600 text-white">
            Skip
          </Btn>
          <Btn onClick={onReset} color="bg-slate-700 text-text-muted">
            Reset
          </Btn>
        </>
      )}
    </div>
  )
}

function Btn({
  onClick,
  color,
  children,
}: {
  onClick: () => void
  color: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-6 py-2.5 font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer ${color}`}
    >
      {children}
    </button>
  )
}

export default PomodoroControls
