import { useEffect, useRef, useState } from 'react'
import Timer from './components/Timer'
import { type ValidStatuses } from './types/ValidStatuses'
import './App.css'

function App() {
  const [status, setStatus] = useState<ValidStatuses>('pomodoro')
  const [elapsed, setElapsed] = useState(0)
  const [referenceTime, setReferenceTime] = useState(Date.now())
  const [isRunning, setIsRunning] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)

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
      
      timeout.current = setTimeout(countdown, 800)
    }
  }, [isRunning, elapsed, timeout])

  return (
    <>
      <Timer
        durations={durations}
        timeout={timeout}
        elapsed={elapsed}
        setElapsed={setElapsed}
        isRunning={isRunning}
        setIsRunning={setIsRunning}
        status={status}
        setStatus={setStatus}
      />
      <button onClick={ () => {
        clearTimeout(timeout.current)

        if (!isRunning) {
          setIsRunning(true)
          setReferenceTime(Date.now())
        } else {
          setIsRunning(false)
        }
      }}>
        Pause
      </button>
    </>
  )
}

export default App
