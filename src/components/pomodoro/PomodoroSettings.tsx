interface Props {
  workMinutes: number
  breakMinutes: number
  longBreakMinutes: number
  sessionsUntilLongBreak: number
  onChange: (key: string, value: number) => void
  disabled: boolean
}

function PomodoroSettings({
  workMinutes,
  breakMinutes,
  longBreakMinutes,
  sessionsUntilLongBreak,
  onChange,
  disabled,
}: Props) {
  return (
    <details className="mt-6 w-full max-w-xs">
      <summary className="text-sm text-text-muted cursor-pointer hover:text-text transition-colors text-center">
        Settings
      </summary>
      <div className="mt-3 space-y-3 bg-surface rounded-lg p-4">
        <SettingRow label="Work (min)" value={workMinutes} onChange={(v) => onChange('workMinutes', v)} disabled={disabled} />
        <SettingRow label="Break (min)" value={breakMinutes} onChange={(v) => onChange('breakMinutes', v)} disabled={disabled} />
        <SettingRow label="Long break (min)" value={longBreakMinutes} onChange={(v) => onChange('longBreakMinutes', v)} disabled={disabled} />
        <SettingRow label="Long break every" value={sessionsUntilLongBreak} onChange={(v) => onChange('sessionsUntilLongBreak', v)} disabled={disabled} suffix="sessions" />
      </div>
    </details>
  )
}

function SettingRow({
  label,
  value,
  onChange,
  disabled,
  suffix,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  disabled: boolean
  suffix?: string
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-text-muted">{label}</span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onChange(Math.max(1, value - 1))}
          className="w-7 h-7 rounded bg-surface-alt text-text-muted hover:text-text cursor-pointer disabled:opacity-30"
          disabled={disabled}
        >
          -
        </button>
        <span className="w-8 text-center text-sm tabular-nums">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(60, value + 1))}
          className="w-7 h-7 rounded bg-surface-alt text-text-muted hover:text-text cursor-pointer disabled:opacity-30"
          disabled={disabled}
        >
          +
        </button>
        {suffix && <span className="text-xs text-text-muted ml-1">{suffix}</span>}
      </div>
    </div>
  )
}

export default PomodoroSettings
