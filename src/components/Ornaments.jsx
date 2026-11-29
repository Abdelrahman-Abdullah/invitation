import { useEffect, useRef, useState } from 'react'

// Fine gold line-work. Deliberately few shapes: a sprig, a blossom, a divider.

const leaf = 'M0 0C7-9 20-9 28 0 20 9 7 9 0 0Z'

// [x, y, rotation, scale] along the stem
const LEAVES = [
  [58, 176, -150, 0.9], [44, 150, 20, 1], [62, 122, -145, 0.95],
  [58, 96, 25, 0.85], [64, 70, -140, 0.75], [62, 46, 30, 0.6],
]
const BLOSSOMS = [[46, 30, 1], [78, 98, 0.8], [32, 138, 0.9]]
const BUDS = [[70, 12], [90, 70], [20, 108], [88, 124]]

export function Blossom({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-8" rx="4.6" ry="8.5" transform={`rotate(${a})`} fill="var(--rose)" fillOpacity=".22" />
      ))}
      <circle r="2.2" fill="var(--gold)" stroke="none" />
    </g>
  )
}

export function Sprig({ className = '' }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 120 220" aria-hidden="true" focusable="false" fill="none" stroke="var(--gold)" strokeWidth=".9" strokeLinecap="round">
      <path d="M26 216C34 160 78 130 62 22" />
      {LEAVES.map(([x, y, r, s]) => (
        <path key={`${x}${y}`} d={leaf} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill="var(--gold)" fillOpacity=".08" />
      ))}
      {BLOSSOMS.map(([x, y, s]) => <Blossom key={`${x}${y}`} x={x} y={y} s={s} />)}
      {BUDS.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill="var(--rose)" fillOpacity=".5" />)}
    </svg>
  )
}

export function Star({ size = 14 }) {
  return (
    <svg className="star" viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
      <path d="M20 2l5 10 11-3-3 11 9 5-9 5 3 11-11-3-5 10-5-10-11 3 3-11-9-5 9-5-3-11 11 3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span /><Star /><span />
    </div>
  )
}

// Arch outline that draws itself. Path is computed from the measured size so the arc stays a true semicircle.
export function ArchFrame() {
  const ref = useRef(null)
  const [s, setS] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el || !('ResizeObserver' in window)) return
    const ro = new ResizeObserver(([e]) => setS({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const d = (i) => {
    const x1 = i + 0.5, x2 = s.w - i - 0.5, r = (x2 - x1) / 2, b = s.h - i - 0.5, c = 5
    return `M${x1} ${b - c}V${x1 + r}A${r} ${r} 0 0 1 ${x2} ${x1 + r}V${b - c}Q${x2} ${b} ${x2 - c} ${b}H${x1 + c}Q${x1} ${b} ${x1} ${b - c}`
  }
  return (
    <svg ref={ref} className="frame-lines" aria-hidden="true" focusable="false">
      {s.w > 0 && (
        <>
          <path className="draw" pathLength="1" d={d(0)} style={{ '--dd': '1.4s' }} stroke="var(--gold)" strokeOpacity=".55" />
          <path className="draw" pathLength="1" d={d(8)} style={{ '--dd': '1.9s' }} stroke="var(--gold)" strokeOpacity=".28" />
        </>
      )}
    </svg>
  )
}

// A fine gold thread at the edge that grows with scroll and ends in a small blossom.
export function Thread() {
  return (
    <div className="thread" aria-hidden="true">
      <i className="thread-line" />
      <svg className="thread-tip" viewBox="-13 -14 26 28" width="16" height="16" fill="none" stroke="var(--gold)" strokeWidth="1.4">
        <Blossom x={0} y={0} s={1} />
      </svg>
    </div>
  )
}

const ICONS = {
  dome: <><path d="M4 26H28M7 26V19a9 9 0 0 1 18 0v7M16 10V5M14 7h4" /><path d="M13 26v-4a3 3 0 0 1 6 0v4" /></>,
  crescent: <><path d="M22 6A11 11 0 1 0 22 26 9 9 0 1 1 22 6Z" /><path d="M25 8.5l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" /></>,
  pin: <><path d="M16 28S7 19.5 7 13a9 9 0 0 1 18 0c0 6.5-9 15-9 15Z" /><circle cx="16" cy="13" r="3" /></>,
}

export function SectionIcon({ name }) {
  return (
    <svg className="sec-icon" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false" fill="none" stroke="var(--gold)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  )
}

export function SoundIcon({ on }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" />
      {on ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /> : <path d="M16 9.5l4.5 5M20.5 9.5l-4.5 5" />}
    </svg>
  )
}
