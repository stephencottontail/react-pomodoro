import {
  POMODORO_STAGES,
  toPomodoro,
  toShort,
  toLong
} from '../store/pomodoroSlice'
import { useDispatch } from 'react-redux'

const Indicators = () => {
  const dispatch = useDispatch()
  const actionMap = {
    pomodoro: toPomodoro,
    short: toShort,
    long: toLong
  }
  const buttonMap = {
    pomodoro: 'Pomodoro',
    short: 'Short Break',
    long: 'Long Break'
  }
  
  return (
    <div>
      { POMODORO_STAGES.map((stage) => (
        <button key={stage} onClick={() => dispatch(actionMap[stage]())}>{buttonMap[stage]}</button>
      ))}
    </div>
  )
}

export default Indicators
