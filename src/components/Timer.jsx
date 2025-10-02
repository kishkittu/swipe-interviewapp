import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setTimeRemaining } from '../store/interviewSlice'

const Timer = ({ onTimeUp }) => {
  const dispatch = useDispatch()
  const { timeRemaining, isActive, isPaused } = useSelector(state => state.interview)

  useEffect(() => {
    if (!isActive || isPaused || timeRemaining <= 0) return

    const timer = setInterval(() => {
      dispatch(setTimeRemaining(timeRemaining - 1))
      
      if (timeRemaining <= 1) {
        onTimeUp()
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [timeRemaining, isActive, isPaused, dispatch, onTimeUp])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getTimerColor = () => {
    if (timeRemaining <= 10) return '#ff4d4f'
    if (timeRemaining <= 30) return '#fa8c16'
    return '#52c41a'
  }

  return (
    <div className="timer" style={{ color: getTimerColor() }}>
      Time: {formatTime(timeRemaining)}
    </div>
  )
}

export default Timer