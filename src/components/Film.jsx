import { forwardRef } from 'react'

const BASE = import.meta.env.BASE_URL

// Full-screen opening film (rendered with HyperFrames, see film/).
// It ends on the page's paper colour, so the site can appear under it without a seam.
const Film = forwardRef(function Film({ state, onEnded, onFail, onSkip }, ref) {
  const portrait = typeof window !== 'undefined' && window.innerHeight >= window.innerWidth
  const src = `${BASE}film/opening-${portrait ? 'portrait' : 'landscape'}.mp4`

  return (
    <div className={`film film--${state}`} aria-hidden={state === 'idle'}>
      <video
        ref={ref}
        src={src}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        onEnded={onEnded}
        onError={onFail}
        aria-label="Your envelope opening"
      />
      {state === 'playing' && (
        <button type="button" className="film-skip" onClick={onSkip}>
          Skip
        </button>
      )}
    </div>
  )
})

export default Film
