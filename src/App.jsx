import { useEffect, useState } from 'react'
import { EVENT, MAPS_URL, WAZE_URL, APPLE_MAPS_URL, GOOGLE_CAL_URL, downloadIcs } from './config.js'
import { reducedMotion, useScrollVar } from './hooks.js'
import Reveal from './components/Reveal.jsx'
import Countdown from './components/Countdown.jsx'
import Opening from './components/Opening.jsx'
import { Divider, Sprig } from './components/Ornaments.jsx'
import { downloadStoryCard } from './storyCard.js'

const SEEN = 'invitation-seen'
const seenBefore = () => {
  try {
    if (new URLSearchParams(location.search).has('intro')) return false
    return localStorage.getItem(SEEN) === '1'
  } catch { return false }
}
const markSeen = () => { try { localStorage.setItem(SEEN, '1') } catch { /* private mode */ } }

const Names = ({ className = '' }) => (
  <p className={`names ${className}`}>
    <span>عبدالرحمن</span><em>&amp;</em><span>إيمان</span>
  </p>
)

export default function App() {
  const [quick] = useState(seenBefore)
  const [phase, setPhase] = useState(quick ? 'open' : 'closed') // closed -> opening -> open
  useScrollVar(phase !== 'closed')

  useEffect(() => {
    document.body.style.overflow = phase === 'open' ? '' : 'hidden'
  }, [phase])

  const open = () => {
    markSeen()
    setPhase('opening')
    setTimeout(() => { setPhase('open'); window.scrollTo(0, 0) }, reducedMotion() ? 200 : 2600)
  }

  const [shared, setShared] = useState('')
  const share = async () => {
    const data = { title: EVENT.title, text: 'دعوة لحضور ' + EVENT.title, url: window.location.href }
    try {
      if (navigator.share) { await navigator.share(data); return }
      await navigator.clipboard.writeText(data.url)
      setShared('تم نسخ الرابط')
    } catch (err) {
      if (err?.name === 'AbortError') return
      setShared('تعذّر النسخ، انسخ الرابط من شريط العنوان')
    }
    setTimeout(() => setShared(''), 2500)
  }

  const next = () => document.getElementById('verse')?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })

  return (
    <>
      {phase !== 'open' && <Opening phase={phase} onOpen={open} />}
      {phase !== 'closed' && (
        <main className={`page ${quick ? 'quick' : ''}`}>
          <section className="hero">
            <div className="hero-bg" aria-hidden="true" />
            <div className="frame">
              <div className="frame-inner">
                <p className="eyebrow rise" style={{ '--d': 1.0 }}>بكل الحب والسرور</p>
                <p className="lead rise" style={{ '--d': 1.2 }}>نتشرف بدعوتكم لمشاركتنا<br />فرحة عقد قراننا</p>
                <h1 className="rise" style={{ '--d': 1.5 }}>
                  <Names />
                </h1>
                <div className="rise" style={{ '--d': 1.8 }}><Divider /></div>
                <p className="date-line rise" style={{ '--d': 1.9 }}>{EVENT.dateShort}</p>
              </div>
              <div className="drift drift-a" aria-hidden="true"><Sprig className="sway" /></div>
              <div className="drift drift-b" aria-hidden="true"><Sprig className="sway alt" /></div>
            </div>
            <button className="cue rise" style={{ '--d': 2.4 }} onClick={next} aria-label="تابع للأسفل">
              <span />
            </button>
          </section>

          <Reveal as="section" className="band" id="verse">
            <div className="inner">
              <p className="ayah">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ</p>
              <p className="en" lang="en">And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.</p>
              <p className="ref">[الروم: ٢١]</p>
              <Divider />
              <p className="ayah big">وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
              <p className="en" lang="en">And We created you in pairs</p>
              <p className="ref">[النبأ: ٨]</p>
              <p className="en agree" lang="en">This agreement was made on The 7 of Dec. 2026<br />to certify the marriage of</p>
              <p className="script" lang="en">Abdelrahman &amp; Eman</p>
              <div className="sig" aria-hidden="true"><span>العريس</span><span>العروس</span></div>
              <img className="prints" src="/img/prints.webp" alt="بصمتا العريس والعروس تلتقيان" width="420" height="240" loading="lazy" onError={(e) => { e.currentTarget.hidden = true }} />
            </div>
          </Reveal>

          <Reveal as="section" className="band tint">
            <div className="inner wide">
              <h2>عقد القران</h2>
              <dl className="details">
                <div><dt>التاريخ</dt><dd>{EVENT.dateText}</dd></div>
                <div><dt>المكان</dt><dd>{EVENT.place}</dd></div>
                <div><dt>الموعد</dt><dd>{EVENT.timeText}</dd></div>
              </dl>
            </div>
          </Reveal>

          <Reveal as="section" className="band">
            <div className="inner wide">
              <h2>العد التنازلي</h2>
              <Countdown />
            </div>
          </Reveal>

          <Reveal as="section" className="band tint" id="location">
            <div className="inner">
              <h2>الموقع</h2>
              <div className="panel">
                <p className="place">{EVENT.place}</p>
                <address className="address">
                  {EVENT.addressLines.map((l) => <span key={l}>{l}</span>)}
                </address>
                <p className="muted">يسعدنا أن نلقاكم في بيت من بيوت الله، فتكتمل بحضوركم الفرحة.</p>
                <a className="btn" href={MAPS_URL} target="_blank" rel="noopener noreferrer">عرض الموقع على الخريطة</a>
                <p className="maplinks">
                  <a href={WAZE_URL} target="_blank" rel="noopener noreferrer">Waze</a>
                  <span aria-hidden="true">·</span>
                  <a href={APPLE_MAPS_URL} target="_blank" rel="noopener noreferrer">خرائط Apple</a>
                </p>
                <a className="btn ghost" href={GOOGLE_CAL_URL} target="_blank" rel="noopener noreferrer">أضف المناسبة إلى تقويمك</a>
                <button type="button" className="textlink" onClick={downloadIcs}>تنزيل ملف التقويم مع تذكير (iCal)</button>
              </div>
            </div>
          </Reveal>

          <Reveal as="footer" className="band closing">
            <div className="inner">
              <p className="lead">حضوركم يتمم فرحتنا،<br />ودعواتكم تزيدها بركة.</p>
              <p className="lead">نسأل الله أن يبارك لنا<br />ويجمع بيننا في خير.</p>
              <Names className="small" />
              <Divider />
              <button type="button" className="btn ghost share" onClick={share}>شارك الدعوة</button>
              <button type="button" className="textlink" onClick={downloadStoryCard}>تنزيل بطاقة للمشاركة (صورة)</button>
              <p className="toast" role="status" aria-live="polite">{shared}</p>
            </div>
            <Sprig className="foot foot-a" />
            <Sprig className="foot foot-b" />
          </Reveal>
        </main>
      )}
    </>
  )
}
