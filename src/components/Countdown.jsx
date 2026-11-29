import { useCountdown } from '../hooks.js'

const nf = new Intl.NumberFormat('ar-EG')

export default function Countdown() {
  const c = useCountdown()
  if (c.done) return <p className="celebrate">اليوم يوم الفرحة، بارك الله لنا ولكم</p>
  const items = [['الأيام', c.d], ['الساعات', c.h], ['الدقائق', c.m], ['الثواني', c.s]]
  return (
    <div className="count" role="timer" aria-label="العد التنازلي">
      {items.map(([label, v]) => (
        <div className="count-item" key={label}>
          <b key={v}>{nf.format(v)}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}
