import { useEffect, useRef, useState } from 'react'

const MAPS_URL = 'https://maps.app.goo.gl/TsrReGB65W12oUBq7'
const TARGET = new Date(2026, 11, 7, 0, 0, 0) // 7 Dec 2026, local time (start of the day)
const nf = new Intl.NumberFormat('ar-EG')

// All-day event: Isha time varies, so the time is stated in the description instead.
const CAL_URL =
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({
    action: 'TEMPLATE',
    text: 'عقد قران عبدالرحمن وإيمان',
    dates: '20261207/20261208',
    location: 'مسجد السلام',
    details: 'نتشرف بحضوركم ومشاركتنا فرحة عقد قران عبدالرحمن وإيمان.\nالموعد: عقب صلاة العشاء.\nالموقع: ' + MAPS_URL,
  }).toString()

function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span /><i /><span />
    </div>
  )
}

function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`} {...rest}>{children}</Tag>
}

function useCountdown() {
  const calc = () => Math.max(0, TARGET.getTime() - Date.now())
  const [ms, setMs] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setMs(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  const s = Math.floor(ms / 1000)
  return { done: ms === 0, d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 }
}

function Countdown() {
  const c = useCountdown()
  if (c.done)
    return <p className="celebrate">اليوم يوم الفرحة، بارك الله لنا ولكم ✦</p>
  const items = [['الأيام', c.d], ['الساعات', c.h], ['الدقائق', c.m], ['الثواني', c.s]]
  return (
    <div className="count" role="timer" aria-label="العد التنازلي">
      {items.map(([label, v]) => (
        <div className="count-box" key={label}>
          <b>{nf.format(v)}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
const icons = {
  date: <Icon d={<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>} />,
  place: <Icon d={<><path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></>} />,
  time: <Icon d={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>} />,
}

function Opening({ phase, onOpen }) {
  return (
    <div className={`opening is-${phase}`} role="dialog" aria-label="دعوة خاصة">
      <div className="env-wrap">
        <p className="bismillah">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</p>
        <div className="env">
          <div className="env-card"><span>عبدالرحمن &amp; إيمان</span></div>
          <div className="env-back" />
          <div className="env-front" />
          <div className="env-flap" />
          <div className="seal" aria-hidden="true">✦</div>
        </div>
        <p className="private">دعوة خاصة</p>
        <button className="btn" onClick={onOpen} disabled={phase !== 'closed'}>افتح الدعوة</button>
      </div>
    </div>
  )
}

export default function App() {
  const [phase, setPhase] = useState('closed') // closed -> opening -> open

  useEffect(() => {
    document.body.style.overflow = phase === 'open' ? '' : 'hidden'
  }, [phase])

  const open = () => {
    setPhase('opening')
    setTimeout(() => { setPhase('open'); window.scrollTo(0, 0) }, 1600)
  }

  return (
    <>
      {phase !== 'open' && <Opening phase={phase} onOpen={open} />}
      {phase !== 'closed' && (
        <main className="page">
          <section className="hero">
            <span className="float f1" aria-hidden="true">✦</span>
            <span className="float f2" aria-hidden="true">❁</span>
            <p className="eyebrow rise d1">بكل الحب والسرور</p>
            <p className="lead rise d2">نتشرف بدعوتكم لمشاركتنا فرحة عقد قراننا</p>
            <Divider />
            <h1 className="names rise d3">
              <span>عبدالرحمن</span><em>&amp;</em><span>إيمان</span>
            </h1>
            <Divider />
            <p className="scroll-hint" aria-hidden="true">⌄</p>
          </section>

          <Reveal as="section" className="sec">
            <h2>عقد القران</h2>
            <div className="details">
              <div className="card">{icons.date}<h3>التاريخ</h3><p>الاثنين، ٧ ديسمبر ٢٠٢٦</p></div>
              <div className="card">{icons.place}<h3>المكان</h3><p>مسجد السلام</p></div>
              <div className="card">{icons.time}<h3>الموعد</h3><p>عقب صلاة العشاء</p></div>
            </div>
          </Reveal>

          <Reveal as="section" className="sec">
            <h2>العد التنازلي</h2>
            <Countdown />
          </Reveal>

          <Reveal as="section" className="sec">
            <h2>الموقع</h2>
            <p className="place">مسجد السلام</p>
            <p className="muted">يسعدنا أن نلقاكم في بيت من بيوت الله، فتكتمل بحضوركم الفرحة.</p>
            <a className="btn" href={MAPS_URL} target="_blank" rel="noopener noreferrer">عرض الموقع على الخريطة</a>
            <a className="btn ghost" href={CAL_URL} target="_blank" rel="noopener noreferrer">أضف المناسبة إلى تقويمك</a>
          </Reveal>

          <Reveal as="footer" className="sec closing">
            <Divider />
            <p className="lead">حضوركم يتمم فرحتنا، ودعواتكم تزيدها بركة.</p>
            <p className="lead">نسأل الله أن يبارك لنا ويجمع بيننا في خير.</p>
            <p className="names small"><span>عبدالرحمن</span><em>&amp;</em><span>إيمان</span></p>
            <p className="bloom" aria-hidden="true">❁</p>
          </Reveal>
        </main>
      )}
    </>
  )
}
