import { useSyncExternalStore } from 'react'

// An original ambient pad made in the browser: three soft tones and filtered wind, no audio file or service.
// Browsers only let audio start inside a click or key press, so play() is called from those handlers alone.
let context: AudioContext | null = null
let master: GainNode | null = null
let playing = false
let pausedByTab = false
const listeners = new Set<() => void>()
const notify = () => listeners.forEach(listener => listener())
const level = .05

function build() {
  const ctx = new AudioContext()
  const out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination)
  const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 900; filter.connect(out)
  const sway = ctx.createOscillator(), depth = ctx.createGain()
  sway.frequency.value = .05; depth.gain.value = 350; sway.connect(depth).connect(filter.frequency); sway.start()
  for (const [hz, gain] of [[110, .5], [164.8, .32], [220.6, .2]]) {
    const tone = ctx.createOscillator(), g = ctx.createGain()
    tone.frequency.value = hz; g.gain.value = gain; tone.connect(g).connect(filter); tone.start()
  }
  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const wind = ctx.createBufferSource(), band = ctx.createBiquadFilter(), windGain = ctx.createGain()
  wind.buffer = noise; wind.loop = true; band.type = 'bandpass'; band.frequency.value = 420; band.Q.value = .7; windGain.gain.value = .25
  wind.connect(band).connect(windGain).connect(out); wind.start()
  context = ctx; master = out
}

function fade(to: number) {
  const now = context!.currentTime
  master!.gain.cancelScheduledValues(now); master!.gain.setValueAtTime(master!.gain.value, now); master!.gain.linearRampToValueAtTime(to, now + 1.5)
}

export function play() {
  try {
    if (!context) build()
    void context!.resume(); fade(level); playing = true; pausedByTab = false; notify()
  } catch { /* no Web Audio: stay silent */ }
}
export function stop() {
  if (context) { fade(0); window.setTimeout(() => { if (!playing) void context?.suspend() }, 1600) }
  playing = false; pausedByTab = false; notify()
}

// Hidden tab: suspend; coming back resumes only what was playing.
document.addEventListener('visibilitychange', () => {
  if (!context) return
  if (document.hidden && playing) { pausedByTab = true; void context.suspend() }
  else if (!document.hidden && pausedByTab) { pausedByTab = false; void context.resume() }
})

export const useAmbient = () => useSyncExternalStore(listener => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}, () => playing)
