import { useState } from 'react'
import Header from './components/Header'
import TabNav from './components/TabNav'
import WorldClocks from './components/world-clocks/WorldClocks'
import CountdownTimer from './components/countdown/CountdownTimer'
import PomodoroTimer from './components/pomodoro/PomodoroTimer'

type Tab = 'clocks' | 'countdown' | 'pomodoro'

function App() {
  const [tab, setTab] = useState<Tab>('clocks')

  return (
    <div className="min-h-dvh flex flex-col">
      <Header />
      <TabNav active={tab} onChange={setTab} />
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
        {tab === 'clocks' && <WorldClocks />}
        {tab === 'countdown' && <CountdownTimer />}
        {tab === 'pomodoro' && <PomodoroTimer />}
      </main>
    </div>
  )
}

export default App
