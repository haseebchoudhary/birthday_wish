import { useEffect, useRef, useState } from 'react'
import { letter } from '../letter.js'
import { useReveal } from '../hooks.js'
import painting from '../assets/painting.webp'

// First screen: she chooses whether the story plays with her song.
export function Gate({ onMusic, onQuiet }) {
  return (
    <section className="gate" aria-labelledby="gate-title">
      <div className="gate-card">
        <div className="gate-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28">
            <path fill="currentColor" d="M9 18V6l10-2v12.2A3 3 0 1 1 17 13.5V7.2L11 8.4V18a3 3 0 1 1-2-2.8z" />
          </svg>
        </div>
        <h1 id="gate-title" tabIndex={-1} className="headline gate-title">
          <span className="line">A little surprise for</span>{' '}
          <span className="name">
            <span className="foil">Farzeen</span> 💖
          </span>
        </h1>
        <p className="gate-text">It's sweeter with music. Turn your sound on?</p>
        <button type="button" className="btn btn-block" onClick={onMusic}>
          Start with music 🎵
        </button>
        <button type="button" className="btn-ghost btn-block" onClick={onQuiet}>
          Start without sound
        </button>
      </div>
    </section>
  )
}

export function Welcome({ opening, onOpen }) {
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <div className={`envelope${opening ? ' is-opening' : ''}`} aria-hidden="true">
        <div className="env-back" />
        <div className="env-paper">
          <span>Farzeen</span>
        </div>
        <div className="env-front" />
        <div className="env-flap" />
        <div className="env-seal">
          <i className="seal-half left" />
          <i className="seal-half right" />
          <b>F</b>
        </div>
      </div>
      <h1 id="welcome-title" tabIndex={-1} className="headline">
        <span className="line">Happy Birthday, My</span>{' '}
        <span className="name">
          <span className="foil">Farzeen!</span> 💖
        </span>
      </h1>
      <p className="subtitle">A little something made with lots of love, just for you.</p>
      <button type="button" className="btn" onClick={onOpen} disabled={opening}>
        Open Your Surprise 🎁
      </button>
    </section>
  )
}

// A rose-gold string of pennants, hung in a gentle curve.
function Garland() {
  const flags = Array.from({ length: 15 }, (_, i) => {
    const x = 40 + i * 80
    const t = (x - 600) / 600
    const y = 14 + 56 * (1 - t * t)
    const slope = (-2 * 56 * t) / 600
    return { x, y, rot: (Math.atan(slope) * 180) / Math.PI }
  })
  const fills = ['#F4B8C5', '#FFF8F3', '#E8B4A6', '#E08AA0']
  return (
    <svg className="garland" viewBox="0 0 1200 150" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d="M-20 4 Q600 128 1220 4" fill="none" stroke="#B76E79" strokeWidth="2" />
      {flags.map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.rot})`}>
          <path d="M-22 0h44L0 50z" fill={fills[i % fills.length]} stroke="#E8B4A6" strokeWidth="1" />
          <circle r="3" fill="#B76E79" />
        </g>
      ))}
    </svg>
  )
}

function Balloon({ className, hi, base, id }) {
  return (
    <svg className={`balloon ${className}`} viewBox="0 0 60 140" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset=".25" stopColor={hi} />
          <stop offset="1" stopColor={base} />
        </radialGradient>
      </defs>
      <path d="M30 82 C24 98 36 110 29 138" stroke="#B76E79" strokeWidth="1" fill="none" />
      <ellipse cx="30" cy="42" rx="26" ry="34" fill={`url(#${id})`} />
      <path d="M30 75l-4.5 7h9z" fill={base} />
    </svg>
  )
}

const CANDLES = [96, 112, 128, 144, 160]

function Cake({ lit, blown }) {
  return (
    <div className="cake-wrap" role="img" aria-label={blown ? 'Birthday cake, candles blown out' : `Birthday cake with ${lit} of 5 candles lit`}>
        <svg className="cake" viewBox="0 0 256 250" aria-hidden="true">
          <defs>
            <linearGradient id="tier1" x1="0" x2="1">
              <stop offset="0" stopColor="#F0A9BA" />
              <stop offset=".45" stopColor="#F8CBD5" />
              <stop offset="1" stopColor="#E99AAD" />
            </linearGradient>
            <linearGradient id="tier2" x1="0" x2="1">
              <stop offset="0" stopColor="#F6CDD6" />
              <stop offset=".45" stopColor="#FFF0F3" />
              <stop offset="1" stopColor="#F2C0CB" />
            </linearGradient>
            <linearGradient id="tier3" x1="0" x2="1">
              <stop offset="0" stopColor="#F8EEEA" />
              <stop offset=".45" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#F3E3DF" />
            </linearGradient>
            <linearGradient id="gold" x1="0" x2="1">
              <stop offset="0" stopColor="#B76E79" />
              <stop offset=".5" stopColor="#E8B4A6" />
              <stop offset="1" stopColor="#B76E79" />
            </linearGradient>
          </defs>
          <ellipse cx="128" cy="230" rx="118" ry="13" fill="url(#gold)" />
          <ellipse cx="128" cy="226" rx="110" ry="9" fill="#F6E3DE" />
          <rect x="30" y="168" width="196" height="58" rx="12" fill="url(#tier1)" />
          <path d="M30 180q16 16 32 0t32 0 32 0 32 0 32 0 32 0 4 0v-6H30z" fill="#FFF8F3" />
          <rect x="58" y="122" width="140" height="52" rx="10" fill="url(#tier2)" />
          <path d="M58 134q12 14 23 0t23 0 23 0 23 0 23 0 3 0v-6H58z" fill="#E08AA0" />
          <rect x="82" y="84" width="92" height="44" rx="9" fill="url(#tier3)" />
          <path d="M82 94q11 12 23 0t23 0 23 0 23 0v-4H82z" fill="url(#gold)" />
          {[96, 128, 160].map((x) => (
            <circle key={x} cx={x} cy="150" r="3.5" fill="#B76E79" />
          ))}
          {[52, 84, 116, 148, 180, 204].map((x) => (
            <circle key={x} cx={x} cy="204" r="3" fill="#FFF8F3" />
          ))}
          {CANDLES.map((x, i) => (
            <g key={x}>
              <rect x={x - 3} y="60" width="6" height="26" rx="2" fill={i % 2 ? '#F4B8C5' : '#FFF8F3'} stroke="#E8B4A6" strokeWidth=".8" />
              {!blown && i < lit && (
                <g className="flame" style={{ animationDelay: `${i * 0.15}s` }}>
                  <ellipse cx={x} cy="50" rx="7" ry="11" fill="#FFE7B0" opacity=".45" />
                  <ellipse cx={x} cy="52" rx="4" ry="8" fill="#FFC46B" />
                  <ellipse cx={x} cy="54" rx="1.8" ry="4" fill="#FFF6DC" />
                </g>
              )}
              {blown && i < lit && (
                <path
                  className="smoke"
                  style={{ animationDelay: `${i * 0.1}s` }}
                  d={`M${x} 58q-5-8 0-14t0-12`}
                  stroke="#B76E79"
                  strokeWidth="1.5"
                  fill="none"
                />
              )}
            </g>
          ))}
        </svg>
    </div>
  )
}

export function Celebration({ onWish, onNext }) {
  const [lit, setLit] = useState(0)
  const [stage, setStage] = useState('unlit') // unlit | lighting | wish | done
  const timer = useRef(null)
  useEffect(() => () => clearInterval(timer.current), [])

  const light = () => {
    setStage('lighting')
    timer.current = setInterval(() => {
      setLit((n) => {
        if (n + 1 >= CANDLES.length) {
          clearInterval(timer.current)
          setStage('wish')
        }
        return n + 1
      })
    }, 320)
  }
  const blow = () => {
    setStage('done')
    onWish()
  }

  return (
    <section className="celebration" aria-labelledby="celebrate-title">
      <Garland />
      <Balloon className="b1" id="bl1" hi="#F8C8D3" base="#E08AA0" />
      <Balloon className="b2" id="bl2" hi="#F3CDBF" base="#C98290" />
      <Balloon className="b3" id="bl3" hi="#FDE3E9" base="#F0A9BA" />
      <span className="sparkle s1" aria-hidden="true" />
      <span className="sparkle s2" aria-hidden="true" />
      <span className="sparkle s3" aria-hidden="true" />
      <div className="celebrate-inner">
        <h2 id="celebrate-title" tabIndex={-1} className="headline celebrate-title">
          <span className="line">Happy Birthday,</span>{' '}
          <span className="name">
            <span className="foil">Meri Jaan!</span> 🎂
          </span>
        </h2>
        <div className="cake-col">
          <Cake lit={lit} blown={stage === 'done'} />
          <p className="wish" role="status">
            {stage === 'unlit' && 'First, light the candles 🕯️'}
            {stage === 'lighting' && 'Lighting the candles…'}
            {stage === 'wish' && 'Close your eyes and make a wish 💫'}
            {stage === 'done' && 'Wish made 💫'}
          </p>
          {stage === 'unlit' && (
            <button type="button" className="btn" onClick={light}>
              Light the candles 🕯️
            </button>
          )}
          {stage === 'wish' && (
            <button type="button" className="btn" onClick={blow}>
              Blow out the candles 🌬️
            </button>
          )}
          {stage === 'done' && (
            <button type="button" className="btn" onClick={onNext}>
              Continue 🎈
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

const POP_BALLOONS = [
  { x: 18, y: 4, hi: '#F8C8D3', base: '#E08AA0', d: 0 },
  { x: 52, y: 0, hi: '#F3CDBF', base: '#C98290', d: -1.6 },
  { x: 84, y: 8, hi: '#FDE3E9', base: '#F0A9BA', d: -3.1 },
  { x: 32, y: 44, hi: '#F8C8D3', base: '#D9738F', d: -0.8 },
  { x: 70, y: 40, hi: '#F3CDBF', base: '#B76E79', d: -2.3 },
  { x: 50, y: 56, hi: '#FDE3E9', base: '#E99AAD', d: -4 },
]

// Pop every balloon to carry on.
export function Balloons({ reduced, onNext }) {
  const [popped, setPopped] = useState([])
  const left = POP_BALLOONS.length - popped.length
  const pop = (i) => setPopped((p) => (p.includes(i) ? p : [...p, i]))
  return (
    <section className="balloons" aria-labelledby="balloons-title">
      <h2 id="balloons-title" tabIndex={-1} className="headline balloons-title">
        <span className="line">Pop the balloons</span>{' '}
        <span className="name">
          <span className="foil">for me</span> 🎈
        </span>
      </h2>
      <div className="balloon-field">
        {POP_BALLOONS.map((b, i) => {
          const isPopped = popped.includes(i)
          return (
            <button
              key={i}
              type="button"
              className={`pop${isPopped ? ' is-popped' : ''}`}
              style={{ left: `${b.x}%`, top: `${b.y}%`, animationDelay: reduced ? undefined : `${b.d}s` }}
              onClick={() => pop(i)}
              disabled={isPopped}
              aria-label={isPopped ? 'Popped balloon' : 'Pop this balloon'}
            >
              <svg viewBox="0 0 60 140" aria-hidden="true">
                <defs>
                  <radialGradient id={`pb${i}`} cx="35%" cy="30%" r="75%">
                    <stop offset="0" stopColor="#fff" stopOpacity=".9" />
                    <stop offset=".25" stopColor={b.hi} />
                    <stop offset="1" stopColor={b.base} />
                  </radialGradient>
                </defs>
                <path d="M30 82 C24 98 36 110 29 138" stroke="#B76E79" strokeWidth="1" fill="none" />
                <ellipse cx="30" cy="42" rx="26" ry="34" fill={`url(#pb${i})`} />
                <path d="M30 75l-4.5 7h9z" fill={b.base} />
              </svg>
              <span className="pop-heart" aria-hidden="true">
                💖
              </span>
            </button>
          )
        })}
      </div>
      <p className="wish" role="status">
        {left > 0 ? `${left} ${left === 1 ? 'balloon' : 'balloons'} left` : 'All popped! 🥳'}
      </p>
      {left === 0 && (
        <button type="button" className="btn" onClick={onNext}>
          Read my letter 💌
        </button>
      )}
    </section>
  )
}

export function Letter({ reduced, onNext }) {
  const ref = useRef(null)
  useReveal(ref, '[data-letter]', reduced)
  return (
    <section className="letter-section" aria-labelledby="letter-title">
      <article className="paper" ref={ref}>
        <div className="letter-seal" aria-hidden="true">
          F
        </div>
        <h2 id="letter-title" tabIndex={-1} className="headline paper-title">
          <span className="line">For you, my</span>{' '}
          <span className="name">
            <span className="foil">Farzeen</span>
          </span>
        </h2>
        {letter.map((text, i) => (
          <p key={i} data-letter={i} className={`ink${i === 0 ? ' first' : ''}`}>
            {text}
          </p>
        ))}
      </article>
      <div className="next-row">
        <button type="button" className="btn" onClick={onNext}>
          Continue 🖼️
        </button>
      </div>
    </section>
  )
}

// The painting, hung on a gallery wall. The lights come up once it scrolls into view.
export function Gallery({ reduced, onNext }) {
  const ref = useRef(null)
  useReveal(ref, '[data-gallery]', reduced)
  return (
    <section className="gallery" aria-label="A painting for you" ref={ref}>
      <div className="gallery-light" aria-hidden="true" />
      <figure className="frame" data-gallery>
        <img
          src={painting}
          width="704"
          height="1246"
          loading="lazy"
          decoding="async"
          alt="A painting of a girl with long dark hair among red and pink roses, and a man in a black suit standing in a gallery, looking at it."
        />
      </figure>
      <button type="button" className="btn gallery-next" onClick={onNext}>
        Continue 💖
      </button>
    </section>
  )
}

export function Finale({ reduced, onReplay }) {
  const ref = useRef(null)
  useReveal(ref, '[data-finale]', reduced)
  return (
    <section className="finale" aria-labelledby="finale-title" ref={ref}>
      <div className="heart-stage" data-finale>
        <svg className="big-heart" viewBox="0 0 200 180" aria-hidden="true">
          <defs>
            <radialGradient id="hg" cx="35%" cy="28%" r="80%">
              <stop offset="0" stopColor="#FBD3DC" />
              <stop offset=".55" stopColor="#EE9DB0" />
              <stop offset="1" stopColor="#C96C83" />
            </radialGradient>
          </defs>
          <path
            fill="url(#hg)"
            d="M100 168C28 112 10 76 10 52 10 28 28 12 52 12c20 0 36 11 48 30C112 23 128 12 148 12c24 0 42 16 42 40 0 24-18 60-90 116z"
          />
          <path fill="#fff" opacity=".4" d="M38 42c6-12 20-18 32-13-13 1-23 8-27 18z" />
        </svg>
        <h2 id="finale-title" tabIndex={-1} className="finale-line">
          You are my favourite person in this entire world.
        </h2>
      </div>
      <p className="story" data-finale>
        Every love story is special, but I'm happiest that I get to live ours. ❤️
      </p>
      <svg className="infinity" viewBox="0 0 200 100" role="img" aria-label="Forever" data-finale>
        <defs>
          <linearGradient id="inf" x1="0" x2="1">
            <stop offset="0" stopColor="#B76E79" />
            <stop offset=".5" stopColor="#E8B4A6" />
            <stop offset="1" stopColor="#B76E79" />
          </linearGradient>
        </defs>
        <path
          pathLength="1"
          d="M100 50C80 20 30 20 30 50s50 30 70 0 70-30 70 0-50 30-70 0z"
          fill="none"
          stroke="url(#inf)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <p className="headline sign" data-finale>
        <span className="line">Once again, Happy Birthday,</span>{' '}
        <span className="name">
          <span className="foil">My Princess!</span> 💖
        </span>
      </p>
      <button type="button" className="btn-ghost" onClick={onReplay}>
        Open it again 🔁
      </button>
    </section>
  )
}
