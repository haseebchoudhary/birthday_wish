import { useEffect, useRef, useState } from 'react'

// Her song, played through YouTube's own embedded player (never downloaded, never autoplayed).
// To change the song, replace this video id.
const VIDEO_ID = 'K2aJTT29ZdU'

let apiPromise = null
function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        prev?.()
        resolve(window.YT)
      }
      const s = document.createElement('script')
      s.src = 'https://www.youtube.com/iframe_api'
      s.async = true
      s.onerror = () => {
        apiPromise = null
        reject(new Error('YouTube could not be reached'))
      }
      document.head.appendChild(s)
    })
  }
  return apiPromise
}

export default function MusicToggle() {
  const mount = useRef(null)
  const player = useRef(null)
  const wantPlay = useRef(false)
  const [status, setStatus] = useState('idle') // idle | loading | playing | paused | failed
  const [open, setOpen] = useState(false)

  // Get the player ready in the background once the page is idle, so the first tap plays at once.
  useEffect(() => {
    const prepare = () =>
      loadYouTubeApi()
        .then((YT) => {
          if (player.current || !mount.current) return
          player.current = new YT.Player(mount.current, {
            host: 'https://www.youtube-nocookie.com',
            videoId: VIDEO_ID,
            width: '100%',
            height: '100%',
            playerVars: { playsinline: 1, loop: 1, playlist: VIDEO_ID, rel: 0, modestbranding: 1 },
            events: {
              onReady: () => {
                if (wantPlay.current) player.current.playVideo()
              },
              onStateChange: (e) => {
                if (e.data === YT.PlayerState.PLAYING) setStatus('playing')
                else if (e.data === YT.PlayerState.PAUSED || e.data === YT.PlayerState.ENDED) setStatus('paused')
              },
              onError: () => setStatus('failed'),
            },
          })
        })
        .catch(() => setStatus('failed'))
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1500))
    const id = idle(prepare)
    return () => (window.cancelIdleCallback ?? clearTimeout)(id)
  }, [])

  const playing = status === 'playing'

  const toggle = () => {
    if (playing) {
      player.current?.pauseVideo()
      setOpen(false)
      return
    }
    setOpen(true)
    wantPlay.current = true
    if (player.current?.playVideo) player.current.playVideo()
    else setStatus('loading')
  }

  const hide = () => {
    player.current?.pauseVideo?.()
    wantPlay.current = false
    setOpen(false)
  }

  return (
    <>
      <div className={`player${open ? ' player--open' : ''}`} aria-hidden={!open}>
        <div className="player-screen">
          <div ref={mount} />
        </div>
        <button type="button" className="player-hide" onClick={hide} tabIndex={open ? 0 : -1}>
          Pause and hide
        </button>
      </div>
      <button
        type="button"
        className="music"
        onClick={toggle}
        disabled={status === 'failed'}
        aria-pressed={playing}
        aria-label={playing ? 'Pause our song' : 'Play our song'}
        title={status === 'failed' ? 'The song could not load. Check the internet connection.' : undefined}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          {playing ? (
            <path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
          ) : (
            <path fill="currentColor" d="M9 18V6l10-2v12.2A3 3 0 1 1 17 13.5V7.2L11 8.4V18a3 3 0 1 1-2-2.8z" />
          )}
        </svg>
      </button>
    </>
  )
}
