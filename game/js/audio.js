// Synthesized sound effects — WebAudio only, no audio files, no network.
// Everything is built from oscillators and filtered noise at call time.

let ctx = null;
let muted = false;
let rainNodes = null;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function isMuted() {
  return muted;
}

export function setMuted(value) {
  muted = !!value;
  if (muted) stopRain();
  else startRain();
  return muted;
}

/** A short tone with a pitch slide and an exponential fade. */
function tone(freqFrom, freqTo, dur, type = 'sine', gain = 0.12, delay = 0) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqFrom, t0);
  osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqTo), t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** A burst of filtered noise (clicks, rain, thunder). */
function noise(dur, filterFreq, gain = 0.2, delay = 0, type = 'lowpass') {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const len = Math.max(1, Math.floor(c.sampleRate * dur));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.value = filterFreq;
  const g = c.createGain();
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f).connect(g).connect(c.destination);
  src.start(t0);
  src.stop(t0 + dur);
}

export const sfx = {
  click() { tone(660, 520, 0.07, 'triangle', 0.08); },
  pickup() { tone(523, 523, 0.09, 'sine', 0.12); tone(784, 784, 0.14, 'sine', 0.12, 0.08); },
  use() { tone(392, 587, 0.12, 'triangle', 0.1); tone(587, 784, 0.1, 'triangle', 0.08, 0.1); },
  nope() { tone(220, 160, 0.18, 'sawtooth', 0.05); },
  talk() { tone(440, 520, 0.08, 'sine', 0.06); tone(520, 440, 0.08, 'sine', 0.05, 0.09); },
  door() { noise(0.5, 300, 0.16); tone(120, 70, 0.5, 'sawtooth', 0.05); },
  unlock() { tone(880, 880, 0.06, 'square', 0.05); tone(1174, 1174, 0.1, 'square', 0.05, 0.09); },
  crank() { for (let i = 0; i < 5; i++) tone(180 + i * 30, 180 + i * 30, 0.07, 'square', 0.05, i * 0.11); },
  wipe() { noise(0.35, 1800, 0.1, 0, 'bandpass'); noise(0.35, 1800, 0.08, 0.2, 'bandpass'); },
  strike() { noise(0.12, 3200, 0.22, 0, 'highpass'); tone(1200, 900, 0.1, 'sine', 0.05, 0.05); },
  light() {
    tone(523, 523, 0.12, 'sine', 0.12);
    tone(659, 659, 0.12, 'sine', 0.12, 0.1);
    tone(784, 784, 0.2, 'sine', 0.14, 0.2);
    tone(1046, 1046, 0.35, 'sine', 0.12, 0.32);
  },
  thunder() { noise(1.6, 120, 0.35); noise(0.9, 90, 0.25, 0.15); },
  meow() { tone(620, 940, 0.22, 'sine', 0.09); tone(940, 520, 0.18, 'sine', 0.07, 0.2); },
  gull() { tone(1400, 900, 0.16, 'sine', 0.05); tone(1500, 1000, 0.14, 'sine', 0.04, 0.18); },
  fanfare() {
    [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, f, 0.22, 'triangle', 0.12, i * 0.14));
  },
};

/** Gentle looping rain: a quiet noise source through a lowpass filter. */
export function startRain() {
  if (muted || rainNodes) return;
  const c = ac();
  if (!c) return;
  const len = c.sampleRate * 2;
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = 900;
  const g = c.createGain();
  g.gain.value = 0.045;
  src.connect(f).connect(g).connect(c.destination);
  src.start();
  rainNodes = { src, g };
}

export function stopRain() {
  if (!rainNodes) return;
  try { rainNodes.src.stop(); } catch { /* already stopped */ }
  rainNodes = null;
}
