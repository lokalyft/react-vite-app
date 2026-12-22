import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <section className="counter-card" aria-labelledby="counter-title">
        <p className="eyebrow">Simple app</p>
        <h1 id="counter-title">Counter</h1>
        <output className="count" aria-live="polite">
          {count}
        </output>
        <div className="actions">
          <button type="button" onClick={() => setCount((value) => value - 1)}>
            Decrease
          </button>
          <button type="button" onClick={() => setCount(0)} disabled={count === 0}>
            Reset
          </button>
          <button type="button" onClick={() => setCount((value) => value + 1)}>
            Increase
          </button>
        </div>
      </section>
    </div>
  )
}

export default App
