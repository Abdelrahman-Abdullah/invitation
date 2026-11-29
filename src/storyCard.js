import { EVENT } from './config.js'

// Draws a 1080x1920 invitation card (WhatsApp status / Instagram story) and downloads it as PNG.
export async function downloadStoryCard() {
  await Promise.all([
    document.fonts.load('700 100px "Aref Ruqaa"', 'عبدالرحمن إيمان'),
    document.fonts.load('400 40px Amiri', EVENT.dateShort),
  ])
  const W = 1080, H = 1920
  const cv = document.createElement('canvas')
  cv.width = W; cv.height = H
  const g = cv.getContext('2d')
  g.direction = 'rtl'
  g.textAlign = 'center'
  g.textBaseline = 'alphabetic'

  const bg = g.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, '#fbf7ef'); bg.addColorStop(1, '#f1e5dd')
  g.fillStyle = bg; g.fillRect(0, 0, W, H)

  // arch frame (double line)
  const arch = (x, y, w, h, r) => {
    g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + r)
    g.arc(x + w / 2, y + r, r, Math.PI, 0); g.lineTo(x + w, y + h); g.closePath()
  }
  g.strokeStyle = '#b8975a'; g.lineWidth = 3; arch(130, 330, 820, 1260, 410); g.stroke()
  g.globalAlpha = .4; g.lineWidth = 2; arch(150, 350, 780, 1220, 390); g.stroke(); g.globalAlpha = 1

  const text = (s, y, font, color) => { g.font = font; g.fillStyle = color; g.fillText(s, W / 2, y) }
  text('بكل الحب والسرور', 620, '400 58px Amiri, serif', '#86683a')
  text('نتشرف بدعوتكم لمشاركتنا', 730, '400 48px Amiri, serif', '#76675a')
  text('فرحة عقد قراننا', 800, '400 48px Amiri, serif', '#76675a')
  text('عبدالرحمن', 1050, '700 170px "Aref Ruqaa", Amiri, serif', '#4a3d36')
  text('&', 1140, '400 70px Amiri, serif', '#b8975a')
  text('إيمان', 1300, '700 170px "Aref Ruqaa", Amiri, serif', '#4a3d36')
  g.strokeStyle = '#b8975a'; g.lineWidth = 2
  g.beginPath(); g.moveTo(400, 1380); g.lineTo(680, 1380); g.stroke()
  text(EVENT.dateShort, 1460, '400 56px Amiri, serif', '#86683a')
  text(EVENT.place + ' · ' + EVENT.timeText, 1530, '400 44px Amiri, serif', '#76675a')

  const blob = await new Promise((res) => cv.toBlob(res, 'image/png'))
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = 'invitation-story.png'
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
