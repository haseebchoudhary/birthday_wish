import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(QUERY).matches
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion)
  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

// Mouse wheels and trackpads move one full section per gesture (touch uses CSS scroll snapping).
// Inside the long letter the wheel scrolls normally until its top or bottom edge.
export function useSectionWheel(enabled, reduced) {
  useEffect(() => {
    if (!enabled) return
    let lockUntil = 0
    const onWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < 2 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      const sections = [...document.querySelectorAll('main > section')]
      const y = window.scrollY
      const vh = window.innerHeight
      const dir = Math.sign(e.deltaY)
      const current = sections.find((s) => y >= s.offsetTop - 2 && y < s.offsetTop + s.offsetHeight - 2)
      if (!current) return
      const top = current.offsetTop
      const bottom = top + current.offsetHeight
      // a section taller than the screen (the letter) scrolls normally until its edge
      if (current.offsetHeight > vh + 4) {
        if (dir > 0 && y + vh < bottom - 2) return
        if (dir < 0 && y > top + 2) return
      }
      e.preventDefault()
      const now = performance.now()
      if (now < lockUntil) {
        // keep swallowing a trackpad's momentum until it settles
        lockUntil = Math.max(lockUntil, now + 120)
        return
      }
      const next = sections[sections.indexOf(current) + dir]
      if (!next) return
      lockUntil = now + 900
      const target = dir < 0 && next.offsetHeight > vh + 4 ? next.offsetTop + next.offsetHeight - vh : next.offsetTop
      window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' })
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [enabled, reduced])
}

// Adds the "in" class to every element matching selector once it scrolls into view.
export function useReveal(rootRef, selector, reduced) {
  useEffect(() => {
    const nodes = rootRef.current?.querySelectorAll(selector) ?? []
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.3 },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [rootRef, selector, reduced])
}
