import { useEffect, useRef, useState } from 'react'
import { type ValidStatuses } from './types/ValidStatuses'
import Timer from './components/Timer'
import Indicators from './components/Indicators'
import {
  play,
  stop,
  tick,
  selectStatus,
  selectStage,
  selectElapsed,
  selectLaps,
} from './store/pomodoroSlice'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'

function App() {
  const [referenceTime, setReferenceTime] = useState(Date.now())
  const [isRunning, setIsRunning] = useState(false)
  const timeout = useRef<number | undefined>(undefined)
  const dispatch = useDispatch()
  const status = useSelector(selectStatus)
  const stage = useSelector(selectStage)
  const elapsed = useSelector(selectElapsed)
  const laps = useSelector(selectLaps)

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
    if (status === 'stopped') {
      return
    }

    let last = Date.now()

    const id = setInterval(() => {
      const now = Date.now()
      const delta = (now - last) / 1000
      last = now

      dispatch(tick(delta))
    }, 1000)

    return () => clearInterval(id)
  }, [status])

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
      <p>{`Stage: ${stage}`}</p>
      <p>{`Elapsed: ${Math.floor(elapsed)}`}</p>
      <p>{`Laps: ${laps}`}</p>
      <Timer
        //        durations={durations}
        timeout={timeout}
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
      <Indicators />
    </>
  )
}

export default App
