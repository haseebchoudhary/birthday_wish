import { useRef, useState } from 'react'

// Background song: put an .mp3 or .m4a in src/assets/music/ and the button appears on the next build.
// It never autoplays: the song only starts when she taps the button.
const songs = import.meta.glob('../assets/music/*.{mp3,m4a}', { eager: true, query: '?url', import: 'default' })
const SRC = Object.values(songs)[0]

export default function MusicToggle() {
  const audio = useRef(null)
  const [available, setAvailable] = useState(Boolean(SRC))
  const [playing, setPlaying] = useState(false)

  if (!available) return null

  const toggle = async () => {
    if (!audio.current) {
      audio.current = new Audio(SRC)
      audio.current.loop = true
      audio.current.volume = 0.6
    }
    if (playing) {
      audio.current.pause()
      setPlaying(false)
      return
    }
    try {
      await audio.current.play()
      setPlaying(true)
    } catch {
      setAvailable(false)
    }
  }

  return (
    <button
      type="button"
      className="music"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? 'Pause music' : 'Play music'}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        {playing ? (
          <path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
        ) : (
          <path fill="currentColor" d="M9 18V6l10-2v12.2A3 3 0 1 1 17 13.5V7.2L11 8.4V18a3 3 0 1 1-2-2.8z" />
        )}
      </svg>
    </button>
  )
}
