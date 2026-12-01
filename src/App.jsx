import { useCallback, useRef, useState } from 'react'
import HeartsCanvas from './components/HeartsCanvas.jsx'
import Confetti from './components/Confetti.jsx'
import MusicToggle from './components/MusicToggle.jsx'
import { Welcome, Celebration, Letter, Finale } from './components/Sections.jsx'
import { useReducedMotion } from './hooks.js'

export default function App() {
  const reduced = useReducedMotion()
  const [opening, setOpening] = useState(false)
  const [opened, setOpened] = useState(false)
  const [confetti, setConfetti] = useState(false)
  const headingRef = useRef(null)
  const endConfetti = useCallback(() => setConfetti(false), [])

  const open = () => {
    setOpening(true)
    setTimeout(
      () => {
        setOpened(true)
        if (!reduced) setConfetti(true)
        // wait for the celebration to mount, then glide to it
        requestAnimationFrame(() => {
          const el = headingRef.current
          if (!el) return
          el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
          el.focus({ preventScroll: true })
        })
      },
      reduced ? 200 : 1400,
    )
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {!reduced && <HeartsCanvas />}
      <main id="main">
        <Welcome opening={opening} onOpen={open} />
        {opened && (
          <>
            <Celebration headingRef={headingRef} />
            <Letter reduced={reduced} />
            <Finale reduced={reduced} />
          </>
        )}
      </main>
      {confetti && <Confetti onDone={endConfetti} />}
      <MusicToggle />
    </>
  )
}
