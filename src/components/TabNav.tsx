type Tab = 'clocks' | 'countdown' | 'pomodoro'

const tabs: { key: Tab; label: string; short: string }[] = [
  { key: 'clocks', label: 'World Clocks', short: 'Clocks' },
  { key: 'countdown', label: 'Countdown', short: 'Countdown' },
  { key: 'pomodoro', label: 'Pomodoro', short: 'Pomodoro' },
]

function TabNav({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav className="flex justify-center gap-1 p-1.5 bg-surface rounded-lg mx-4 mt-4 max-w-sm w-full self-center">
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
            active === t.key
              ? 'bg-accent text-white'
              : 'text-text-muted hover:text-text hover:bg-surface-alt'
          }`}
        >
          <span className="hidden sm:inline">{t.label}</span>
          <span className="sm:hidden">{t.short}</span>
        </button>
      ))}
    </nav>
  )
}

export default TabNav
