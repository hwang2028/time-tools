import { useState, useMemo } from 'react'
import { getTimezones, formatTime } from '../../utils/time'

interface Props {
  onAdd: (tz: string) => void
  usedTimezones: string[]
}

function AddClockForm({ onAdd, usedTimezones }: Props) {
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)

  const allTimezones = useMemo(() => getTimezones(), [])
  const now = useMemo(() => new Date(), [])

  const filtered = useMemo(() => {
    if (!search.trim()) return allTimezones.slice(0, 20)
    const q = search.toLowerCase()
    return allTimezones
      .filter((tz) => tz.toLowerCase().includes(q) && !usedTimezones.includes(tz))
      .slice(0, 30)
  }, [search, allTimezones, usedTimezones])

  function select(tz: string) {
    onAdd(tz)
    setSearch('')
    setOpen(false)
  }

  return (
    <div className="relative mb-6">
      <input
        type="text"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder="Search city or timezone..."
        className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
      />
      {open && filtered.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-surface border border-slate-600 rounded-lg max-h-64 overflow-y-auto shadow-xl">
          {filtered.map((tz) => {
            const { time } = formatTime(now, tz)
            return (
              <li key={tz}>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault()
                    select(tz)
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-surface-alt transition-colors flex justify-between items-center cursor-pointer"
                >
                  <span className="text-sm">
                    {tz.split('/').pop()!.replace(/_/g, ' ')}
                    <span className="text-text-muted text-xs ml-2">{tz}</span>
                  </span>
                  <span className="text-text-muted text-sm tabular-nums">{time}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default AddClockForm
