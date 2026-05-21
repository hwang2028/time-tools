import { useWorldClocks } from '../../hooks/useWorldClocks'
import AddClockForm from './AddClockForm'
import ClockCard from './ClockCard'

function WorldClocks() {
  const { clocks, now, addClock, removeClock } = useWorldClocks()

  return (
    <div>
      <AddClockForm onAdd={addClock} usedTimezones={clocks.map((c) => c.timezone)} />
      {clocks.length === 0 ? (
        <div className="text-center text-text-muted py-16">
          <div className="text-5xl mb-4">&#x1F551;</div>
          <p className="text-lg">No clocks added yet</p>
          <p className="text-sm mt-1">Search for a city above to see its local time</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {clocks.map((c) => (
            <ClockCard key={c.id} clock={c} now={now} onRemove={removeClock} />
          ))}
        </div>
      )}
    </div>
  )
}

export default WorldClocks
