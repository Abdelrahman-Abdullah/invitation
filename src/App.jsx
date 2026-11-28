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

const Rosette = ({ size = 84, spin }) => (
  <svg className={`rosette ${spin ? 'spin' : ''}`} viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth=".9">
    <circle cx="50" cy="50" r="48" /><circle cx="50" cy="50" r="44" strokeOpacity=".5" />
    <rect x="17" y="17" width="66" height="66" /><rect x="17" y="17" width="66" height="66" transform="rotate(45 50 50)" />
    <circle cx="50" cy="50" r="24" /><circle cx="50" cy="50" r="13" strokeOpacity=".7" />
    <path d="M50 26l5 19 19 5-19 5-5 19-5-19-19-5 19-5z" fill="currentColor" fillOpacity=".25" />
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
  const edge = { stroke: 'rgba(176,141,76,.8)', strokeWidth: '.8', strokeLinejoin: 'round' }
  return (
    <div className={`opening is-${phase}`} role="dialog" aria-label="دعوة خاصة">
      <div className="env-wrap">
        <p className="bismillah">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</p>
        <div className="env">
          <div className="env-back" />
          <div className="env-card"><Star size={22} /><span>عبدالرحمن &amp; إيمان</span></div>
          <svg className="env-front" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="gL" x1="0" x2="1"><stop offset="0" stopColor="#e6d8b8" /><stop offset="1" stopColor="#f2e8d0" /></linearGradient>
              <linearGradient id="gR" x1="1" x2="0"><stop offset="0" stopColor="#e6d8b8" /><stop offset="1" stopColor="#f2e8d0" /></linearGradient>
              <linearGradient id="gB" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stopColor="#f3e9d3" /><stop offset="1" stopColor="#fbf6ea" /></linearGradient>
            </defs>
            <path d="M0 0L150 112L0 200Z" fill="url(#gL)" {...edge} />
            <path d="M300 0L150 112L300 200Z" fill="url(#gR)" {...edge} />
            <path d="M0 200L150 100L300 200Z" fill="url(#gB)" {...edge} />
            <rect x=".4" y=".4" width="299.2" height="199.2" rx="10" fill="none" {...edge} />
          </svg>
          <div className="env-label" aria-hidden="true">عقد القران</div>
          <svg className="env-flap" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="gF" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fbf6ea" /><stop offset="1" stopColor="#efe4cc" /></linearGradient></defs>
            <path d="M0 0H300L150 112Z" fill="url(#gF)" {...edge} />
          </svg>
          <div className="seal" aria-hidden="true"><Star size={26} /></div>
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
          <section className="band lav hero">
            <div className="arch rise d1">
              <Rosette spin />
              <p className="eyebrow">بكل الحب والسرور</p>
              <p className="lead">نتشرف بدعوتكم لمشاركتنا<br />فرحة عقد قراننا</p>
              <h1 className="names gold">
                <span>عبدالرحمن</span><em>&amp;</em><span>إيمان</span>
              </h1>
              <Divider />
              <p className="date-line">الاثنين ٧ ديسمبر ٢٠٢٦</p>
            </div>
          </section>

          <Reveal as="section" className="band paper">
            <div className="inner">
              <h2>عقد القران</h2>
              <dl className="details">
                <div><dt>التاريخ</dt><dd>الاثنين، ٧ ديسمبر ٢٠٢٦</dd></div>
                <div><dt>المكان</dt><dd>مسجد السلام</dd></div>
                <div><dt>الموعد</dt><dd>عقب صلاة العشاء</dd></div>
              </dl>
            </div>
          </Reveal>

          <Reveal as="section" className="band dark">
            <div className="inner">
              <h2>العد التنازلي</h2>
              <Countdown />
            </div>
          </Reveal>

          <Reveal as="section" className="band paper">
            <div className="inner">
              <h2>الموقع</h2>
              <div className="panel">
                <Rosette size={56} />
                <p className="place">مسجد السلام</p>
                <p className="muted">يسعدنا أن نلقاكم في بيت من بيوت الله، فتكتمل بحضوركم الفرحة.</p>
                <a className="btn" href={MAPS_URL} target="_blank" rel="noopener noreferrer">عرض الموقع على الخريطة</a>
                <a className="btn ghost" href={CAL_URL} target="_blank" rel="noopener noreferrer">أضف المناسبة إلى تقويمك</a>
              </div>
            </div>
          </Reveal>

          <Reveal as="footer" className="band lav closing">
            <div className="arch">
              <Rosette size={64} />
              <p className="lead">حضوركم يتمم فرحتنا،<br />ودعواتكم تزيدها بركة.</p>
              <p className="lead">نسأل الله أن يبارك لنا<br />ويجمع بيننا في خير.</p>
              <p className="names small gold"><span>عبدالرحمن</span><em>&amp;</em><span>إيمان</span></p>
              <Divider />
            </div>
          </Reveal>
        </main>
      )}
    </>
  )
}
