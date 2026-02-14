interface TimerProps {
  duration: number
  elapsed: number
}

const Timer = (props: TimerProps) => {
  const { duration, elapsed } = props;
  
  const formatDisplay = (elapsed: number) => {
    const remaining = duration - Math.floor(elapsed)
    const minutes = Math.floor(remaining / 60).toString().padStart(2, '0')
    const seconds = Math.floor(remaining % 60).toString().slice(-2).padStart(2, '0')

    return `${minutes}:${seconds === '60' ? '00' : seconds}`
  }
  
  return (
    <div>
      <p>{formatDisplay(elapsed)}</p>
    </div>
  )
}

export default Timer
