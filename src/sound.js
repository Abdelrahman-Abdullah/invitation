// A very soft synthesized "doors opening" sound: no audio file, nothing to download.
export function playOpenSound() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    const ctx = new AC()
    const t = ctx.currentTime
    const out = ctx.createGain()
    out.gain.value = 0.55
    out.connect(ctx.destination)

    const tone = (type, f0, f1, at, dur, vol) => {
      const o = ctx.createOscillator(), g = ctx.createGain()
      o.type = type
      o.frequency.setValueAtTime(f0, t + at)
      o.frequency.exponentialRampToValueAtTime(f1, t + at + dur)
      g.gain.setValueAtTime(0.0001, t + at)
      g.gain.exponentialRampToValueAtTime(vol, t + at + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, t + at + dur)
      o.connect(g); g.connect(out)
      o.start(t + at); o.stop(t + at + dur + 0.05)
    }

    tone('sine', 150, 55, 0, 0.3, 0.14) // soft latch
    const len = Math.floor(ctx.sampleRate * 1.4)
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    const src = ctx.createBufferSource(); src.buffer = buf
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8
    f.frequency.setValueAtTime(400, t + 0.45); f.frequency.exponentialRampToValueAtTime(1800, t + 1.8)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t + 0.45)
    g.gain.exponentialRampToValueAtTime(0.05, t + 1.0)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.85)
    src.connect(f); f.connect(g); g.connect(out); src.start(t + 0.45)
    tone('sine', 784, 784, 1.5, 1.6, 0.05) // gentle chime
    tone('sine', 1175, 1175, 1.62, 1.5, 0.03)
    setTimeout(() => ctx.close(), 4000)
  } catch { /* sound is optional */ }
}
