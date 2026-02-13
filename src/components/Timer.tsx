import { type ValidStatuses } from '../types/ValidStatuses'

interface TimerProps {
  durations: Record<string, number>;
  elapsed: number;
  setElapsed: React.Dispatch<React.SetStateAction<number>>;
  isRunning: boolean;
  setIsRunning: React.Dispatch<React.SetStateAction<boolean>>;
  status: ValidStatuses;
  setStatus: React.Dispatch<React.SetStateAction<ValidStatuses>>;
}

const Timer = (props: TimerProps) => {
  const { durations, timeout, elapsed, setElapsed, isRunning, setIsRunning, status, setStatus } = props
  
  const formatDisplay = (elapsed: number) => {
    const remaining = durations[status] - elapsed
    const minutes = Math.floor(remaining / 60).toString().padStart(2, '0')
    const seconds = Math.ceil(remaining % 60).toString().slice(-2).padStart(2, '0')

    return `${minutes}:${seconds === '60' ? '00' : seconds}`
  }
  
  return (
    <>
      <p>{/*formatDisplay(elapsed)*/}</p>
      <button onClick={ () => {
        clearTimeout(timeout.current)
        setIsRunning(!isRunning)
      }}>
        {isRunning ? 'Stop' : 'Start'}
      </button>
    </>
  )
}

export default Timer
