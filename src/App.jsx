import { useCallback, useRef, useState } from 'react'
import HeartsCanvas from './components/HeartsCanvas.jsx'
import Confetti from './components/Confetti.jsx'
import MusicToggle from './components/MusicToggle.jsx'
import Film from './components/Film.jsx'
import { Welcome, Celebration, Letter, Gallery, Finale } from './components/Sections.jsx'
import { useReducedMotion, useSectionWheel } from './hooks.js'
import { playMusic } from './music.js'

export default function App() {
  const reduced = useReducedMotion()
  const [opening, setOpening] = useState(false) // CSS envelope animation (fallback / reduced motion)
  const [opened, setOpened] = useState(false)
  const [film, setFilm] = useState('idle') // idle | playing | leaving | done
  const [confetti, setConfetti] = useState(false)
  const headingRef = useRef(null)
  const videoRef = useRef(null)
  const revealed = useRef(false)
  const endConfetti = useCallback(() => setConfetti(false), [])
  useSectionWheel(opened, reduced)

  // Mount the birthday sections and bring the celebration into view.
  const reveal = useCallback(
    (fromFilm) => {
      if (revealed.current) return
      revealed.current = true
      setOpened(true)
      requestAnimationFrame(() => {
        const el = headingRef.current
        if (el) {
          const section = el.closest('section') ?? el
          section.scrollIntoView({ behavior: fromFilm || reduced ? 'auto' : 'smooth', block: 'start' })
          el.focus({ preventScroll: true })
        }
        if (fromFilm) {
          setFilm('leaving')
          setTimeout(() => setFilm('done'), 900)
        }
        if (!reduced) setTimeout(() => setConfetti(true), fromFilm ? 250 : 0)
      })
    },
    [reduced],
  )

  const cssOpen = useCallback(() => {
    setOpening(true)
    setTimeout(() => reveal(false), reduced ? 200 : 1400)
  }, [reduced, reveal])

  const filmFailed = useCallback(() => {
    if (revealed.current) return
    setFilm('done')
    cssOpen()
  }, [cssOpen])

  const open = () => {
    // Her song starts with the surprise. It has to begin inside this tap for phones to allow it.
    playMusic({ fadeIn: 2500 })
    const v = videoRef.current
    if (reduced || !v) return cssOpen()
    setFilm('playing')
    v.currentTime = 0
    const started = v.play()
    if (started) started.catch(filmFailed)
    // If the film has not started moving after 2.5s (slow network), open without it.
    setTimeout(() => {
      if (!revealed.current && v.currentTime === 0) filmFailed()
    }, 2500)
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {!reduced && <HeartsCanvas />}
      <main id="main">
        <Welcome opening={opening || film !== 'idle'} onOpen={open} />
        {opened && (
          <>
            <Celebration headingRef={headingRef} />
            <Letter reduced={reduced} />
            <Gallery reduced={reduced} />
            <Finale reduced={reduced} />
          </>
        )}
      </main>
      {!reduced && film !== 'done' && (
        <Film
          ref={videoRef}
          state={film}
          onEnded={() => reveal(true)}
          onFail={film === 'playing' ? filmFailed : undefined}
          onSkip={() => reveal(true)}
        />
      )}
      {confetti && <Confetti onDone={endConfetti} />}
      <MusicToggle />
    </>
  )
}
