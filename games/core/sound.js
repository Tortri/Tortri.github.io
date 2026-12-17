// Sound kit: every effect is synthesised with Web Audio, so there are no files to load and it's instant.
// Usage: sound.play('coin'), sound.play('step', 3). Mute state is remembered per device.
const KEY = 'games_muted';
let ctx = null, master = null, noiseBuf = null;
let muted = localStorage.getItem(KEY) === '1';

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
// Browsers only allow audio after a tap; unlock on the first one.
for (const ev of ['pointerdown', 'keydown', 'touchend']) addEventListener(ev, () => { try { ac(); } catch { /* no audio */ } }, { once: true, capture: true });

function tone({ f = 440, f2 = 0, type = 'sine', t = 0, dur = 0.12, vol = 0.25, attack = 0.006 }) {
  const c = ac(); if (!c) return;
  const now = c.currentTime + t;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, now);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, now + dur);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(vol, now + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  o.connect(g).connect(master);
  o.start(now); o.stop(now + dur + 0.03);
}

function noise({ t = 0, dur = 0.05, vol = 0.2, freq = 2000, f2 = 0, q = 1, type = 'bandpass' }) {
  const c = ac(); if (!c) return;
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const now = c.currentTime + t;
  const src = c.createBufferSource(), filt = c.createBiquadFilter(), g = c.createGain();
  src.buffer = noiseBuf;
  filt.type = type; filt.Q.value = q;
  filt.frequency.setValueAtTime(freq, now);
  if (f2) filt.frequency.exponentialRampToValueAtTime(f2, now + dur);
  g.gain.setValueAtTime(vol, now);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  src.connect(filt).connect(g).connect(master);
  src.start(now, Math.random() * 0.5); src.stop(now + dur + 0.02);
}

const notes = (list, { type = 'triangle', gap = 0.08, dur = 0.16, vol = 0.2, t = 0 } = {}) =>
  list.forEach((f, i) => tone({ f, type, t: t + i * gap, dur, vol }));

const SFX = {
  tap: () => tone({ f: 560, f2: 760, dur: 0.05, vol: 0.12, type: 'triangle' }),
  pop: () => tone({ f: 320, f2: 980, dur: 0.09, vol: 0.18 }),
  dice: () => {
    for (let i = 0; i < 10; i++) noise({ t: i * 0.05 + Math.random() * 0.02, dur: 0.03, vol: 0.35, freq: 1500 + Math.random() * 2200, q: 4 });
  },
  land: () => { noise({ dur: 0.07, vol: 0.45, freq: 800, q: 2 }); tone({ f: 170, f2: 90, dur: 0.12, vol: 0.25, type: 'triangle' }); },
  step: (i = 0) => tone({ f: 620 + Math.min(i, 12) * 28, dur: 0.055, vol: 0.16, type: 'triangle' }),
  coin: () => { tone({ f: 988, dur: 0.08, vol: 0.13, type: 'square' }); tone({ f: 1319, t: 0.075, dur: 0.28, vol: 0.13, type: 'square' }); },
  pay: () => { tone({ f: 700, f2: 460, dur: 0.12, vol: 0.18, type: 'triangle' }); tone({ f: 460, f2: 300, t: 0.1, dur: 0.16, vol: 0.16, type: 'triangle' }); },
  buy: () => { notes([523, 659, 784, 1047], { gap: 0.06, dur: 0.14 }); tone({ f: 1568, t: 0.26, dur: 0.3, vol: 0.1, type: 'square' }); },
  card: () => { noise({ dur: 0.22, vol: 0.25, freq: 3000, f2: 900, q: 0.8, type: 'highpass' }); notes([880, 1175], { t: 0.12, gap: 0.09, dur: 0.22, vol: 0.12, type: 'sine' }); },
  jail: () => { tone({ f: 300, f2: 120, dur: 0.4, vol: 0.22, type: 'sawtooth' }); noise({ t: 0.02, dur: 0.12, vol: 0.4, freq: 400, q: 3 }); },
  build: () => { [0, 0.13].forEach(t => { noise({ t, dur: 0.05, vol: 0.5, freq: 1200, q: 6 }); tone({ f: 260, f2: 180, t, dur: 0.07, vol: 0.2, type: 'triangle' }); }); notes([784, 1047], { t: 0.28, gap: 0.07, vol: 0.12 }); },
  turn: () => notes([659, 988, 1319], { type: 'sine', gap: 0.11, dur: 0.4, vol: 0.18 }),
  win: () => { notes([523, 659, 784], { gap: 0.11, dur: 0.18, vol: 0.2 }); notes([1047, 784, 1047, 1319], { t: 0.36, gap: 0.12, dur: 0.3, vol: 0.2, type: 'square' }); },
  bad: () => tone({ f: 190, f2: 140, dur: 0.2, vol: 0.18, type: 'square' }),
  whoosh: () => noise({ dur: 0.38, vol: 0.35, freq: 300, f2: 3200, q: 1.5 }),
  gavel: () => [0, 0.16].forEach(t => { noise({ t, dur: 0.06, vol: 0.55, freq: 1100, q: 8 }); tone({ f: 330, f2: 200, t, dur: 0.09, vol: 0.18, type: 'triangle' }); }),
  bankrupt: () => { tone({ f: 420, f2: 70, dur: 0.9, vol: 0.2, type: 'sawtooth' }); noise({ t: 0.05, dur: 0.5, vol: 0.2, freq: 500, f2: 100, q: 1 }); },
  join: () => notes([523, 784], { type: 'sine', gap: 0.08, dur: 0.18, vol: 0.15 }),
};

export const sound = {
  get muted() { return muted; },
  toggle() { muted = !muted; localStorage.setItem(KEY, muted ? '1' : '0'); if (!muted) SFX.pop(); return muted; },
  play(name, arg) {
    if (muted || document.hidden) return;
    try { SFX[name]?.(arg); } catch { /* audio unavailable */ }
  },
};
