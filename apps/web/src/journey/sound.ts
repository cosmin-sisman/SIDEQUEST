// The blind listen's sound: a short loop synthesised in the browser from an artist's genres.
// It is not a recording of anyone, and the screen says so. The same artist always sounds the same.
import type { Genre } from '@sidequest/contracts'

type Style = {
  bpm: number
  /** 16 steps a bar: 1 = hit. */
  kick: string
  snare: string
  hat: string
  bass: string
  wave: OscillatorType
  /** Chord stabs (short) or a pad (long), in beats. */
  chordBeats: number
  cutoff: number
  swing: number
}

const STYLES: Record<string, Style> = {
  pop: { bpm: 112, kick: 'x...x...x...x...', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bass: 'x..x..x.x..x..x.', wave: 'triangle', chordBeats: 2, cutoff: 2400, swing: 0 },
  electronic: { bpm: 120, kick: 'x...x...x...x...', snare: '....x.......x..x', hat: '..x...x...x...x.', bass: 'x.x...x.x.x...x.', wave: 'sawtooth', chordBeats: 1, cutoff: 1800, swing: 0 },
  indie: { bpm: 94, kick: 'x.....x.x.......', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bass: 'x.....x.x...x...', wave: 'triangle', chordBeats: 4, cutoff: 1500, swing: 0.12 },
  techno: { bpm: 134, kick: 'x...x...x...x...', snare: '............x...', hat: '..x...x...x...x.', bass: '.xx..xx..xx..xx.', wave: 'sawtooth', chordBeats: 0.5, cutoff: 900, swing: 0 },
  house: { bpm: 123, kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...x.', bass: '..x..x....x..x..', wave: 'square', chordBeats: 0.75, cutoff: 1600, swing: 0.08 },
  hiphop: { bpm: 88, kick: 'x......x..x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.xx', bass: 'x......x..x.....', wave: 'sine', chordBeats: 4, cutoff: 1200, swing: 0.18 },
  trap: { bpm: 140, kick: 'x.........x.....', snare: '........x.......', hat: 'x.x.x.xxx.x.xxxx', bass: 'x.........x.....', wave: 'sine', chordBeats: 4, cutoff: 1000, swing: 0 },
  'drum-and-bass': { bpm: 172, kick: 'x.........x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bass: 'x...x.....x...x.', wave: 'sawtooth', chordBeats: 4, cutoff: 1100, swing: 0 },
  rock: { bpm: 128, kick: 'x.x.....x.x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bass: 'x.x.x.x.x.x.x.x.', wave: 'sawtooth', chordBeats: 2, cutoff: 2000, swing: 0 },
}

/** Four-chord loops as semitones over the root; minor and major colours. */
const PROGRESSIONS = [
  [[0, 3, 7, 10], [8, 12, 15, 19], [3, 7, 10, 14], [10, 14, 17, 21]],
  [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]],
  [[0, 3, 7, 10], [5, 8, 12, 15], [8, 12, 15, 19], [7, 10, 14, 17]],
]

const hash = (text: string) => [...text].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261)
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

export interface Loop {
  /** 0–1 loudness in a few bands, for the picture. */
  levels(bands: number): number[]
  stop(): void
}

/** Starts an artist's loop. Call it from a tap: browsers keep audio silent otherwise. */
export function playArtist(artistId: string, genres: readonly Genre[]): Loop {
  const audio = new AudioContext()
  void audio.resume()
  const style = STYLES[genres[0] ?? 'pop'] ?? STYLES.pop!
  const second = STYLES[genres[1] ?? ''] ?? style
  const seed = hash(artistId)
  const root = 45 + (seed % 8)
  const chords = PROGRESSIONS[seed % PROGRESSIONS.length]!
  const melody = Array.from({ length: 16 }, (_, i) => ((seed >> (i % 24)) & 3) === 0)

  const out = audio.createGain()
  out.gain.setValueAtTime(0, audio.currentTime)
  out.gain.linearRampToValueAtTime(0.5, audio.currentTime + 0.4)
  const squash = audio.createDynamicsCompressor()
  const analyser = audio.createAnalyser()
  analyser.fftSize = 256
  analyser.smoothingTimeConstant = 0.82
  out.connect(squash).connect(analyser).connect(audio.destination)

  const echo = audio.createDelay(1)
  echo.delayTime.value = (60 / style.bpm) * 0.75
  const feedback = audio.createGain()
  feedback.gain.value = 0.35
  echo.connect(feedback).connect(echo)
  echo.connect(out)

  const noise = audio.createBuffer(1, audio.sampleRate / 2, audio.sampleRate)
  const samples = noise.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1

  const envelope = (at: number, peak: number, length: number, to: AudioNode = out) => {
    const gain = audio.createGain()
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(peak, at + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
    gain.connect(to)
    return gain
  }
  const tone = (type: OscillatorType, freq: number, at: number, length: number, to: AudioNode) => {
    const osc = audio.createOscillator()
    osc.type = type
    osc.frequency.setValueAtTime(freq, at)
    osc.connect(to)
    osc.start(at)
    osc.stop(at + length + 0.05)
    return osc
  }
  const kick = (at: number) => tone('sine', 140, at, 0.3, envelope(at, 0.9, 0.3)).frequency.exponentialRampToValueAtTime(42, at + 0.12)
  const hiss = (at: number, peak: number, length: number, highpass: number) => {
    const source = audio.createBufferSource()
    source.buffer = noise
    const filter = audio.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.value = highpass
    source.connect(filter).connect(envelope(at, peak, length))
    source.start(at)
    source.stop(at + length + 0.05)
  }
  const lowpass = (freq: number, to: AudioNode) => {
    const filter = audio.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = freq
    filter.Q.value = 4
    filter.connect(to)
    return filter
  }

  const step = 60 / style.bpm / 4
  let index = 0
  let nextAt = audio.currentTime + 0.08
  const schedule = () => {
    while (nextAt < audio.currentTime + 0.2) {
      const i = index % 16
      const bar = Math.floor(index / 16)
      const at = nextAt + (i % 2 === 1 ? step * style.swing : 0)
      const chord = chords[bar % chords.length]!
      // The first bar is the chords alone: the song opens, then drops.
      const full = bar > 0
      if (full && style.kick[i] === 'x') kick(at)
      if (full && style.snare[i] === 'x') hiss(at, 0.4, 0.18, 1500)
      if (full && second.hat[i] === 'x') hiss(at, 0.12, 0.05, 7000)
      if (full && style.bass[i] === 'x') tone(style.wave, hz(root - 12 + chord[0]!), at, 0.22, lowpass(420, envelope(at, 0.5, step * 2.4)))
      if (i % (style.chordBeats * 4) === 0 || (style.chordBeats < 1 && i % 4 === 2)) {
        const length = Math.max(0.2, style.chordBeats * step * 4)
        for (const note of chord) tone(second.wave, hz(root + 12 + note), at, length, lowpass(style.cutoff, envelope(at, 0.09, length)))
      }
      if (melody[i] && bar % 4 !== 3) {
        const note = chord[(i + bar) % chord.length]! + 24
        tone('triangle', hz(root + note), at, 0.25, envelope(at, 0.11, 0.25, echo))
      }
      index += 1
      nextAt += step
    }
  }
  schedule()
  const timer = setInterval(schedule, 40)

  const data = new Uint8Array(analyser.frequencyBinCount)
  let stopped = false
  return {
    levels(bands) {
      analyser.getByteFrequencyData(data)
      const width = Math.floor((data.length * 0.6) / bands)
      return Array.from({ length: bands }, (_, b) => data.slice(b * width, (b + 1) * width).reduce((s, v) => s + v, 0) / width / 255)
    },
    stop() {
      if (stopped) return
      stopped = true
      clearInterval(timer)
      out.gain.cancelScheduledValues(audio.currentTime)
      out.gain.setTargetAtTime(0, audio.currentTime, 0.08)
      setTimeout(() => void audio.close(), 500)
    },
  }
}
