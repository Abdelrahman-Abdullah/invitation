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

// Wax seal outline: a softly scalloped, slightly irregular edge
const WAX = 'M' + Array.from({ length: 120 }, (_, i) => {
  const t = (i * 3 * Math.PI) / 180
  const r = 45 + 2.6 * Math.sin(15 * t) + 0.9 * Math.sin(7 * t + 1)
  return `${(50 + r * Math.cos(t)).toFixed(1)} ${(50 + r * Math.sin(t)).toFixed(1)}`
}).join('L') + 'Z'

const foilStops = (
  <>
    <stop offset="0" stopColor="#a98544" /><stop offset=".3" stopColor="#efdc9f" />
    <stop offset=".55" stopColor="#c9a45c" /><stop offset=".8" stopColor="#f6e9bc" /><stop offset="1" stopColor="#a98544" />
  </>
)

function WaxSeal() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="wx" cx=".35" cy=".28" r=".9">
          <stop offset="0" stopColor="#f8edc9" /><stop offset=".42" stopColor="#dcc182" /><stop offset=".8" stopColor="#b48f4e" /><stop offset="1" stopColor="#8a6a2e" />
        </radialGradient>
        <radialGradient id="dish" cx=".6" cy=".7" r=".9">
          <stop offset="0" stopColor="#ecd698" /><stop offset="1" stopColor="#a88442" />
        </radialGradient>
      </defs>
      <path d={WAX} fill="url(#wx)" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,246,214,.75)" strokeWidth="1" transform="translate(-.5 -.5)" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(88,62,18,.4)" strokeWidth="1" transform="translate(.6 .7)" />
      <circle cx="50" cy="50" r="31" fill="url(#dish)" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="rgba(88,62,18,.5)" strokeWidth=".8" transform="translate(.4 .5)" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="rgba(255,246,214,.7)" strokeWidth=".7" transform="translate(-.4 -.4)" />
      <circle cx="50" cy="50" r="34.6" fill="none" stroke="rgba(88,62,18,.5)" strokeWidth="1.5" strokeDasharray=".1 3.2" strokeLinecap="round" />
      <circle cx="50" cy="50" r="22" fill="none" stroke="rgba(88,62,18,.28)" strokeWidth=".7" />
    </svg>
  )
}

function Opening({ phase, onOpen }) {
  const edge = { stroke: 'url(#foil)', strokeWidth: '.7', strokeLinejoin: 'round' }
  return (
    <div className={`opening is-${phase}`} role="dialog" aria-label="دعوة خاصة">
      <div className="env-wrap">
        <p className="bismillah">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</p>
        <div className="env">
          <div className="env-back" />
          <div className="env-card"><span>عبدالرحمن &amp; إيمان</span></div>
          <svg className="env-front" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <clipPath id="rr"><rect width="300" height="200" rx="10" /></clipPath>
              <linearGradient id="foil" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="200">{foilStops}</linearGradient>
              <linearGradient id="gL" x1="0" x2="1"><stop offset="0" stopColor="#b9a6da" /><stop offset=".6" stopColor="#d3c6ea" /><stop offset="1" stopColor="#e3d9f2" /></linearGradient>
              <linearGradient id="gR" x1="1" x2="0"><stop offset="0" stopColor="#b9a6da" /><stop offset=".6" stopColor="#d3c6ea" /><stop offset="1" stopColor="#e3d9f2" /></linearGradient>
              <linearGradient id="gB" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stopColor="#ecdfc2" /><stop offset="1" stopColor="#fbf6e9" /></linearGradient>
              <linearGradient id="lite" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".22" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3c2a5c" stopOpacity=".14" /></linearGradient>
              <filter id="grain" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3" stitchTiles="stitch" />
                <feColorMatrix values="0 0 0 0 .3  0 0 0 0 .25  0 0 0 0 .4  0 0 0 .1 0" />
              </filter>
              <path id="dm" d="M0-2.6L2.6 0 0 2.6-2.6 0Z" />
            </defs>
            <g clipPath="url(#rr)">
              <path d="M0 0L150 104L0 200Z" fill="url(#gL)" {...edge} />
              <path d="M300 0L150 104L300 200Z" fill="url(#gR)" {...edge} />
              <path d="M0 200L150 104L300 200Z" fill="url(#gB)" {...edge} />
              <rect width="300" height="200" fill="#fff" filter="url(#grain)" />
              <rect width="300" height="200" fill="url(#lite)" />
            </g>
            <rect x="9" y="9" width="282" height="182" rx="5" fill="none" stroke="url(#foil)" strokeWidth=".5" />
            <rect x=".4" y=".4" width="299.2" height="199.2" rx="10" fill="none" {...edge} />
            {[[9, 9], [291, 9], [9, 191], [291, 191]].map(([x, y]) => <use key={x + '-' + y} href="#dm" x={x} y={y} fill="url(#foil)" />)}
          </svg>
          <div className="env-label" aria-hidden="true">عقد القران</div>
          <svg className="env-flap" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="foil2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="200">{foilStops}</linearGradient>
              <linearGradient id="gF" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f1e5cb" /></linearGradient>
              <filter id="blur" x="-5%" y="-5%" width="110%" height="120%"><feGaussianBlur stdDeviation="2.6" /></filter>
            </defs>
            <path d="M0 4H300L150 120Z" fill="rgba(60,40,90,.32)" filter="url(#blur)" />
            <path d="M0 0H300L150 116Z" fill="url(#gF)" stroke="url(#foil2)" strokeWidth=".8" strokeLinejoin="round" />
            <path d="M17 9H283L150 105Z" fill="none" stroke="url(#foil2)" strokeWidth=".5" strokeLinejoin="round" />
          </svg>
          <div className="seal" aria-hidden="true"><WaxSeal /></div>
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
