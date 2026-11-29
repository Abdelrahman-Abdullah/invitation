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
    <stop offset="0" stopColor="#99539a" /><stop offset=".3" stopColor="#d7b6d8" />
    <stop offset=".55" stopColor="#b272b3" /><stop offset=".8" stopColor="#d6c1be" /><stop offset="1" stopColor="#99539a" />
  </>
)

// Monogram initials, in this order: alef (Eman) then ain (Abdelrahman). Change here to customise.
const MONO = ['ا', 'ع']

const Mono = ({ dx = 0, dy = 0, fill, cut }) => (
  <g transform={`translate(${dx} ${dy})`} fill={fill} fontFamily="Amiri, serif" fontWeight="700" textAnchor="middle">
    <text x="43" y="52" fontSize="42">{MONO[1]}</text>
    <text x="54" y="66" fontSize="46" stroke={cut} strokeWidth={cut ? 1.3 : 0} paintOrder="stroke">{MONO[0]}</text>
  </g>
)

function WaxSeal() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="wx" cx=".35" cy=".26" r=".95">
          <stop offset="0" stopColor="#ddccc9" /><stop offset=".4" stopColor="#c798c8" /><stop offset=".78" stopColor="#a057a2" /><stop offset="1" stopColor="#6c3a6d" />
        </radialGradient>
        <radialGradient id="dish" cx=".62" cy=".72" r=".95">
          <stop offset="0" stopColor="#c290c3" /><stop offset="1" stopColor="#894a8a" />
        </radialGradient>
        <linearGradient id="ink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0d0ce" /><stop offset=".5" stopColor="#d2acd3" /><stop offset="1" stopColor="#b170b2" />
        </linearGradient>
        <filter id="bevel" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.7" result="b" />
          <feSpecularLighting in="b" surfaceScale="4" specularConstant=".75" specularExponent="24" lightingColor="#e3d5d3" result="sp">
            <fePointLight x="18" y="10" z="70" />
          </feSpecularLighting>
          <feComposite in="sp" in2="SourceAlpha" operator="in" result="sp2" />
          <feComposite in="SourceGraphic" in2="sp2" operator="arithmetic" k1="0" k2="1" k3=".85" k4="0" />
        </filter>
        <radialGradient id="shine" cx=".3" cy=".22" r=".45"><stop offset="0" stopColor="#ffffff" stopOpacity=".5" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
      </defs>
      <g filter="url(#bevel)">
        <path d={WAX} fill="url(#wx)" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(226,212,210,.7)" strokeWidth="1" transform="translate(-.5 -.5)" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(62,34,62,.42)" strokeWidth="1" transform="translate(.6 .7)" />
        <circle cx="50" cy="50" r="31" fill="url(#dish)" />
        <circle cx="50" cy="50" r="31" fill="none" stroke="rgba(62,34,62,.55)" strokeWidth=".9" transform="translate(.4 .5)" />
        <circle cx="50" cy="50" r="31" fill="none" stroke="rgba(226,212,210,.65)" strokeWidth=".7" transform="translate(-.4 -.4)" />
        <circle cx="50" cy="50" r="34.6" fill="none" stroke="rgba(62,34,62,.5)" strokeWidth="1.5" strokeDasharray=".1 3.2" strokeLinecap="round" />
      </g>
      <Mono dx=".9" dy="1.1" fill="rgba(44,24,44,.6)" />
      <Mono dx="-.5" dy="-.6" fill="rgba(229,216,215,.9)" />
      <Mono fill="url(#ink)" cut="rgba(90,49,91,.6)" />
      <ellipse cx="34" cy="26" rx="17" ry="9" fill="url(#shine)" transform="rotate(-28 34 26)" />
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
              <linearGradient id="gL" x1="0" x2="1"><stop offset="0" stopColor="#cca3cd" /><stop offset=".6" stopColor="#d2bbb8" /><stop offset="1" stopColor="#ddccc9" /></linearGradient>
              <linearGradient id="gR" x1="1" x2="0"><stop offset="0" stopColor="#cca3cd" /><stop offset=".6" stopColor="#d2bbb8" /><stop offset="1" stopColor="#ddccc9" /></linearGradient>
              <linearGradient id="gB" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stopColor="#d4bfbc" /><stop offset="1" stopColor="#e8dcda" /></linearGradient>
              <linearGradient id="lite" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".22" /><stop offset=".55" stopColor="#ffffff" stopOpacity="0" /><stop offset="1" stopColor="#562f57" stopOpacity=".14" /></linearGradient>
              <filter id="grain" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3" stitchTiles="stitch" />
                <feColorMatrix values="0 0 0 0 .3  0 0 0 0 .25  0 0 0 0 .4  0 0 0 .15 0" />
              </filter>
              <filter id="fiber" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency=".014 .75" numOctaves="2" seed="8" />
                <feColorMatrix values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .4  0 0 0 .1 0" />
              </filter>
              <linearGradient id="glint" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="0">
                <stop offset="0" stopColor="#e2d4d2" stopOpacity="0" /><stop offset=".2" stopColor="#e2d4d2" stopOpacity=".95" /><stop offset=".38" stopColor="#e2d4d2" stopOpacity="0" />
                <stop offset=".66" stopColor="#e2d4d2" stopOpacity="0" /><stop offset=".82" stopColor="#e2d4d2" stopOpacity=".95" /><stop offset="1" stopColor="#e2d4d2" stopOpacity="0" />
              </linearGradient>
              <path id="dm" d="M0-2.6L2.6 0 0 2.6-2.6 0Z" />
            </defs>
            <g clipPath="url(#rr)">
              <path d="M0 0L150 104L0 200Z" fill="url(#gL)" {...edge} />
              <path d="M300 0L150 104L300 200Z" fill="url(#gR)" {...edge} />
              <path d="M0 200L150 104L300 200Z" fill="url(#gB)" {...edge} />
              <rect width="300" height="200" fill="#ffffff" filter="url(#grain)" />
              <rect width="300" height="200" fill="#ffffff" filter="url(#fiber)" />
              <rect width="300" height="200" fill="url(#lite)" />
              <path d="M0 0L150 104L300 0M0 200L150 104L300 200" fill="none" stroke="rgba(84,45,84,.2)" strokeWidth="2.2" transform="translate(0 1.5)" />
            </g>
            <path d="M0 0L150 104L300 0M0 200L150 104L300 200" fill="none" stroke="url(#glint)" strokeWidth=".9" />
            <rect x="9" y="9" width="282" height="182" rx="5" fill="none" stroke="url(#foil)" strokeWidth=".5" />
            <rect x=".4" y=".4" width="299.2" height="199.2" rx="10" fill="none" {...edge} />
            {[[9, 9], [291, 9], [9, 191], [291, 191]].map(([x, y]) => <use key={x + '-' + y} href="#dm" x={x} y={y} fill="url(#foil)" />)}
          </svg>
          <div className="env-label" aria-hidden="true">عقد القران</div>
          <svg className="env-flap" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="foil2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="200">{foilStops}</linearGradient>
              <linearGradient id="gF" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ece3e1" /><stop offset="1" stopColor="#d7c3c0" /></linearGradient>
              <linearGradient id="glint2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="0"><stop offset="0" stopColor="#e2d4d2" stopOpacity="0" /><stop offset=".25" stopColor="#e2d4d2" stopOpacity=".95" /><stop offset=".45" stopColor="#e2d4d2" stopOpacity="0" /><stop offset=".6" stopColor="#e2d4d2" stopOpacity="0" /><stop offset=".78" stopColor="#e2d4d2" stopOpacity=".95" /><stop offset="1" stopColor="#e2d4d2" stopOpacity="0" /></linearGradient>
              <filter id="blur" x="-5%" y="-5%" width="110%" height="120%"><feGaussianBlur stdDeviation="2.6" /></filter>
            </defs>
            <path d="M0 4H300L150 120Z" fill="rgba(84,45,84,.32)" filter="url(#blur)" />
            <path d="M0 0H300L150 116Z" fill="url(#gF)" stroke="url(#foil2)" strokeWidth=".8" strokeLinejoin="round" />
            <path d="M0 0H300L150 116Z" fill="none" stroke="url(#glint2)" strokeWidth=".9" strokeLinejoin="round" />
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
            <img className="emb top" src="/img/emb-top.webp" alt="" aria-hidden="true" width="905" height="160" />
            <img className="flower" src="/img/flower.webp" alt="" aria-hidden="true" />
            <div className="arch rise d1">
              <p className="eyebrow">بكل الحب والسرور</p>
              <p className="lead">نتشرف بدعوتكم لمشاركتنا<br />فرحة عقد قراننا</p>
              <h1 className="names">
                <span>عبدالرحمن</span><em>&amp;</em><span>إيمان</span>
              </h1>
              <Divider />
              <p className="date-line">الاثنين ٧ ديسمبر ٢٠٢٦</p>
            </div>
          </section>

          <Reveal as="section" className="band paper">
            <div className="inner">
              <p className="ayah">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ</p>
              <p className="en" lang="en">And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.</p>
              <p className="ref">[الروم: ٢١]</p>
              <p className="ayah big">وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
              <p className="en" lang="en">And We created you in pairs</p>
              <p className="ref">[النبأ: ٨]</p>
              <p className="en agree" lang="en">This agreement was made on The 7 of Dec. 2026<br />to certify the marriage of</p>
              <p className="script" lang="en">Abdelrahman &amp; Eman</p>
              <div className="sig" aria-hidden="true"><span>العريس</span><span>العروس</span></div>
              <img className="prints" src="/img/prints.webp" alt="بصمتا العريس والعروس تلتقيان" />
            </div>
          </Reveal>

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
                <p className="place">مسجد السلام</p>
                <p className="muted">يسعدنا أن نلقاكم في بيت من بيوت الله، فتكتمل بحضوركم الفرحة.</p>
                <a className="btn" href={MAPS_URL} target="_blank" rel="noopener noreferrer">عرض الموقع على الخريطة</a>
                <a className="btn ghost" href={CAL_URL} target="_blank" rel="noopener noreferrer">أضف المناسبة إلى تقويمك</a>
              </div>
            </div>
          </Reveal>

          <Reveal as="footer" className="band lav closing">
            <img className="emb bot" src="/img/emb-bot.webp" alt="" aria-hidden="true" />
            <div className="arch">
              <p className="lead">حضوركم يتمم فرحتنا،<br />ودعواتكم تزيدها بركة.</p>
              <p className="lead">نسأل الله أن يبارك لنا<br />ويجمع بيننا في خير.</p>
              <p className="names small gold"><span>عبدالرحمن</span><em>&amp;</em><span>إيمان</span></p>
              <Divider />
            </div>
            <img className="couple" src="/img/couple.webp" alt="" aria-hidden="true" />
          </Reveal>
        </main>
      )}
    </>
  )
}
