import { VALID_STATUSES, type ValidStatuses } from '../types/ValidStatuses'

interface IndicatorsProps {
  cancel: () => void;
  setElapsed: React.Dispatch<React.SetStateAction<number>>;
  setStatus: React.Dispatch<React.SetStateAction<ValidStatuses>>;
}

const Indicators = (props: IndicatorsProps) => {
  const { cancel, setElapsed, setStatus } = props

  const handleClick = (newStatus: ValidStatuses) => {
    cancel()
    setElapsed(0)
    setStatus(newStatus)
  }
  
  return (
    <div>
      { VALID_STATUSES.map((status) => (
        <button key={status} onClick={() => handleClick(status)}>{status}</button>
      ))}
    </div>
  )
}

export default Indicators
