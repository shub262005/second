import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState('light')

  const themeLabel = theme === 'light' ? 'Switch to dark' : 'Switch to light'

  return (
    <div className="app" data-theme={theme}>
      <div className="top">
        <h1 className="title">Counter</h1>

        <button
          type="button"
          className="theme-btn"
          onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}
          aria-label={themeLabel}
        >
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </div>

      <div className="count" aria-live="polite">
        {count}
      </div>

      <div className="row">
        <button type="button" className="btn" onClick={() => setCount(c => c + 1)}>
          +
        </button>
        <button type="button" className="btn" onClick={() => setCount(c => c - 1)}>
          -
        </button>
        <button type="button" className="btn reset" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  )
}

export default App

