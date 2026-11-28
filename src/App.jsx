import { useEffect, useRef, useState } from 'react'

const MAPS_URL = 'https://maps.app.goo.gl/TsrReGB65W12oUBq7'
const TARGET = new Date(2026, 11, 7, 0, 0, 0) // 7 Dec 2026, start of day, guest's local time
const nf = new Intl.NumberFormat('ar-EG')

// All-day event: Isha time varies, so "after Isha" lives in the description.
const CAL_URL =
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({
    action: 'TEMPLATE',
    text: 'عقد قران عبدالرحمن وإيمان',
    dates: '20261207/20261208',
    location: 'مسجد السلام',
    details: 'نتشرف بحضوركم ومشاركتنا فرحة عقد قران عبدالرحمن وإيمان.\nالموعد: عقب صلاة العشاء.\nالموقع: ' + MAPS_URL,
  }).toString()

const Star = ({ size = 18 }) => (
  <svg className="star" viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
    <path d="M20 2l5 10 11-3-3 11 9 5-9 5 3 11-11-3-5 10-5-10-11 3 3-11-9-5 9-5-3-11 11 3z" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="20" cy="20" r="3.5" fill="currentColor" />
  </svg>
)

const Divider = () => (
  <div className="divider" aria-hidden="true"><span /><Star /><span /></div>
)

function Reveal({ as: Tag = 'div', className = '', children }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`}>{children}</Tag>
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

function Opening({ phase, onOpen }) {
  return (
    <div className={`opening is-${phase}`} role="dialog" aria-label="دعوة خاصة">
      <div className="env-wrap">
        <p className="bismillah">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</p>
        <div className="env">
          <div className="env-back" />
          <div className="env-card"><Star size={22} /><span>عبدالرحمن &amp; إيمان</span></div>
          <div className="env-front" />
          <div className="env-flap" />
          <div className="seal" aria-hidden="true"><Star size={22} /></div>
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
    setTimeout(() => { setPhase('open'); window.scrollTo(0, 0) }, 2300)
  }

  return (
    <>
      {phase !== 'open' && <Opening phase={phase} onOpen={open} />}
      {phase !== 'closed' && (
        <main className="page">
          <section className="hero">
            <div className="frame">
              <span className="float f1" aria-hidden="true"><Star size={22} /></span>
              <span className="float f2" aria-hidden="true"><Star size={16} /></span>
              <p className="eyebrow rise d1">بكل الحب والسرور</p>
              <p className="lead rise d2">نتشرف بدعوتكم لمشاركتنا<br />فرحة عقد قراننا</p>
              <Divider />
              <h1 className="names rise d3">
                <span>عبدالرحمن</span><em>&amp;</em><span>إيمان</span>
              </h1>
              <Divider />
              <p className="date-line rise d4">الاثنين ٧ ديسمبر ٢٠٢٦</p>
            </div>
          </section>

          <Reveal as="section" className="sec">
            <h2>عقد القران</h2>
            <dl className="details">
              <div><dt>التاريخ</dt><dd>الاثنين، ٧ ديسمبر ٢٠٢٦</dd></div>
              <div><dt>المكان</dt><dd>مسجد السلام</dd></div>
              <div><dt>الموعد</dt><dd>عقب صلاة العشاء</dd></div>
            </dl>
          </Reveal>

          <Reveal as="section" className="sec">
            <h2>العد التنازلي</h2>
            <Countdown />
          </Reveal>

          <Reveal as="section" className="sec">
            <h2>الموقع</h2>
            <div className="panel">
              <p className="place">مسجد السلام</p>
              <p className="muted">يسعدنا أن نلقاكم في بيت من بيوت الله، فتكتمل بحضوركم الفرحة.</p>
              <a className="btn" href={MAPS_URL} target="_blank" rel="noopener noreferrer">عرض الموقع على الخريطة</a>
              <a className="btn ghost" href={CAL_URL} target="_blank" rel="noopener noreferrer">أضف المناسبة إلى تقويمك</a>
            </div>
          </Reveal>

          <Reveal as="footer" className="sec closing">
            <div className="frame">
              <Divider />
              <p className="lead">حضوركم يتمم فرحتنا،<br />ودعواتكم تزيدها بركة.</p>
              <p className="lead">نسأل الله أن يبارك لنا<br />ويجمع بيننا في خير.</p>
              <p className="names small"><span>عبدالرحمن</span><em>&amp;</em><span>إيمان</span></p>
              <Divider />
            </div>
          </Reveal>
        </main>
      )}
    </>
  )
}
