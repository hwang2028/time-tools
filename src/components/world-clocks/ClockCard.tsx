import { formatTime } from '../../utils/time'
import type { Clock } from '../../types'

interface Props {
  clock: Clock
  now: Date
  onRemove: (id: string) => void
}

function ClockCard({ clock, now, onRemove }: Props) {
  const { time, date, abbr } = formatTime(now, clock.timezone)

  return (
    <div className="bg-surface rounded-xl p-5 relative group hover:bg-surface-alt transition-colors">
      <button
        type="button"
        onClick={() => onRemove(clock.id)}
        className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full bg-slate-700 text-text-muted hover:bg-red-500 hover:text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
        aria-label={`Remove ${clock.label}`}
      >
        &times;
      </button>
      <div className="text-4xl font-mono tabular-nums tracking-tight mb-1">{time}</div>
      <div className="text-text-muted text-sm">{date}</div>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-xs px-2 py-0.5 bg-accent/20 text-accent rounded font-medium">
          {abbr}
        </span>
        <span className="text-sm text-text-muted">{clock.label}</span>
      </div>
    </div>
  )
}

export default ClockCard
