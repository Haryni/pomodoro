import React, { useState, useEffect, useRef } from 'react'

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export default function App() {
  const DEFAULT_SECONDS = 25 * 60
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_SECONDS)
  const [running, setRunning] = useState(false)
  const [paused, setPaused] = useState(false)
  const intervalRef = useRef(null)

  // Background image from public/
  const background = '/cute pomodoro pic 4.png'

  useEffect(() => {
    if (running && !paused) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            return 0
          }
          return s - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, paused])

  function handleStart() {
    if (secondsLeft === 0) setSecondsLeft(DEFAULT_SECONDS)
    setPaused(false)
    setRunning(true)
  }
  function handlePause() {
    setPaused(true)
  }
  function handlePlay() {
    if (secondsLeft === 0) setSecondsLeft(DEFAULT_SECONDS)
    setPaused(false)
    setRunning(true)
  }
  function handleReset() {
    clearInterval(intervalRef.current)
    setRunning(false)
    setPaused(false)
    setSecondsLeft(DEFAULT_SECONDS)
  }
  function handleStop() {
    clearInterval(intervalRef.current)
    setRunning(false)
    setPaused(false)
    setSecondsLeft(DEFAULT_SECONDS)
  }

  const percent = 1 - secondsLeft / DEFAULT_SECONDS

  return (
    <div className="app" style={{ backgroundImage: `url(${background})` }}>
      <div className="overlay centered">
        <div className="controls-top">
          <button onClick={handleStart} className="btn soft">Start</button>
          <button onClick={() => (paused ? handlePlay() : handlePause())} className="btn soft">{paused ? 'Play' : 'Pause'}</button>
          <button onClick={handleReset} className="btn soft">Reset</button>
          <button onClick={handleStop} className="btn stop">Stop</button>
        </div>

        <div className="timer-large">
          <svg viewBox="0 0 36 36" className="circular-chart">
            <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path className="circle" strokeDasharray={`${percent * 100}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <text x="18" y="20.35" className="timer-text-large">{formatTime(secondsLeft)}</text>
          </svg>
        </div>

      </div>
    </div>
  )
}
