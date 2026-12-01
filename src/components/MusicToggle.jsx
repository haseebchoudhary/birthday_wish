import { useEffect, useState } from 'react'
import { SONG, isMusicPlaying, onMusicChange, pauseMusic, playMusic } from '../music.js'

// The song starts when she opens the surprise; this button lets her pause or resume it.
export default function MusicToggle() {
  const [playing, setPlaying] = useState(isMusicPlaying)

  useEffect(() => onMusicChange(setPlaying), [])

  if (!SONG) return null

  const toggle = () => (playing ? pauseMusic() : playMusic())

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
