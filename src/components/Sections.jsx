import { useRef, useState } from 'react'
import { letter } from '../letter.js'
import { useReveal } from '../hooks.js'

export function Welcome({ opening, onOpen }) {
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <div className={`envelope${opening ? ' is-opening' : ''}`} aria-hidden="true">
        <div className="env-back" />
        <div className="env-paper">
          <span>For Farzeen</span>
        </div>
        <div className="env-front" />
        <div className="env-flap" />
        <div className="env-seal">
          <i className="seal-half left" />
          <i className="seal-half right" />
          <b>F</b>
        </div>
      </div>
      <h1 id="welcome-title" className="script hero-title">
        Happy Birthday, My Farzeen! 💖
      </h1>
      <p className="subtitle">A little something made with lots of love, just for you.</p>
      <button type="button" className="btn" onClick={onOpen} disabled={opening}>
        Open Your Surprise 🎁
      </button>
    </section>
  )
}

function Balloon({ className, color }) {
  return (
    <svg className={`balloon ${className}`} viewBox="0 0 60 130" aria-hidden="true">
      <path d="M30 100 C28 112 34 118 30 128" stroke="#B76E79" strokeWidth="1.2" fill="none" />
      <ellipse cx="30" cy="42" rx="26" ry="34" fill={color} />
      <path d="M30 76l-5 7h10z" fill={color} />
      <ellipse cx="20" cy="30" rx="6" ry="10" fill="#fff" opacity=".35" />
    </svg>
  )
}

function Cake() {
  const [blown, setBlown] = useState(false)
  const candles = [88, 108, 128, 148, 168]
  return (
    <div className="cake-wrap">
      <button
        type="button"
        className="cake-btn"
        onClick={() => setBlown(true)}
        aria-label={blown ? 'Birthday cake, candles blown out' : 'Birthday cake. Tap to blow out the candles'}
      >
        <svg className="cake" viewBox="0 0 256 250" aria-hidden="true">
          <ellipse cx="128" cy="232" rx="112" ry="12" fill="#E8B4A6" opacity=".5" />
          <rect x="30" y="170" width="196" height="58" rx="14" fill="#F4B8C5" />
          <path d="M30 184q16 16 32 0t32 0 32 0 32 0 32 0 32 0 4 0v-6H30z" fill="#fff" />
          <rect x="58" y="124" width="140" height="52" rx="12" fill="#F7D6DC" />
          <path d="M58 138q12 14 23 0t23 0 23 0 23 0 23 0 3 0v-6H58z" fill="#fff" />
          <rect x="82" y="84" width="92" height="46" rx="11" fill="#fff" stroke="#E8B4A6" />
          <path d="M82 98q11 12 23 0t23 0 23 0 23 0v-6H82z" fill="#E08AA0" />
          {[100, 128, 156].map((x) => (
            <circle key={x} cx={x} cy="150" r="4" fill="#E08AA0" />
          ))}
          {candles.map((x, i) => (
            <g key={x}>
              <rect x={x - 3} y="62" width="6" height="24" rx="2" fill={i % 2 ? '#F4B8C5' : '#E8B4A6'} />
              {!blown && (
                <ellipse className="flame" style={{ animationDelay: `${i * 0.15}s` }} cx={x} cy="54" rx="4.500" ry="8" fill="#FFD27A" />
              )}
              {blown && <path className="smoke" style={{ animationDelay: `${i * 0.1}s` }} d={`M${x} 58q-5-8 0-14t0-12`} stroke="#B76E79" strokeWidth="1.500" fill="none" />}
            </g>
          ))}
        </svg>
      </button>
      <p className="wish" role="status">
        {blown ? 'Wish made 💫' : 'Tap the cake and make a wish'}
      </p>
    </div>
  )
}

export function Celebration({ headingRef }) {
  return (
    <section className="celebration" aria-labelledby="celebrate-title">
      <Balloon className="b1" color="#F4B8C5" />
      <Balloon className="b2" color="#E8B4A6" />
      <Balloon className="b3" color="#F7D6DC" />
      <span className="sparkle s1" aria-hidden="true" />
      <span className="sparkle s2" aria-hidden="true" />
      <span className="sparkle s3" aria-hidden="true" />
      <h2 id="celebrate-title" ref={headingRef} tabIndex={-1} className="script big-title">
        Happy Birthday, Meri Jaan! 🎂
      </h2>
      <Cake />
    </section>
  )
}

export function Letter({ reduced }) {
  const ref = useRef(null)
  useReveal(ref, '[data-letter]', reduced)
  return (
    <section className="letter-section" aria-labelledby="letter-title">
      <div className="paper" ref={ref}>
        <h2 id="letter-title" className="script paper-title">
          For you, my Farzeen
        </h2>
        {letter.map((text, i) => (
          <p key={i} data-letter={i} className={`ink${i === 0 ? ' first' : ''}`}>
            {text}
          </p>
        ))}
      </div>
    </section>
  )
}

export function Finale({ reduced }) {
  const ref = useRef(null)
  useReveal(ref, '[data-finale]', reduced)
  return (
    <section className="finale" aria-labelledby="finale-title" ref={ref}>
      <div className="heart-stage" data-finale>
        <svg className="big-heart" viewBox="0 0 200 180" aria-hidden="true">
          <defs>
            <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F4B8C5" />
              <stop offset="1" stopColor="#E08AA0" />
            </linearGradient>
          </defs>
          <path
            fill="url(#hg)"
            d="M100 168C28 112 10 76 10 52 10 28 28 12 52 12c20 0 36 11 48 30C112 23 128 12 148 12c24 0 42 16 42 40 0 24-18 60-90 116z"
          />
          <path fill="#fff" opacity=".35" d="M40 40c6-10 18-16 30-12-12 0-22 6-26 16z" />
        </svg>
        <h2 id="finale-title" className="finale-line">
          You are my favourite person in this entire world.
        </h2>
      </div>
      <p className="story" data-finale>
        Every love story is special, but I'm happiest that I get to live ours. ❤️
      </p>
      <svg className="infinity" viewBox="0 0 200 100" role="img" aria-label="Forever" data-finale>
        <path
          pathLength="1"
          d="M100 50C80 20 30 20 30 50s50 30 70 0 70-30 70 0-50 30-70 0z"
          fill="none"
          stroke="#B76E79"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <p className="script sign" data-finale>
        Once again, Happy Birthday, My Princess! 💖
      </p>
    </section>
  )
}
