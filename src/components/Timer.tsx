import { type ValidStatuses } from '../types/ValidStatuses'

interface TimerProps {
  state: ValidStatuses;
  setState: React.Dispatch<React.SetStateAction<ValidStatuses>>;
}

const Timer = (props: TimerProps) => {
  const { state, setState } = props

  return (
    <>
      <p>{state}</p>
      <button onClick={ () => {
	if (state !== 'paused') {
	  setState('paused')
	} else {
	  setState('pomodoro')
	}
      }}>
	{state === 'pomodoro' ? 'Stop' : 'Start'}
      </button>
    </>
  )
}

export default Timer
