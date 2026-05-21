export function getTimezones(): string[] {
  return Intl.supportedValuesOf('timeZone')
}

export function formatTime(
  date: Date,
  timezone: string,
): { time: string; date: string; abbr: string } {
  const time = date.toLocaleTimeString('en-US', {
    timeZone: timezone,
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  const dateStr = date.toLocaleDateString('en-US', {
    timeZone: timezone,
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
  const abbr = date
    .toLocaleTimeString('en-US', { timeZone: timezone, timeZoneName: 'short' })
    .split(' ')
    .pop() ?? timezone

  return { time, date: dateStr, abbr }
}

export function calcRemaining(targetISO: string): number {
  return Math.max(0, new Date(targetISO).getTime() - Date.now())
}

export function breakdownMs(ms: number): {
  days: number
  hours: number
  minutes: number
  seconds: number
  totalMs: number
} {
  const totalSeconds = Math.floor(ms / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds, totalMs: ms }
}

export function formatTwoDigits(n: number): string {
  return String(n).padStart(2, '0')
}

export function formatMmSs(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${formatTwoDigits(m)}:${formatTwoDigits(s)}`
}
