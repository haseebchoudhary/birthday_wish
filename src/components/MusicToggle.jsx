import { useRef, useState } from 'react'

const SRC = `${import.meta.env.BASE_URL}music/our-song.mp3`

// Never autoplays. The audio element is only created on the first click.
export default function MusicToggle() {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [missing, setMissing] = useState(false)

  const toggle = async () => {
    if (!audio.current) {
      const a = new Audio(SRC)
      a.loop = true
      a.volume = 0.6
      a.addEventListener('error', () => {
        setMissing(true)
        setPlaying(false)
      })
      audio.current = a
    }
    const a = audio.current
    if (playing) {
      a.pause()
      setPlaying(false)
      return
    }
    try {
      await a.play()
      setPlaying(true)
    } catch {
      setMissing(true)
      setPlaying(false)
    }
  }

  return (
    <button
      type="button"
      className="music"
      onClick={toggle}
      disabled={missing}
      aria-pressed={playing}
      aria-label={playing ? 'Pause music' : 'Play music'}
      title={missing ? 'Add a song at public/music/our-song.mp3' : undefined}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        {playing ? (
          <path fill="currentColor" d="M7 5h3.5v14H7zM13.500 5H17v14h-3.500z" />
        ) : (
          <path fill="currentColor" d="M9 18V6l10-2v12.200A3 3 0 1 1 17 13.500V7.200L11 8.400V18a3 3 0 1 1-2-2.800z" />
        )}
      </svg>
    </button>
  )
}
