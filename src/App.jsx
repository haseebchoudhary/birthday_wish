import { useCallback, useEffect, useRef, useState } from 'react'
import HeartsCanvas from './components/HeartsCanvas.jsx'
import Confetti from './components/Confetti.jsx'
import MusicToggle from './components/MusicToggle.jsx'
import Film from './components/Film.jsx'
import { Welcome, Celebration, Balloons, Letter, Gallery, Finale } from './components/Sections.jsx'
import { useReducedMotion } from './hooks.js'
import { SONG, isMusicPlaying, playMusic } from './music.js'

// The surprise is told one screen at a time, like a little story.
const STEPS = ['welcome', 'celebrate', 'balloons', 'letter', 'gallery', 'finale']
const STORY = STEPS.slice(1) // the screens shown in the progress dots

export default function App() {
  const reduced = useReducedMotion()
  const [step, setStep] = useState('welcome')
  const [opening, setOpening] = useState(false) // CSS envelope animation (fallback / reduced motion)
  const [film, setFilm] = useState('idle') // idle | playing | leaving | done
  const [confetti, setConfetti] = useState(0)
  const videoRef = useRef(null)
  const stageRef = useRef(null)
  const revealed = useRef(false)
  const endConfetti = useCallback(() => setConfetti(0), [])
  const burst = useCallback(() => !reduced && setConfetti((n) => n + 1), [reduced])

  const nextStep = useCallback(() => setStep((s) => STEPS[Math.min(STEPS.indexOf(s) + 1, STEPS.length - 1)]), [])

  // Her song always plays. Browsers only allow sound once she has touched the page,
  // so try at once, and otherwise start it with her first tap or key press.
  useEffect(() => {
    if (!SONG) return
    const events = ['pointerdown', 'keydown', 'touchend']
    const stop = () => events.forEach((e) => window.removeEventListener(e, start, true))
    const start = () => {
      if (isMusicPlaying()) return stop()
      playMusic({ fadeIn: 2500 }).then((ok) => ok && stop())
    }
    events.forEach((e) => window.addEventListener(e, start, true))
    playMusic({ fadeIn: 2500 }).then((ok) => ok && stop())
    return stop
  }, [])

  // Each new screen starts at the top, and its heading takes keyboard focus.
  useEffect(() => {
    window.scrollTo(0, 0)
    const h = stageRef.current?.querySelector('h1, h2')
    h?.focus({ preventScroll: true })
  }, [step])

  // After the envelope opens: on to the celebration.
  const reveal = useCallback(
    (fromFilm) => {
      if (revealed.current) return
      revealed.current = true
      setStep('celebrate')
      if (fromFilm) {
        setFilm('leaving')
        setTimeout(() => setFilm('done'), 900)
      }
      setTimeout(burst, fromFilm ? 300 : 100)
    },
    [burst],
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

  const replay = () => {
    revealed.current = false
    setOpening(false)
    setFilm('idle')
    setStep('welcome')
  }

  const storyIndex = STORY.indexOf(step)

  return (
    <>
      {!reduced && <HeartsCanvas />}
      <main id="main" ref={stageRef}>
        <div className="stage" key={step}>
          {step === 'welcome' && <Welcome opening={opening || film !== 'idle'} onOpen={open} />}
          {step === 'celebrate' && <Celebration onWish={burst} onNext={nextStep} />}
          {step === 'balloons' && <Balloons reduced={reduced} onNext={nextStep} />}
          {step === 'letter' && <Letter reduced={reduced} onNext={nextStep} />}
          {step === 'gallery' && <Gallery reduced={reduced} onNext={nextStep} />}
          {step === 'finale' && <Finale reduced={reduced} onReplay={replay} />}
        </div>
      </main>
      {storyIndex >= 0 && (
        <ol className="progress" aria-label={`Part ${storyIndex + 1} of ${STORY.length}`}>
          {STORY.map((s, i) => (
            <li key={s} className={i < storyIndex ? 'done' : i === storyIndex ? 'now' : ''} />
          ))}
        </ol>
      )}
      {!reduced && film !== 'done' && (step === 'welcome' || film === 'leaving') && (
        <Film
          ref={videoRef}
          state={film}
          onEnded={() => reveal(true)}
          onFail={film === 'playing' ? filmFailed : undefined}
          onSkip={() => reveal(true)}
        />
      )}
      {confetti > 0 && <Confetti key={confetti} onDone={endConfetti} />}
      <MusicToggle />
    </>
  )
}
