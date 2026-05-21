import { useState } from 'react'

interface Props {
  onSet: (iso: string, label: string) => void
}

function TargetPicker({ onSet }: Props) {
  const [label, setLabel] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('00:00')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!date) return
    const iso = new Date(`${date}T${time}:00`).toISOString()
    if (new Date(iso).getTime() <= Date.now()) return
    onSet(iso, label || 'Event')
  }

  // min date is today
  const today = new Date().toLocaleDateString('sv')

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-text-muted mb-1">Event name</label>
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="e.g. New Year, Product Launch..."
          className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm text-text-muted mb-1">Date</label>
          <input
            type="date"
            value={date}
            min={today}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
            className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text focus:outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-accent text-white font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
      >
        Set Countdown
      </button>
    </form>
  )
}

export default TargetPicker
