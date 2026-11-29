import { useEffect, useRef, useState } from 'react'
import { useCountdown } from '../hooks.js'

const nf = new Intl.NumberFormat('ar-EG')

// When the value changes, the old number folds away and the new one folds into place.
function Flip({ value }) {
  const text = nf.format(value)
  const last = useRef(text)
  const [s, setS] = useState({ old: null, now: text, k: 0 })
  useEffect(() => {
    if (last.current !== text) {
      setS((p) => ({ old: last.current, now: text, k: p.k + 1 }))
      last.current = text
    }
  }, [text])
  return (
    <b className="flip">
      {s.old && (
        <span className="f-out" key={`o${s.k}`} aria-hidden="true" onAnimationEnd={() => setS((p) => ({ ...p, old: null }))}>{s.old}</span>
      )}
      <span className={s.k > 0 ? 'f-in' : undefined} key={`n${s.k}`}>{s.now}</span>
    </b>
  )
}

export default function Countdown() {
  const c = useCountdown()
  if (c.done) return <p className="celebrate">اليوم يوم الفرحة، بارك الله لنا ولكم</p>
  const items = [['الأيام', c.d], ['الساعات', c.h], ['الدقائق', c.m], ['الثواني', c.s]]
  return (
    <div className="count" role="timer" aria-label="العد التنازلي">
      {items.map(([label, v]) => (
        <div className="count-item" key={label}>
          <Flip value={v} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}
