import { useEffect, useRef } from 'react'
import { Star } from './Ornaments.jsx'

// Two quiet veils that part like curtains. Content fades first, then the veils slide away.
export default function Opening({ phase, onOpen }) {
  const btn = useRef(null)
  useEffect(() => { btn.current?.focus({ preventScroll: true }) }, [])

  return (
    <div className={`opening is-${phase}`} role="dialog" aria-modal="true" aria-label="دعوة خاصة">
      <div className="veil veil-r" />
      <div className="veil veil-l" />
      <div className="opening-frame" aria-hidden="true" />
      <div className="opening-body">
        <p className="bismillah">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</p>
        <div className="monogram" aria-hidden="true">
          <Star size={20} />
          <span className="opening-names">عبدالرحمن <i>&amp;</i> إيمان</span>
        </div>
        <p className="private">دعوة خاصة</p>
        <button ref={btn} className="btn" onClick={onOpen} disabled={phase !== 'closed'}>افتح الدعوة</button>
      </div>
    </div>
  )
}
