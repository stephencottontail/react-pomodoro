import { useEffect, useState } from 'react'
import Timer from './components/Timer'
import { type ValidStatuses } from './types/ValidStatuses'
import './App.css'

function App() {
  const [status, setStatus] = useState<ValidStatuses>('pomodoro')
  const [elapsed, setElapsed] = useState(0)
  const [referenceTime, setReferenceTime] = useState(Date.now())
  const [isRunning, setIsRunning] = useState(false)
  
  const durations = {
    pomodoro: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
  }

  /**
   * tldr; timers in JavaScript are goofy
   *
   * @link https://medium.com/@bsalwiczek/building-timer-in-react-its-not-as-simple-as-you-may-think-80e5f2648f9b
   */
  useEffect(() => {
    if (isRunning) {
      const countdown = () => {
        setElapsed(prev => {
          const now = Date.now()
          const interval = (now - referenceTime) / 1000
          setReferenceTime(now)

          return prev + interval
        })
      }
      
      setTimeout(countdown, 800)
    }
  }, [isRunning, elapsed])

  return (
    <>
      <Timer
	durations={durations}
	elapsed={elapsed}
	setElapsed={setElapsed}
	isRunning={isRunning}
	setIsRunning={setIsRunning}
	status={status}
	setStatus={setStatus}
      />
    </>
  )
}

export default App
