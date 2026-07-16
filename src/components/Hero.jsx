import { useState, useEffect } from 'react'
import OMark from './OMark.jsx'

export default function Hero() {
  const fullText = "Find a quiet ryokan near Arashiyama for my Kyoto trip next month..."
  const [typedText, setTypedText] = useState("")

  useEffect(() => {
    let index = 0
    const delayTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        setTypedText(fullText.substring(0, index + 1))
        index++
        if (index >= fullText.length) {
          clearInterval(interval)
        }
      }, 45) // Typing speed: 45ms per character
      return () => clearInterval(interval)
    }, 600) // Start delay: 600ms

    return () => clearTimeout(delayTimeout)
  }, [])

  useEffect(() => {
    const handleTryPrompt = (e) => {
      setTypedText(e.detail)
      document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' })
    }
    window.addEventListener('try-prompt', handleTryPrompt)
    return () => window.removeEventListener('try-prompt', handleTryPrompt)
  }, [])

  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="badge">
          <span className="dot" />
          The Lifestyle Operating System · By invitation
        </div>
        <h1>
          The AI concierge<br />
          for a considered life.
        </h1>
        <div className="sub">
          <span className="setup">1-min setup</span>
          <a href="#apply" className="btn-primary">Request access</a>
        </div>

        <div className="hero-visual">
          <div className="ghost-word">Aurora</div>
          <div className="prompt-container">
            <h2 className="prompt-heading">How can Aurora shape your week?</h2>
            <div className="prompt-card">
              <div className="prompt-text">
                {typedText}
                <span className="typewriter-cursor" />
              </div>
              <div className="prompt-actions">
                <button className="sync-btn" aria-label="Sync Calendar">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  Sync Calendar
                </button>
                <div className="right-actions">
                  <button className="mic-btn" aria-label="Voice input">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                      <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
                      <line x1="12" y1="19" x2="12" y2="22" />
                    </svg>
                  </button>
                  <button className="send-btn" aria-label="Send prompt">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="19" x2="12" y2="5" />
                      <polyline points="5 12 12 5 19 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
