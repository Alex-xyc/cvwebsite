import { useState, useEffect } from 'react'
import linkedinLogo from './assets/linkedin.png'
import xLogo from './assets/x-logo.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const handleLinkedInClick = () => {
    window.open('https://www.linkedin.com/in/xin-yuan-chang-7aba6a2b3/')
  }
  const handleXClick = () => {
    window.open('')
  }

  return (
    <div className="main-container">
      <header className='website-title'>
        <h1 style={{userSelect: 'none' }}> Welcome to my website </h1>
      </header>
      <main>
        <div className="button-container">
          <button className="image-button">
            <img
              src={linkedinLogo}
              alt="LinkedIn"
              onClick={handleLinkedInClick}
            />
          </button>
        
          <button className="image-button">
            <img
              src={xLogo}
              alt="LinkedIn"
              onClick={handleXClick}
            />
          </button>
        </div>
       
      </main>
    </div>
  )
}

export default App