// Single source of truth for the event. Everything shown on the page comes from here.

export const MAPS_URL = 'https://maps.app.goo.gl/TsrReGB65W12oUBq7'
// Coordinates of the mosque (taken from the Google Maps link above).
const LAT = 30.9747132
const LNG = 31.1953558
export const WAZE_URL = `https://waze.com/ul?ll=${LAT},${LNG}&navigate=yes`
export const APPLE_MAPS_URL = `https://maps.apple.com/?ll=${LAT},${LNG}&q=${encodeURIComponent('مسجد السلام')}`
// Optional: set the ceremony time as 'HH:MM' (24h, guest's local time), e.g. '20:00'.
// While null the event is all-day and the countdown targets the start of 7 Dec.
export const START_TIME = null
const [H, M] = START_TIME ? START_TIME.split(':').map(Number) : [0, 0]
export const TARGET = new Date(2026, 11, 7, H, M, 0)

const pad = (n) => String(n).padStart(2, '0')
const END_H = (H + 2) % 24 // timed events last two hours by default
const CAL_START = START_TIME ? `20261207T${pad(H)}${pad(M)}00` : '20261207'
const CAL_END = START_TIME ? `${H + 2 >= 24 ? '20261208' : '20261207'}T${pad(END_H)}${pad(M)}00` : '20261208'

export const EVENT = {
  title: 'عقد قران عبدالرحمن وإيمان',
  place: 'مسجد السلام',
  // Shown as written lines under the place name, and used as the calendar location.
  addressLines: ['المحلة الكبرى', 'محلة أبو علي', 'أمام الصباحي'],
  dateText: 'الاثنين، ٧ ديسمبر ٢٠٢٦',
  dateShort: 'الاثنين ٧ ديسمبر ٢٠٢٦',
  timeText: 'عقب صلاة العشاء',
  details: (url) =>
    'نتشرف بحضوركم ومشاركتنا فرحة عقد قران عبدالرحمن وإيمان.\nالموعد: عقب صلاة العشاء.\nالعنوان: ' + EVENT.addressLines.join(' - ') + '\nالموقع: ' + url,
}

const calLocation = [EVENT.place, ...EVENT.addressLines.slice().reverse()].join('، ')

// All-day event: Isha time varies, so "after Isha" lives in the description.
export const GOOGLE_CAL_URL =
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({
    action: 'TEMPLATE',
    text: EVENT.title,
    dates: `${CAL_START}/${CAL_END}`,
    location: calLocation,
    details: EVENT.details(MAPS_URL),
  }).toString()

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')

// Reminders: all-day events alert at 9am the day before and 9am on the day; timed events 1 day and 2 hours before.
function alarms() {
  const triggers = START_TIME ? ['-P1D', '-PT2H'] : ['-PT15H', 'PT9H']
  return triggers.flatMap((t) => [
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(EVENT.title), 'TRIGGER:' + t, 'END:VALARM',
  ])
}

// Standard .ics so Apple Calendar / Outlook work too.
export function downloadIcs() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Katb Ketab Invitation//AR',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:katb-ketab-20261207@invitation',
    'DTSTAMP:20261129T000000Z',
    START_TIME ? `DTSTART:${CAL_START}` : `DTSTART;VALUE=DATE:${CAL_START}`,
    START_TIME ? `DTEND:${CAL_END}` : `DTEND;VALUE=DATE:${CAL_END}`,
    'SUMMARY:' + esc(EVENT.title),
    'LOCATION:' + esc(calLocation),
    'DESCRIPTION:' + esc(EVENT.details(MAPS_URL)),
    'URL:' + MAPS_URL,
    ...alarms(),
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'katb-ketab.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
