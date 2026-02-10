import { useState } from 'react'
import Timer from './components/Timer'
import { type ValidStatuses } from './types/ValidStatuses'
import './App.css'

function App() {
  const [state, setState] = useState<ValidStatuses>('paused')
  const [elapsed, setElapsed] = useState(0)
  const durations = {
    pomodoro: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  }

  return (
    <>
      <Timer
	state={state}
	setState={setState}
      />
    </>
  )
}

export default App
