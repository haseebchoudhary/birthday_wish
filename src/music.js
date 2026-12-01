// One shared song for the whole page.
// Background song: put an .mp3 or .m4a in src/assets/music/ and it is picked up on the next build.
const songs = import.meta.glob('./assets/music/*.{mp3,m4a}', { eager: true, query: '?url', import: 'default' })
export const SONG = Object.values(songs)[0]

const VOLUME = 0.6
let audio = null
const listeners = new Set()

const emit = () => listeners.forEach((fn) => fn(Boolean(audio && !audio.paused)))

function getAudio() {
  if (!audio && SONG) {
    audio = new Audio(SONG)
    audio.loop = true
    audio.volume = VOLUME
    audio.addEventListener('play', emit)
    audio.addEventListener('pause', emit)
  }
  return audio
}

// Must be called from inside a tap or click so browsers allow the sound.
export function playMusic({ fadeIn = 0 } = {}) {
  const a = getAudio()
  if (!a) return Promise.resolve(false)
  if (fadeIn > 0) {
    a.volume = 0
    const start = performance.now()
    const step = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / fadeIn))
      a.volume = VOLUME * t
      if (t < 1 && !a.paused) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }
  return a
    .play()
    .then(() => true)
    .catch(() => {
      a.volume = VOLUME
      return false
    })
}

export function pauseMusic() {
  audio?.pause()
}

export function isMusicPlaying() {
  return Boolean(audio && !audio.paused)
}

export function onMusicChange(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
