import { useEffect, useRef } from 'react'

const COLORS = ['#F4B8C5', '#E08AA0', '#E8B4A6', '#B76E79', '#FFFFFF', '#F7D6DC']

// One short burst of confetti, then the canvas clears itself.
export default function Confetti({ onDone }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const w = (canvas.width = window.innerWidth)
    const h = (canvas.height = window.innerHeight)
    const pieces = Array.from({ length: 90 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.6
      const speed = 8 + Math.random() * 10
      return {
        x: w / 2,
        y: h * 0.62,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.4,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        s: 5 + Math.random() * 6,
      }
    })
    const start = performance.now()
    let raf = 0
    const tick = (now) => {
      const t = now - start
      ctx.clearRect(0, 0, w, h)
      for (const p of pieces) {
        p.vy += 0.28
        p.vx *= 0.99
        p.x += p.vx
        p.y += p.vy
        p.r += p.vr
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.r)
        ctx.globalAlpha = Math.max(0, 1 - t / 2400)
        ctx.fillStyle = p.c
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2)
        ctx.restore()
      }
      if (t < 2400) raf = requestAnimationFrame(tick)
      else onDone()
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return <canvas ref={ref} className="confetti-canvas" aria-hidden="true" />
}
