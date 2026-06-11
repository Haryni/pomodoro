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
  const [selectedTheme, setSelectedTheme] = useState(null)
  const [screen, setScreen] = useState('home') // 'home' | 'session'
  const intervalRef = useRef(null)

  const images = [
    '/cute pomodoro pic 1.jpg',
    '/cute pomodoro pic 3.jpg',
    '/cute pomodoro pic 4.jpg',
    '/cute pomodoro pic 4.png',
    '/cute pomodoro pic 6.jpg',
    '/main page.jpg',
  ]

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
    setRunning(true)
    setPaused(false)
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
    <div className="app">
      <div className="overlay">
        <header className="header">
          <h1>🍅 Cute Pomodoro</h1>
          <div className="theme-row">
            <label>Select theme:</label>
            <div className="thumbnails home-thumbs">
              {images.map((img) => (
                <button
                  key={img}
                  className={`thumb ${selectedTheme === img ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedTheme(img)
                  }}
                >
                  <img src={img} alt={img} />
                </button>
              ))}
            </div>
            <div className="launcher">
              {selectedTheme && screen === 'home' && (
                <button
                  className="btn launch"
                  onClick={() => {
                    setScreen('session')
                    setSecondsLeft(DEFAULT_SECONDS)
                    setPaused(false)
                    // auto-start the timer when session begins
                    setRunning(true)
                  }}
                >
                  Start Pomodoro
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="main">
          {screen === 'home' && (
            <div className="home-info">
              <p className="hint">Choose a theme and press <strong>Start Pomodoro</strong> to enter the session page.</p>
            </div>
          )}

          {screen === 'session' && (
            <div className="session-page" style={{ backgroundImage: selectedTheme ? `url(${selectedTheme})` : 'none' }}>
              <button className="back" onClick={() => { setScreen('home'); setRunning(false); }}>{'← Change Theme'}</button>
              <div className="session-hero">
                <div className="timer-top">
                  <div className="time-circle">
                    <svg viewBox="0 0 36 36" className="circular-chart">
                      <path
                        className="circle-bg"
                        d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="circle"
                        strokeDasharray={`${percent * 100}, 100`}
                        d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <text x="18" y="20.35" className="timer-text">
                        {formatTime(secondsLeft)}
                      </text>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="controls-below">
                <div className="controls">
                  <button onClick={handleStart} className="btn">
                    Start
                  </button>
                  <button
                    onClick={() => (paused ? handlePlay() : handlePause())}
                    className="btn"
                  >
                    {paused ? 'Play' : 'Pause'}
                  </button>
                  <button onClick={handleReset} className="btn">
                    Reset
                  </button>
                  <button onClick={handleStop} className="btn stop">
                    Stop
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="footer">
          <small>Built with ❤️ — cute themes provided</small>
        </footer>
      </div>
    </div>
  )
}
