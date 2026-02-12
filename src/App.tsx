import { useEffect, useRef, useState } from 'react'
import { type ValidStatuses } from './types/ValidStatuses'
import Timer from './components/Timer'
import Indicators from './components/Indicators'
import {
  play,
  pause,
  stop,
  selectStatus,
} from './store/pomodoroSlice'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'

function App() {
  //  const [status, setStatus] = useState<ValidStatuses>('pomodoro')
  const [elapsed, setElapsed] = useState(0)
  const [referenceTime, setReferenceTime] = useState(Date.now())
  const [isRunning, setIsRunning] = useState(false)
  const timeout = useRef<number | undefined>(undefined)
  const laps = useRef(0)
  const dispatch = useDispatch()
  const status = useSelector(selectStatus)
  const durations = {
    pomodoro: 25 * 60,
    short: 5 * 60,
    long: 15 * 60,
  }

  const cancel = () => {
    if (timeout.current) {
      clearTimeout(timeout.current)
    }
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
      
      timeout.current = setTimeout(countdown, 1000)
    }
  }, [isRunning, elapsed, timeout])

    /*
  useEffect(() => {
    if (Math.trunc(elapsed) == durations[status]) {
      let nextStatus: ValidStatuses

      if (status === 'short' || status === 'long') {
        nextStatus = 'pomodoro'
        laps.current++
      } else if (laps.current === 3) {
        nextStatus = 'long'
        laps.current = 0
      } else {
        nextStatus = 'short'
      }

      setStatus(nextStatus)
      setElapsed(0)
    }
  }, [elapsed, setElapsed, status, setStatus])
     */

  return (
    <>
      <p>{`Status: ${status}`}</p>
      <Timer
        durations={durations}
        timeout={timeout}
        elapsed={elapsed}
        setElapsed={setElapsed}
        isRunning={isRunning}
        setIsRunning={setIsRunning}
        //        status={status}
        //setStatus={setStatus}
      />
      <div>
        { status === 'stopped' ? (
          <button
	    onClick={() => { dispatch(play()) }}
          >
            Play
          </button>
        ) : (
          <button
            onClick={() => { dispatch(stop()) }}
          >
            Stop
          </button>
        )}
      </div>
      <Indicators
        cancel={cancel}
        setElapsed={setElapsed}
        //        setStatus={setStatus}
      />
    </>
  )
}

export default App
