import { useEffect, useRef } from 'react'

const COLORS = ['#F4B8C5', '#E08AA0', '#F7D6DC', '#E8B4A6']

function heartPath(ctx, s) {
  ctx.beginPath()
  ctx.moveTo(0, s * 0.35)
  ctx.bezierCurveTo(-s, -s * 0.3, -s * 0.5, -s * 0.95, 0, -s * 0.4)
  ctx.bezierCurveTo(s * 0.5, -s * 0.95, s, -s * 0.3, 0, s * 0.35)
  ctx.closePath()
}

// Slow drifting hearts and petals. Pauses when the tab is hidden.
export default function HeartsCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let raf = 0
    let items = []

    const make = (initial) => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 30,
      s: 6 + Math.random() * 10,
      v: 0.25 + Math.random() * 0.45,
      sway: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      petal: Math.random() < 0.35,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      a: 0.25 + Math.random() * 0.35,
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = w < 700 ? 14 : 24
      items = Array.from({ length: count }, () => make(true))
    }

    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of items) {
        p.y -= p.v
        p.sway += 0.012
        p.rot += p.petal ? 0.01 : 0
        if (p.y < -30) Object.assign(p, make(false))
        ctx.save()
        ctx.translate(p.x + Math.sin(p.sway) * 18, p.y)
        ctx.globalAlpha = p.a
        ctx.fillStyle = p.c
        if (p.petal) {
          ctx.rotate(p.rot)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.s * 0.45, p.s * 0.8, 0, 0, Math.PI * 2)
          ctx.fill()
        } else {
          heartPath(ctx, p.s)
          ctx.fill()
        }
        ctx.restore()
      }
      raf = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(tick)
    }

    resize()
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} className="hearts-canvas" aria-hidden="true" />
}
