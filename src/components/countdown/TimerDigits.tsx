import { formatTwoDigits } from '../../utils/time'

interface Props {
  days: number
  hours: number
  minutes: number
  seconds: number
  running: boolean
}

function TimerDigits({ days, hours, minutes, seconds, running }: Props) {
  const colonClass = running ? 'animate-pulse' : ''

  return (
    <div className="flex items-center justify-center gap-1 font-mono tabular-nums">
      <DigitBlock value={days} label="D" />
      <span className={`text-2xl text-text-muted mb-4 ${colonClass}`}>:</span>
      <DigitBlock value={hours} label="H" />
      <span className={`text-2xl text-text-muted mb-4 ${colonClass}`}>:</span>
      <DigitBlock value={minutes} label="M" />
      <span className={`text-2xl text-text-muted mb-4 ${colonClass}`}>:</span>
      <DigitBlock value={seconds} label="S" />
    </div>
  )
}

function DigitBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-4xl sm:text-5xl font-bold bg-surface-alt rounded-lg px-3 py-2 min-w-[4.5rem] text-center">
        {formatTwoDigits(value)}
      </span>
      <span className="text-xs text-text-muted mt-1">{label}</span>
    </div>
  )
}

export default TimerDigits
