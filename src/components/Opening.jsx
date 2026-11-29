import { useEffect, useRef } from 'react'
import { SoundIcon } from './Ornaments.jsx'

// A closed arch (same shape as the invitation frame). Its two doors swing open onto the page.
export default function Opening({ phase, onOpen, muted, onToggleSound }) {
  const btn = useRef(null)
  useEffect(() => { btn.current?.focus({ preventScroll: true }) }, [])

  return (
    <div className={`opening is-${phase}`} role="dialog" aria-modal="true" aria-label="دعوة خاصة">
      <div className="gate">
        <span className="door door-r" aria-hidden="true" />
        <span className="door door-l" aria-hidden="true" />
        <div className="gate-body">
          <p className="bismillah">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</p>
          <span className="seal" aria-hidden="true"><b>ع</b><b>إ</b></span>
          <p className="opening-names">عبدالرحمن <i>&amp;</i> إيمان</p>
          <p className="private">دعوة خاصة</p>
          <button ref={btn} className="btn" onClick={onOpen} disabled={phase !== 'closed'}>افتح الدعوة</button>
        </div>
      </div>
      <button type="button" className="sound-toggle" onClick={onToggleSound} aria-pressed={!muted} aria-label={muted ? 'تشغيل الصوت' : 'كتم الصوت'}>
        <SoundIcon on={!muted} />
      </button>
    </div>
  )
}
