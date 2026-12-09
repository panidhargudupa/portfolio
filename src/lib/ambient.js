// Built-in generative ambient music (Web Audio). No audio files, no copyright issues.
// Each "track" is a chord progression + tempo; soft pads, a gentle arpeggio and a little vinyl hiss.

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12)

export const PRESETS = {
  'Night Edit': { bpm: 72, chords: [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 59]] }, // Cmaj7 Am7 Fmaj7 G
  'Render Queue': { bpm: 64, chords: [[50, 57, 60, 65], [46, 53, 57, 62], [43, 50, 53, 58], [45, 52, 55, 61]] }, // Dm7 Bbmaj7 Gm7 A
  'Golden Hour': { bpm: 80, chords: [[52, 59, 63, 68], [49, 56, 59, 64], [45, 52, 56, 61], [47, 54, 57, 63]] }, // E C#m A B
}

export function createAmbient(ctx, out, presetName) {
  const preset = PRESETS[presetName]
  const beat = 60 / preset.bpm
  const bar = beat * 4
  const bus = ctx.createGain()
  bus.gain.value = 0
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 1800
  // simple feedback delay as "space"
  const delay = ctx.createDelay(2)
  delay.delayTime.value = beat * 0.75
  const fb = ctx.createGain()
  fb.gain.value = 0.35
  delay.connect(fb).connect(delay)
  bus.connect(filter)
  filter.connect(out)
  filter.connect(delay)
  delay.connect(out)

  // vinyl hiss
  const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
  const d = noiseBuf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.0008 ? 0.6 : 0.04)
  const noise = ctx.createBufferSource()
  noise.buffer = noiseBuf
  noise.loop = true
  const ng = ctx.createGain()
  ng.gain.value = 0.12
  const nf = ctx.createBiquadFilter()
  nf.type = 'highpass'
  nf.frequency.value = 3000
  noise.connect(nf).connect(ng).connect(bus)
  noise.start()

  const pad = (freq, t, dur) => {
    ;[-6, 6].forEach((det) => {
      const o = ctx.createOscillator()
      o.type = 'triangle'
      o.frequency.value = freq
      o.detune.value = det
      const g = ctx.createGain()
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.05, t + dur * 0.35)
      g.gain.linearRampToValueAtTime(0, t + dur)
      o.connect(g).connect(bus)
      o.start(t)
      o.stop(t + dur + 0.1)
    })
  }
  const pluck = (freq, t) => {
    const o = ctx.createOscillator()
    o.type = 'sine'
    o.frequency.value = freq
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, t + beat * 1.5)
    o.connect(g).connect(bus)
    o.start(t)
    o.stop(t + beat * 1.6)
  }

  let next = ctx.currentTime + 0.1
  let barIndex = 0
  let timer = null
  const schedule = () => {
    while (next < ctx.currentTime + bar * 1.5) {
      const chord = preset.chords[barIndex % preset.chords.length]
      chord.forEach((n) => pad(NOTE(n), next, bar * 1.05))
      // arpeggio: 8th notes walking up the chord an octave higher
      const order = [0, 1, 2, 3, 2, 1, 3, 2]
      order.forEach((k, i) => {
        if ((barIndex + i) % 3 === 2) return // leave space
        pluck(NOTE(chord[k] + 12), next + i * (beat / 2))
      })
      next += bar
      barIndex++
    }
  }
  schedule()
  timer = setInterval(schedule, 500)
  bus.gain.linearRampToValueAtTime(1, ctx.currentTime + 2)

  return {
    stop() {
      const t = ctx.currentTime
      bus.gain.cancelScheduledValues(t)
      bus.gain.setValueAtTime(bus.gain.value, t)
      bus.gain.linearRampToValueAtTime(0, t + 0.8)
      clearInterval(timer)
      setTimeout(() => { noise.stop(); bus.disconnect(); delay.disconnect() }, 1000)
    },
  }
}
