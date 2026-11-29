import { useEffect, useRef, useState } from 'react'
import { TARGET } from './config.js'

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Reveals an element once, the first time it scrolls into view.
export function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, shown]
}

// One rAF-throttled scroll listener. Writes --scroll (hero parallax) and --progress (edge thread)
// directly on the elements that use them, so the rest of the page is never re-styled.
export function useScrollVar(enabled = true) {
  useEffect(() => {
    if (!enabled) return
    const rm = reducedMotion()
    let raf = 0, hero = null, tracked = null
    const update = () => {
      raf = 0
      const y = window.scrollY
      hero = hero || document.querySelector('.hero')
      tracked = tracked || document.querySelectorAll('.thread, .mood')
      if (!rm && hero && y < window.innerHeight * 1.6) hero.style.setProperty('--scroll', y.toFixed(0))
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = (max > 0 ? Math.min(1, y / max) : 0).toFixed(4)
      tracked.forEach((el) => el.style.setProperty('--progress', p))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [enabled])
}

export function useCountdown() {
  const calc = () => Math.max(0, TARGET.getTime() - Date.now())
  const [ms, setMs] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setMs(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  const s = Math.floor(ms / 1000)
  return { done: ms === 0, d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 }
}

// Gentle lean of the hero florals toward the pointer (--mx from -1 to 1 on .hero).
export function usePointerLean(enabled = true) {
  useEffect(() => {
    if (!enabled || reducedMotion()) return
    let raf = 0, x = 0
    const apply = () => { raf = 0; document.querySelector('.hero')?.style.setProperty('--mx', x.toFixed(3)) }
    const onMove = (e) => { x = (e.clientX / window.innerWidth - 0.5) * 2; if (!raf) raf = requestAnimationFrame(apply) }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) }
  }, [enabled])
}

// before the day, on the day itself, or after it
export function dayPhase() {
  const n = Date.now()
  if (n < TARGET.getTime()) return 'before'
  return n < new Date(2026, 11, 8).getTime() ? 'today' : 'after'
}

export function useDayPhase() {
  const [p, setP] = useState(dayPhase)
  useEffect(() => {
    const id = setInterval(() => setP(dayPhase()), 30000)
    return () => clearInterval(id)
  }, [])
  return p
}
