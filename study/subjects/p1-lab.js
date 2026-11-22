/* =========================================================================
   RAT · Practice 1 lab: the OFDM / SC-FDM simulator of the practice, in the browser
   -------------------------------------------------------------------------
   Lo carga subjects/rat.js con <div data-w="p1lab" data-id="1C|MC|SC"></div>.
   Reproduce la cadena de la librería de MATLAB (GenBits → QAMMap → FrameMapper →
   OFDMMod → SelVarChannel + AWGN → OFDMDeMod → ChannelEstim → ChannelInterp →
   ChannelComp → QAMDecisor) con los parámetros de las tablas 1–3 de la práctica
   y dibuja las mismas figuras (mapas, perfil, H(f), símbolos, histograma,
   espectro, estima de canal, constelaciones). Canal aleatorio propio: los números
   no coinciden exactamente con MATLAB, el comportamiento sí.
   ========================================================================= */
(function () {
'use strict';
if (window.P1Lab) return;
const TAU = 2 * Math.PI;

/* ---------------- maths helpers ---------------- */
function rng(seed) { let a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function gauss(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * r()); }
function fft(re, im, inv) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let l = 2; l <= n; l <<= 1) {
    const ang = TAU / l * (inv ? 1 : -1), wr = Math.cos(ang), wi = Math.sin(ang), h = l >> 1;
    for (let i = 0; i < n; i += l) {
      let cr = 1, ci = 0;
      for (let k = 0; k < h; k++) {
        const a = i + k, b = a + h;
        const xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr;
        re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}
/* M-QAM with Gray coding per axis, unit mean power */
function qam(M) {
  const m = Math.round(Math.log2(M) / 2), A = 1 << m, norm = Math.sqrt(2 * (A * A - 1) / 3);
  const lvl = new Float64Array(A);
  for (let i = 0; i < A; i++) lvl[i ^ (i >> 1)] = (2 * i - (A - 1)) / norm;
  return {
    M, m, A, norm, lvl, bits: 2 * m,
    slice(v) { let i = Math.round((v * norm + A - 1) / 2); if (i < 0) i = 0; if (i > A - 1) i = A - 1; return i ^ (i >> 1); },
  };
}
/* interpolation (linear or natural cubic spline), with extrapolation from the end pieces like MATLAB */
function interp(xs, ys, xq, meth, out) {
  const n = xs.length;
  if (n === 1) { for (let q = 0; q < xq.length; q++) out[q] = ys[0]; return out; }
  if (n === 2 || meth === 'linear') {
    let j = 0;
    for (let q = 0; q < xq.length; q++) {
      const x = xq[q];
      while (j < n - 2 && x > xs[j + 1]) j++;
      if (meth === 'linear' && x < xs[0]) { out[q] = ys[0]; continue; }          // no extrapolation:
      if (meth === 'linear' && x > xs[n - 1]) { out[q] = ys[n - 1]; continue; }  // hold the edge pilot
      out[q] = ys[j] + (ys[j + 1] - ys[j]) * (x - xs[j]) / (xs[j + 1] - xs[j]);
    }
    return out;
  }
  if (n === 3) { // MATLAB's not-a-knot spline through 3 points is the parabola through them
    const [x0, x1, x2] = xs, [y0, y1, y2] = ys;
    for (let q = 0; q < xq.length; q++) { const x = xq[q]; out[q] = y0 * (x - x1) * (x - x2) / ((x0 - x1) * (x0 - x2)) + y1 * (x - x0) * (x - x2) / ((x1 - x0) * (x1 - x2)) + y2 * (x - x0) * (x - x1) / ((x2 - x0) * (x2 - x1)); }
    return out;
  }
  const h = new Float64Array(n - 1), M = new Float64Array(n), c = new Float64Array(n), d = new Float64Array(n);
  for (let i = 0; i < n - 1; i++) h[i] = xs[i + 1] - xs[i];
  // Thomas algorithm, natural ends
  for (let i = 1; i < n - 1; i++) {
    const a = h[i - 1], b = 2 * (h[i - 1] + h[i]), cc = h[i], r = 6 * ((ys[i + 1] - ys[i]) / h[i] - (ys[i] - ys[i - 1]) / h[i - 1]);
    const den = b - (i > 1 ? a * c[i - 1] : 0);
    c[i] = cc / den; d[i] = (r - (i > 1 ? a * d[i - 1] : 0)) / den;
  }
  for (let i = n - 2; i >= 1; i--) M[i] = d[i] - c[i] * (i < n - 2 ? M[i + 1] : 0);
  let j = 0;
  for (let q = 0; q < xq.length; q++) {
    const x = xq[q];
    while (j < n - 2 && x > xs[j + 1]) j++;
    const hh = h[j], A = (xs[j + 1] - x) / hh, B = (x - xs[j]) / hh;
    out[q] = A * ys[j] + B * ys[j + 1] + ((A * A * A - A) * M[j] + (B * B * B - B) * M[j + 1]) * hh * hh / 6;
  }
  return out;
}

/* ---------------- the tests (tables 1–3 of the statement) ---------------- */
const BASE = {
  '1C': { chSeed: 401, fm: 1.92e6, fc: 2.1e9, N: 256, E: 0, cyc: 0, SNR: 100, v: 0, Nray: 1, L: 1, Tau: 0.1, ChEst: 0, Meth: 'spline', M: 16, Mp: 4, B: 1, P: 1, S: 14, pilots: [[1, 4], [1, 11]], ZC: 0, Nco: 0, sc: 0, frames: 300 },
  'MC': { chSeed: 306, fm: 7.68e6, fc: 2.1e9, N: 512, E: 64, cyc: 0, SNR: 100, v: 50, Nray: 6, L: 16, Tau: 0.2, ChEst: 0, Meth: 'spline', M: 16, Mp: 4, B: 20, P: 12, S: 7, pilots: [[4, 4], [10, 4]], ZC: 0, Nco: 0, sc: 0, frames: 150 },
  'SC': { fm: 7.68e6, fc: 2.1e9, N: 512, E: 64, cyc: 1, SNR: 30, v: 50, Nray: 6, L: 16, Tau: 0.2, ChEst: 0, Meth: 'spline', M: 4, Mp: 4, B: 40, P: 6, S: 5, pilots: [[1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3]], ZC: 0, Nco: 0, sc: 1, frames: 150 },
};
const P7 = [[2, 2], [2, 4], [2, 6], [6, 2], [6, 4], [6, 6], [10, 2], [10, 4], [10, 6]];
// d: change vs previous test · look: figures to watch · note: what you see and why · ref: numbers in the tutor's guidelines (MATLAB)
const TESTS = {
  '1C': [
    { id: 'P1', d: 'Table 1: carrier k = 0, flat channel, no prefix', ch: {}, look: ['tx', 'const', 'hist', 'spec', 'map'],
      note: 'Carrier $k=0$ is a constant, so each transmitted symbol is a flat level whose Re/Im are the QAM point (no oscillation). One path → flat $H(f)$ → received constellation only rotated; ideal compensation undoes it. Histogram: 3 levels (0.2, 1, 1.8) because one tone has constant envelope. Spectrum: one lobe on 2100 MHz.',
      ref: 'Rotation of the received constellation ≈ −75° (one-path channel phase).' },
    { id: 'P2', d: 'Grid shifted 8 subcarriers (Nco = 8)', ch: { Nco: 8 }, look: ['map', 'tx', 'spec'],
      note: 'Same frame structure, now on subcarrier 8. Transmitted symbol = $a\\,e^{j2\\pi 8n/N}$: exactly 8 cycles per useful symbol. Spectrum lobe moves to $f_c+8\\Delta f$ = 2100.06 MHz. Power and constellations unchanged.',
      ref: 'Lobe at 2100.06 MHz (8 × 7.5 kHz = 60 kHz).' },
    { id: 'P3', d: '16 paths, impulse response 32 samples', ch: { Nray: 16, L: 32 }, look: ['pdp', 'hf', 'rx', 'const'],
      note: 'Power profile: 16 deltas within 32 samples (16.7 µs). $H(f)$ is no longer flat. No prefix → echoes of the previous random symbol enter the window (ISI): the compensated constellation becomes a cloud. The transmitted histogram is unchanged.',
      ref: 'Channel visibly ~16 µs long in the received signal.' },
    { id: 'P4', d: 'Guard prefix of 32 samples (zeros)', ch: { E: 32 }, look: ['tx', 'rx', 'const', 'hist'],
      note: 'Zeros during the first 32 samples of every symbol (and a 4th histogram bar at power 0). The previous echoes die in the guard → no ISI → sharp points. But the window holds a linear, not circular, convolution → fixed factor $H\'/H$ → constellation scaled/rotated.',
      ref: 'Error variability gone, constellation shrunk (“scaling”).' },
    { id: 'P5', d: 'Cyclic prefix instead of guard', ch: { cyc: 1 }, look: ['tx', 'rx', 'const', 'hf'],
      note: 'The prefix is a copy of the symbol end: the window holds whole periods, the convolution is circular, $Y=H\\cdot X$ exactly → error ≈ 0. Read $|H|$ and $\\angle H$ at $k=8$ in the $H(f)$ figure: the received constellation is rotated and scaled by exactly that.',
      ref: '|H(f₈)| ≈ −2.3 dB, ∠H ≈ 65° in the guidelines’ channel.' },
    { id: 'P6', d: 'SNR 20 dB', ch: { SNR: 20 }, look: ['rx', 'const'],
      note: 'Received signal visibly noisy. Compensated constellation: round clouds of equal size (AWGN is flat; one subcarrier → same $1/|H|$ for all). Rotation still corrected, noise can’t be.',
      ref: '' },
  ],
  'MC': [
    { id: 'P1', d: 'Table 2: 240 subcarriers, guard prefix 64', ch: {}, look: ['tx', 'hist', 'spec', 'estf', 'const'],
      note: 'Sum of 240 random subcarriers → peaky signal, continuous histogram with a long tail (high PAPR), 3.6 MHz spectrum with guard carriers at the edges. Prefix 64 > channel 16 → no ISI, but the empty guard breaks orthogonality → ICI: errors at 100 dB and wrong estimates even at the pilots.',
      ref: 'Rate 12.5 Mbit/s, η 88.88 %, pilot density 2.3 %. Many errors at 100 dB.' },
    { id: 'P2', d: 'Cyclic prefix', ch: { cyc: 1 }, look: ['tx', 'estf', 'const'],
      note: 'First 64 samples of each symbol = its last 64 samples. Circular convolution → $Y_k=H_kX_k$: estimate exact at the pilots and perfect compensated 16-QAM. Remaining estimation error comes only from interpolation.',
      ref: 'Perfect compensated 16-QAM.' },
    { id: 'P3', d: 'SNR 20 dB', ch: { SNR: 20 }, look: ['estt', 'const', 'res'],
      note: 'Ideal estimation still perfect. Noise clouds of different sizes (noise divided by $|H_k|$, large on faded subcarriers). BER ≈ SER/4 (Gray, 4 bits).',
      ref: 'SER 1.2·10⁻², BER 3.7·10⁻³.' },
    { id: 'P4', d: 'Realistic channel estimation (from pilots)', ch: { ChEst: 1 }, look: ['const', 'res'],
      note: 'Compensation now uses the noisy pilot estimates + interpolation. Wrong $\\hat H$ → residual rotation/scaling, outliers on deep fades → SER/BER up.',
      ref: 'Outliers in the compensated constellation; BER worse than P3.' },
    { id: 'P5', d: 'Impulse response 40 samples, 8 paths, decay 0.1', ch: { L: 40, Nray: 8, Tau: 0.1 }, look: ['pdp', 'estf', 'estt', 'const', 'res'],
      note: 'Longer impulse response → narrower coherence bandwidth → $H(f)$ varies faster between subcarriers. Pilots every 6 subcarriers undersample it: the frequency estimate misses the wiggles. Still no ISI (CP 64 > 40).',
      ref: 'SER 0.18, BER 0.059.' },
    { id: 'P6', d: 'Mobile speed 200 km/h', ch: { v: 200 }, look: ['estt', 'const', 'res'],
      note: '$f_D$ 97 → 389 Hz: the channel turns faster in time. Pilots only once per 7 symbols: the time estimate can’t follow between pilot symbols → BER up.',
      ref: 'SER 0.20, BER 0.064 (worst).' },
    { id: 'P7', d: '9 pilots: subcarriers 2, 6, 10 × symbols 2, 4, 6', ch: { pilots: P7 }, look: ['map', 'estf', 'estt', 'const', 'res'],
      note: 'Pilots every 4 subcarriers and 3 times per RB: the channel is sampled densely in frequency and time, so the estimate follows it again → BER drops a lot. Cost: pilot density 10.7 %, lower bit rate. PAPR unchanged.',
      ref: 'SER 0.026, BER 0.0081, PAPR 11.8 dB.' },
    { id: 'P8', d: 'Linear interpolation instead of spline', ch: { Meth: 'linear' }, look: ['estf', 'estt', 'const', 'res'],
      note: 'The estimate is now straight segments between pilots and misses the curvature of $H(f,t)$, especially around fades → BER up.',
      ref: 'SER 0.13, BER 0.038.' },
    { id: 'P9', d: 'Spline again, 64-QAM data', ch: { Meth: 'spline', M: 64 }, look: ['const', 'res'],
      note: 'Same mean power, 64 points → much smaller distance between neighbours: the same noise and estimation error cause more decision errors than in P7. 6 bits per symbol instead of 4.',
      ref: 'SER 0.094, BER 0.021.' },
  ],
  'SC': [
    { id: 'P1', d: 'Table 3: SC-FDM (DFT precoding), pilots fill symbol 3', ch: {}, look: ['map', 'tx', 'hist', 'res'],
      note: 'Pilots take a whole OFDM symbol (DFT precoding mixes the data over all subcarriers). Data symbols look smoother in time and the histogram is concentrated near the mean, but the pseudorandom pilot symbol is plain OFDM with peaks, so the PAPR only drops a little.',
      ref: 'PAPR 11.4 dB (vs 11.8 dB in MC P7).' },
    { id: 'P2', d: 'Zadoff-Chu pilots', ch: { ZC: 1 }, look: ['tx', 'hist', 'res'],
      note: 'ZC is CAZAC (constant amplitude): the pilot symbol becomes a constant-envelope chirp (frequency rising along the symbol). Its peaks disappear → PAPR down, histogram even more concentrated.',
      ref: 'PAPR 8.1 dB.' },
    { id: 'P3', d: '64-QAM data', ch: { M: 64 }, look: ['tx', 'hist', 'const', 'res'],
      note: 'The single-carrier envelope follows the constellation: 64-QAM has 9 power rings (peak/mean ≈ 3.7 dB) instead of QPSK’s one, so more histogram maxima over a wider range and a higher PAPR, still far below OFDM.',
      ref: 'PAPR 8.8 dB.' },
  ],
};
function params(series, idx) {
  const p = Object.assign({}, BASE[series]);
  for (let i = 0; i <= idx; i++) Object.assign(p, TESTS[series][i].ch);
  return p;
}

/* ---------------- the simulator ---------------- */
function simulate(p) {
  const N = p.N, E = p.E, U = p.B * p.P, S = p.S, Ns = p.frames * S, L = N + E, total = Ns * L;
  const fm = p.fm, Q = qam(p.M), QP = qam(p.Mp);
  const grid = []; for (let a = 0; a < p.P; a++) grid.push(new Uint8Array(S));
  p.pilots.forEach(q => { grid[q[0] - 1][q[1] - 1] = 1; });
  const kOf = i => p.Nco - Math.floor(U / 2) + i;
  const binOf = k => ((k % N) + N) % N;
  const rb = rng(100), rp = rng(200), rc = rng(p.chSeed || 300), rn = rng(400);

  /* --- transmitter: frame mapper (+ SC precoding) --- */
  const Xr = new Float32Array(Ns * U), Xi = new Float32Array(Ns * U), isP = new Uint8Array(Ns * U);
  const dR = [], dI = [], dBits = [], dPos = [];          // data QAM symbols (before precoding) and their REs
  const symPil = new Uint8Array(Ns);
  const dft = p.sc ? dftTables(U) : null;
  for (let s = 0; s < Ns; s++) {
    const ls = s % S, D = [], Pl = [];
    for (let i = 0; i < U; i++) (grid[i % p.P][ls] ? Pl : D).push(i);
    if (Pl.length) symPil[s] = 1;
    // pilots
    const Nz = Pl.length;
    Pl.forEach((i, n) => {
      const o = s * U + i; isP[o] = 1;
      if (p.ZC) { const ph = -Math.PI * n * (n + (Nz % 2)) / Nz; Xr[o] = Math.cos(ph); Xi[o] = Math.sin(ph); }
      else { Xr[o] = (rp() < 0.5 ? -1 : 1) / Math.SQRT2; Xi[o] = (rp() < 0.5 ? -1 : 1) / Math.SQRT2; }
    });
    // data
    const vr = [], vi = [];
    D.forEach(i => {
      let gi = 0, gq = 0;
      for (let b = 0; b < Q.m; b++) { const bit = rb() < 0.5 ? 0 : 1; dBits.push(bit); gi = gi << 1 | bit; }
      for (let b = 0; b < Q.m; b++) { const bit = rb() < 0.5 ? 0 : 1; dBits.push(bit); gq = gq << 1 | bit; }
      dR.push(Q.lvl[gi]); dI.push(Q.lvl[gq]); dPos.push(s * U + i);
      vr.push(Q.lvl[gi]); vi.push(Q.lvl[gq]);
    });
    if (p.sc && D.length) {
      const [fr, fi] = dftU(vr, vi, dft, false);
      D.forEach((i, n) => { Xr[s * U + i] = fr[n]; Xi[s * U + i] = fi[n]; });
    } else D.forEach((i, n) => { Xr[s * U + i] = vr[n]; Xi[s * U + i] = vi[n]; });
  }

  /* --- OFDM modulator: x[n] = Σ X_k e^{j2πkn/N} + prefix --- */
  const xr = new Float32Array(total), xi = new Float32Array(total);
  const br = new Float64Array(N), bi = new Float64Array(N);
  for (let s = 0; s < Ns; s++) {
    br.fill(0); bi.fill(0);
    for (let i = 0; i < U; i++) { const b = binOf(kOf(i)); br[b] = Xr[s * U + i]; bi[b] = Xi[s * U + i]; }
    fft(br, bi, true);
    const o = s * L;
    for (let j = 0; j < E; j++) if (p.cyc) { xr[o + j] = br[N - E + j]; xi[o + j] = bi[N - E + j]; }
    for (let j = 0; j < N; j++) { xr[o + E + j] = br[j]; xi[o + E + j] = bi[j]; }
  }

  /* --- channel: Nray paths in L samples, exponential power profile; each path has a fixed amplitude and a random
         phase that rotates with its own Doppler shift fD·cos(θ) (one-path channel = a pure rotation, as in the practice) --- */
  const nr = Math.max(1, Math.min(p.Nray, p.L));
  const pool = []; for (let d = 1; d < p.L; d++) pool.push(d);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rc() * (i + 1)); const t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
  const delays = [0].concat(pool.slice(0, nr - 1)).sort((a, b) => a - b);
  let pw = delays.map(d => Math.exp(-p.Tau * d)); const sp = pw.reduce((a, b) => a + b, 0); pw = pw.map(v => v / sp);
  const fD = p.fc * (p.v / 3.6) / 3e8, NSIN = 1, G = 32, ng = Math.ceil(total / G) + 2;
  const gR = [], gI = [];
  delays.forEach((d, k) => {
    const th = [], ph = []; for (let m = 0; m < NSIN; m++) { th.push(TAU * rc()); ph.push(TAU * rc()); }
    const a = new Float64Array(ng), b = new Float64Array(ng), amp = Math.sqrt(pw[k] / NSIN);
    for (let j = 0; j < ng; j++) {
      const t = j * G / fm; let sr = 0, si = 0;
      for (let m = 0; m < NSIN; m++) { const ang = TAU * fD * Math.cos(th[m]) * t + ph[m]; sr += Math.cos(ang); si += Math.sin(ang); }
      a[j] = amp * sr; b[j] = amp * si;
      if (nr === 1) { a[j] = Math.cos(-75.33 * Math.PI / 180); b[j] = Math.sin(-75.33 * Math.PI / 180); }
    }
    gR.push(a); gI.push(b);
  });
  const gAt = (k, n) => { const j = Math.floor(n / G), f = (n - j * G) / G; return [gR[k][j] + (gR[k][j + 1] - gR[k][j]) * f, gI[k][j] + (gI[k][j + 1] - gI[k][j]) * f]; };
  const yr = new Float32Array(total), yi = new Float32Array(total);
  delays.forEach((d, k) => {
    const A = gR[k], B = gI[k];
    for (let n = d; n < total; n++) {
      const j = (n / G) | 0, f = (n - j * G) / G;
      const gr = A[j] + (A[j + 1] - A[j]) * f, gi = B[j] + (B[j + 1] - B[j]) * f;
      const ar = xr[n - d], ai = xi[n - d];
      yr[n] += gr * ar - gi * ai; yi[n] += gr * ai + gi * ar;
    }
  });
  // Noise. 1C: SNR per subcarrier (so the noise is visible on the single carrier). MC/SC: the library adds the noise
  // over the whole band, so each used subcarrier sees about 10·log10(2N/U) ≈ 6 dB more (calibrated on the
  // guidelines: ideal-estimation SER 1.2·10⁻² at 20 dB).
  const snrEff = p.SNR + (U > 1 ? 10 * Math.log10(2 * N / U) : 0);
  const Pn = Math.pow(10, -snrEff / 10), sg = Math.sqrt(N * Pn / 2);
  for (let n = 0; n < total; n++) { yr[n] += sg * gauss(rn); yi[n] += sg * gauss(rn); }

  /* true channel per symbol and subcarrier (middle of the useful part) */
  const Hr = new Float32Array(Ns * U), Hi = new Float32Array(Ns * U);
  for (let s = 0; s < Ns; s++) {
    const nm = s * L + E + N / 2, g = delays.map((d, k) => gAt(k, nm));
    for (let i = 0; i < U; i++) {
      const k = kOf(i); let sr = 0, si = 0;
      delays.forEach((d, q) => { const a = -TAU * k * d / N, c = Math.cos(a), sn = Math.sin(a); sr += g[q][0] * c - g[q][1] * sn; si += g[q][0] * sn + g[q][1] * c; });
      Hr[s * U + i] = sr; Hi[s * U + i] = si;
    }
  }

  /* --- receiver: remove prefix, FFT/N --- */
  const Yr = new Float32Array(Ns * U), Yi = new Float32Array(Ns * U);
  for (let s = 0; s < Ns; s++) {
    const o = s * L + E;
    for (let j = 0; j < N; j++) { br[j] = yr[o + j]; bi[j] = yi[o + j]; }
    fft(br, bi, false);
    for (let i = 0; i < U; i++) { const b = binOf(kOf(i)); Yr[s * U + i] = br[b] / N; Yi[s * U + i] = bi[b] / N; }
  }

  /* --- channel estimation: LS at the pilots (Y/X); interpolation in frequency inside each resource block
         (only that block's pilots, with extrapolation to its edges), then in time across the pilot symbols --- */
  const Er = new Float32Array(Ns * U), Ei = new Float32Array(Ns * U);
  const pSubs = [...new Set(p.pilots.map(q => q[0] - 1))].sort((x, y) => x - y);
  const tP = []; for (let s = 0; s < Ns; s++) if (symPil[s]) tP.push(s);
  const axP = Array.from({ length: p.P }, (_, j) => j), allT = Array.from({ length: Ns }, (_, j) => j);
  const vR = new Float64Array(pSubs.length), vI = new Float64Array(pSubs.length), tmpR = new Float64Array(p.P), tmpI = new Float64Array(p.P);
  const FR = tP.map(() => new Float64Array(U)), FI = tP.map(() => new Float64Array(U));
  tP.forEach((s, ti) => {
    for (let bk = 0; bk < p.B; bk++) {
      pSubs.forEach((a, j) => { const o = s * U + bk * p.P + a, xr0 = Xr[o], xi0 = Xi[o], den = xr0 * xr0 + xi0 * xi0; vR[j] = (Yr[o] * xr0 + Yi[o] * xi0) / den; vI[j] = (Yi[o] * xr0 - Yr[o] * xi0) / den; });
      interp(pSubs, vR, axP, p.Meth, tmpR); interp(pSubs, vI, axP, p.Meth, tmpI);
      for (let a = 0; a < p.P; a++) { FR[ti][bk * p.P + a] = tmpR[a]; FI[ti][bk * p.P + a] = tmpI[a]; }
    }
  });
  const cR0 = new Float64Array(tP.length), cI0 = new Float64Array(tP.length), gR2 = new Float64Array(Ns), gI2 = new Float64Array(Ns);
  for (let i = 0; i < U; i++) {
    tP.forEach((s, ti) => { cR0[ti] = FR[ti][i]; cI0[ti] = FI[ti][i]; });
    interp(tP, cR0, allT, p.Meth, gR2); interp(tP, cI0, allT, p.Meth, gI2);
    for (let s = 0; s < Ns; s++) { Er[s * U + i] = gR2[s]; Ei[s * U + i] = gI2[s]; }
  }

  /* --- compensation (FEQ), SC decoding, decision --- */
  const nD = dPos.length, cR = new Float32Array(nD), cI = new Float32Array(nD), rR = new Float32Array(nD), rI = new Float32Array(nD);
  const comp = (o) => {
    const hr = p.ChEst ? Er[o] : Hr[o], hi = p.ChEst ? Ei[o] : Hi[o], den = hr * hr + hi * hi;
    return [(Yr[o] * hr + Yi[o] * hi) / den, (Yi[o] * hr - Yr[o] * hi) / den];
  };
  if (p.sc) {
    let q = 0;
    while (q < nD) {
      const s = Math.floor(dPos[q] / U); let e = q; while (e < nD && Math.floor(dPos[e] / U) === s) e++;
      const vr = [], vi = [];
      for (let t = q; t < e; t++) { const z = comp(dPos[t]); vr.push(z[0]); vi.push(z[1]); rR[t] = Yr[dPos[t]]; rI[t] = Yi[dPos[t]]; }
      const [tr, ti] = dftU(vr, vi, dft, true);
      for (let t = q; t < e; t++) { cR[t] = tr[t - q]; cI[t] = ti[t - q]; }
      q = e;
    }
  } else {
    for (let t = 0; t < nD; t++) { const z = comp(dPos[t]); cR[t] = z[0]; cI[t] = z[1]; rR[t] = Yr[dPos[t]]; rI[t] = Yi[dPos[t]]; }
  }
  let se = 0, be = 0;
  for (let t = 0; t < nD; t++) {
    const gi = Q.slice(cR[t]), gq = Q.slice(cI[t]); let wrong = 0;
    for (let b = 0; b < Q.m; b++) { if (((gi >> (Q.m - 1 - b)) & 1) !== dBits[t * Q.bits + b]) { be++; wrong = 1; } }
    for (let b = 0; b < Q.m; b++) { if (((gq >> (Q.m - 1 - b)) & 1) !== dBits[t * Q.bits + Q.m + b]) { be++; wrong = 1; } }
    se += wrong;
  }

  /* --- measurements for the figures --- */
  let pmax = 0, psum = 0;
  for (let n = 0; n < total; n++) { const v = xr[n] * xr[n] + xi[n] * xi[n]; psum += v; if (v > pmax) pmax = v; }
  const pmean = psum / total;
  const hmax = p.N === 256 && U === 1 ? 2.2 : 5 * pmean, nb = U === 1 ? 55 : 100, hist = new Float64Array(nb);
  for (let n = 0; n < total; n++) { const v = xr[n] * xr[n] + xi[n] * xi[n]; const b = Math.floor(v / hmax * nb + 0.5); if (b < nb) hist[b]++; }  // bins centred on multiples of hmax/nb
  for (let b = 0; b < nb; b++) hist[b] /= total;
  // spectrum: averaged periodogram with a Hann window
  const NF = U === 1 ? 4096 : 2048, wr = new Float64Array(NF), wi = new Float64Array(NF), psd = new Float64Array(NF);
  const nseg = Math.min(160, Math.floor(total / NF));
  for (let sgm = 0; sgm < nseg; sgm++) {
    const o = sgm * NF;
    for (let j = 0; j < NF; j++) { const w = 0.5 - 0.5 * Math.cos(TAU * j / (NF - 1)); wr[j] = xr[o + j] * w; wi[j] = xi[o + j] * w; }
    fft(wr, wi, false);
    for (let j = 0; j < NF; j++) psd[j] += wr[j] * wr[j] + wi[j] * wi[j];
  }
  const spec = { f: [], v: [] }; let smax = 0;
  for (let j = 0; j < NF; j++) smax = Math.max(smax, psd[j]);
  for (let j = 0; j < NF; j++) { const jj = (j + NF / 2) % NF; spec.f.push((p.fc + (j - NF / 2) * fm / NF) / 1e6); spec.v.push(10 * Math.log10(Math.max(psd[jj] / smax, 1e-9))); }
  // full-band H(f) of symbol 0
  const hf = { k: [], db: [], ph: [] }, g0 = delays.map((d, k) => gAt(k, E + N / 2));
  for (let k = -N / 2; k < N / 2; k++) {
    let sr = 0, si = 0;
    delays.forEach((d, q) => { const a = -TAU * k * d / N, c = Math.cos(a), sn = Math.sin(a); sr += g0[q][0] * c - g0[q][1] * sn; si += g0[q][0] * sn + g0[q][1] * c; });
    hf.k.push(k); hf.db.push(10 * Math.log10(sr * sr + si * si)); hf.ph.push(Math.atan2(si, sr) * 180 / Math.PI);
  }
  // last 3 OFDM symbols in time
  const t0 = (Ns - 3) * L, tm = { t: [], xr: [], xi: [], yr: [], yi: [], pre: [] };
  for (let n = t0; n < total; n++) { tm.t.push(n / fm * 1e3); tm.xr.push(xr[n]); tm.xi.push(xi[n]); tm.yr.push(yr[n]); tm.yi.push(yi[n]); }
  for (let s = Ns - 3; s < Ns; s++) if (E) tm.pre.push([s * L / fm * 1e3, (s * L + E) / fm * 1e3]);
  // channel estimate: in frequency for the last pilot symbol, in time for subcarrier 3
  const sF = tP[tP.length - 1];
  const estf = { i: [], tr: [], er: [], pil: [] };
  for (let i = 0; i < U; i++) {
    const o = sF * U + i;
    estf.i.push(i + 1); estf.tr.push(Math.hypot(Hr[o], Hi[o])); estf.er.push(Math.hypot(Er[o], Ei[o]));
    if (isP[o]) estf.pil.push([i + 1, Math.hypot(Er[o], Ei[o])]);
  }
  const iT = Math.min(2, U - 1), W = Math.min(Ns, S * (U === 1 ? 5 : 10)), estt = { s: [], hr: [], hi: [], er: [], ei: [], pil: [], sc: iT + 1 };
  for (let s = Ns - W; s < Ns; s++) {
    const o = s * U + iT;
    estt.s.push(s + 1); estt.hr.push(Hr[o]); estt.hi.push(Hi[o]); estt.er.push(Er[o]); estt.ei.push(Ei[o]);
    if (symPil[s]) estt.pil.push(s + 1);
  }
  // constellations (last points)
  const K = Math.min(nD, 3000), c0 = nD - K;
  const cons = { tx: [Float32Array.from(dR.slice(c0)), Float32Array.from(dI.slice(c0))], rx: [rR.slice(c0), rI.slice(c0)], cp: [cR.slice(c0), cI.slice(c0)] };
  const hAt = { db: hf.db[(kOf(0) + N / 2 + N) % N], ph: hf.ph[(kOf(0) + N / 2 + N) % N], k: kOf(0) };

  const Np = p.pilots.length, D = Np / (p.P * S), eff = N / (N + E);
  return {
    p, U, Ns, ser: se / nD, ber: be / (nD * Q.bits), papr: 10 * Math.log10(pmax / pmean), pmean,
    eff, D, Rb: Q.bits * fm / (N + E) * U * (1 - D), df: fm / N, fD, delays, pw,
    hist: { v: hist, max: hmax }, spec, hf, hAt, tm, estf, estt, cons, grid,
  };
}
function dftTables(M) { const c = new Float64Array(M), s = new Float64Array(M); for (let k = 0; k < M; k++) { c[k] = Math.cos(TAU * k / M); s[k] = Math.sin(TAU * k / M); } return { M, c, s }; }
function dftU(vr, vi, T, inv) {
  const M = vr.length, or = new Float64Array(M), oi = new Float64Array(M), sc = 1 / Math.sqrt(M), sg = inv ? 1 : -1;
  if (M !== T.M) T = dftTables(M);
  for (let k = 0; k < M; k++) {
    let sr = 0, si = 0;
    for (let n = 0; n < M; n++) { const idx = (k * n) % M, c = T.c[idx], s = sg * T.s[idx]; sr += vr[n] * c - vi[n] * s; si += vr[n] * s + vi[n] * c; }
    or[k] = sr * sc; oi[k] = si * sc;
  }
  return [or, oi];
}

/* ---------------- drawing ---------------- */
function nice(a, b, n) {
  const span = b - a; if (!(span > 0)) return [a];
  const raw = span / (n || 5), mag = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / mag;
  const step = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag, out = [];
  for (let v = Math.ceil(a / step - 1e-9) * step; v <= b + 1e-9 * step; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
  return out;
}
function fmtN(v) { const a = Math.abs(v); if (a === 0) return '0'; if (a >= 1e4 || a < 1e-3) return v.toExponential(1); return String(parseFloat(v.toPrecision(4))); }
function colors(el) {
  const cs = getComputedStyle(el), g = (k, d) => (cs.getPropertyValue(k) || '').trim() || d;
  return { s1: g('--s1', '#2a78d6'), s2: g('--s2', '#eb6834'), s3: g('--s3', '#1baf7a'), ink: g('--ink', '#222'), ink2: g('--ink-2', '#555'), ink3: g('--ink-3', '#888'), line: g('--line', '#ddd'), acc: g('--accent', '#0b6a85'), surf: g('--surface-2', '#eee'), bg: g('--bg', '#fff') };
}
function plot(cv, o) {
  const dpr = window.devicePixelRatio || 1, W = Math.max(240, cv.clientWidth || 320), H = o.square ? Math.min(W, 320) : (o.h || 200);
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.height = H + 'px';
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  const C = colors(cv), Lm = o.L || 46, Rm = 10, Tm = 8, Bm = 30;
  const [x0, x1] = o.x, [y0, y1] = o.y;
  let pw = W - Lm - Rm, ph = H - Tm - Bm, ox = Lm, oy = Tm;
  if (o.square) { const s = Math.min(pw, ph); ox = Lm + (pw - s) / 2; pw = s; ph = s; }
  const sx = v => ox + (v - x0) / (x1 - x0) * pw, sy = v => oy + (1 - (v - y0) / (y1 - y0)) * ph;
  c.font = '11px ui-monospace, monospace'; c.lineWidth = 1;
  (o.shade || []).forEach(r => { c.fillStyle = C[r.c] || r.c; c.globalAlpha = r.a || 0.15; c.fillRect(sx(r.x0), oy, sx(r.x1) - sx(r.x0), ph); c.globalAlpha = 1; });
  const xt = o.xt || nice(x0, x1, o.nx || 5), yt = o.yt || nice(y0, y1, o.ny || 4);
  c.strokeStyle = C.line; c.fillStyle = C.ink3;
  xt.forEach(v => { const X = sx(v), t = (o.xf || fmtN)(v), tw = c.measureText(t).width; c.beginPath(); c.moveTo(X, oy); c.lineTo(X, oy + ph); c.stroke(); c.textAlign = 'center'; c.fillText(t, Math.max(tw / 2 + 1, Math.min(W - tw / 2 - 1, X)), oy + ph + 13); });
  yt.forEach(v => { const Y = sy(v); c.beginPath(); c.moveTo(ox, Y); c.lineTo(ox + pw, Y); c.stroke(); c.textAlign = 'right'; c.fillText((o.yf || fmtN)(v), ox - 4, Y + 4); });
  c.strokeStyle = C.ink3; c.strokeRect(ox, oy, pw, ph);
  if (o.xl) { c.fillStyle = C.ink2; c.textAlign = 'center'; c.fillText(o.xl, ox + pw / 2, H - 3); }
  c.save(); c.beginPath(); c.rect(ox, oy, pw, ph); c.clip();
  (o.s || []).forEach(se => {
    const col = C[se.c] || se.c;
    if (se.t === 'line') {
      c.strokeStyle = col; c.lineWidth = se.w || 1.4; c.setLineDash(se.dash ? [5, 4] : []); c.beginPath();
      for (let j = 0; j < se.x.length; j++) { const X = sx(se.x[j]), Y = sy(se.y[j]); j ? c.lineTo(X, Y) : c.moveTo(X, Y); }
      c.stroke(); c.setLineDash([]);
    } else if (se.t === 'pts') {
      c.fillStyle = col; c.globalAlpha = se.a || 0.5; const r = se.r || 1.6;
      for (let j = 0; j < se.x.length; j++) c.fillRect(sx(se.x[j]) - r / 2, sy(se.y[j]) - r / 2, r, r);
      c.globalAlpha = 1;
    } else if (se.t === 'mk') {
      c.strokeStyle = col; c.lineWidth = 1.6;
      for (let j = 0; j < se.x.length; j++) { c.beginPath(); c.arc(sx(se.x[j]), sy(se.y[j]), se.r || 4, 0, TAU); c.stroke(); }
    } else if (se.t === 'bar') {
      c.fillStyle = col;
      for (let j = 0; j < se.x.length; j++) { const X0 = sx(se.x[j]), X1 = sx(se.x[j] + se.bw); c.fillRect(X0, sy(se.y[j]), Math.max(1, X1 - X0 - 0.5), sy(y0) - sy(se.y[j])); }
    } else if (se.t === 'stem') {
      c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 1.6;
      for (let j = 0; j < se.x.length; j++) { const X = sx(se.x[j]); c.beginPath(); c.moveTo(X, sy(Math.max(y0, 0))); c.lineTo(X, sy(se.y[j])); c.stroke(); c.beginPath(); c.arc(X, sy(se.y[j]), 3, 0, TAU); c.fill(); }
    } else if (se.t === 'vl') {
      c.strokeStyle = col; c.setLineDash([3, 3]); c.lineWidth = 1;
      se.x.forEach(v => { c.beginPath(); c.moveTo(sx(v), oy); c.lineTo(sx(v), oy + ph); c.stroke(); }); c.setLineDash([]);
    }
  });
  c.restore();
  (o.lab || []).forEach(l => { c.fillStyle = C[l.c] || C.ink2; c.textAlign = l.al || 'left'; c.font = '500 11px ui-monospace, monospace'; c.fillText(l.t, sx(l.x), sy(l.y)); });
}
function drawMap(cv, r, frame) {
  const p = r.p, dpr = window.devicePixelRatio || 1, W = Math.max(240, cv.clientWidth || 320), H = 190;
  cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + 'px';
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  const C = colors(cv), Lm = 46, Bm = 28, Tm = 6, pw = W - Lm - 10, ph = H - Bm - Tm;
  c.font = '11px ui-monospace, monospace';
  if (!frame) {
    const cw = pw / p.S, rh = ph / p.P;
    for (let a = 0; a < p.P; a++) for (let s = 0; s < p.S; s++) {
      c.fillStyle = r.grid[a][s] ? C.s2 : C.s1; c.globalAlpha = r.grid[a][s] ? 0.95 : 0.35;
      c.fillRect(Lm + s * cw + 1, Tm + (p.P - 1 - a) * rh + 1, cw - 2, rh - 2);
    }
    c.globalAlpha = 1; c.fillStyle = C.ink3; c.textAlign = 'center';
    for (let s = 0; s < p.S; s++) c.fillText(String(s + 1), Lm + (s + 0.5) * cw, H - 14);
    c.textAlign = 'right';
    for (let a = 0; a < p.P; a++) if (p.P <= 12 || a % 2 === 0) c.fillText(String(a + 1), Lm - 4, Tm + (p.P - 1 - a + 0.5) * rh + 4);
    c.fillStyle = C.ink2; c.textAlign = 'center'; c.fillText('symbol in the block (rows: subcarrier)', Lm + pw / 2, H - 1);
    return;
  }
  const N = p.N, U = r.U, cw = pw / p.S, rh = ph / N, k0 = p.Nco - Math.floor(U / 2);
  c.fillStyle = C.ink3; c.globalAlpha = 0.12; c.fillRect(Lm, Tm, pw, ph); c.globalAlpha = 1;
  const y = k => Tm + (N / 2 - 1 - k) * rh;
  for (const pass of [0, 1]) for (let i = 0; i < U; i++) for (let s = 0; s < p.S; s++) {
    const pil = r.grid[i % p.P][s]; if (pil !== pass) continue;
    c.fillStyle = pil ? C.s2 : C.s1; c.globalAlpha = pil ? 1 : 0.5;
    const hh = Math.max(rh, U === 1 ? 4 : pil ? 1.5 : 1); c.fillRect(Lm + s * cw + 1, y(k0 + i) - (hh - rh) / 2, cw - 2, hh);
  }
  c.globalAlpha = 1; c.fillStyle = C.ink3; c.textAlign = 'right';
  [N / 2 - 1, 0, -N / 2].forEach(k => c.fillText(String(k), Lm - 4, y(k) + rh / 2 + 4));
  c.textAlign = 'center'; for (let s = 0; s < p.S; s++) c.fillText(String(s + 1), Lm + (s + 0.5) * cw, H - 14);
  c.fillStyle = C.ink2; c.fillText('symbol of the frame (rows: k, grey = guard)', Lm + pw / 2, H - 1);
}

/* ---------------- figures ---------------- */
const FIGS = [
  ['map', 'Figs 1–2 · Resource block and frame maps'],
  ['pdp', 'Fig 3 · Power profile of the impulse response'],
  ['hf', 'Fig 4 · Channel frequency response H(f)'],
  ['tx', 'Fig 5 · Transmitted OFDM signal (last 3 symbols)'],
  ['rx', 'Fig 6 · Received OFDM signal (last 3 symbols)'],
  ['hist', 'Fig 7 · Power histogram of the transmitted signal'],
  ['spec', 'Fig 8 · Spectrum of the transmitted signal'],
  ['estf', 'Fig 9 · Channel estimate in frequency'],
  ['estt', 'Fig 10 · Channel estimate in time'],
  ['const', 'Fig 11 · Constellations'],
];
function legend(items) { return '<div class="p1l-leg">' + items.map(i => '<span><i style="border-color:var(' + i[0] + ')' + (i[2] ? ';border-top-style:dashed' : '') + '"></i>' + i[1] + '</span>').join('') + '</div>'; }
function fig(key, r, body) {
  const p = r.p, U = r.U;
  const cv = () => { const e = document.createElement('canvas'); body.append(e); return e; };
  const note = h => { const d = document.createElement('div'); d.innerHTML = h; body.append(d); };
  if (key === 'map') {
    const a = cv(); drawMap(a, r, false); const b = cv(); drawMap(b, r, true);
    note(legend([['--s1', 'data'], ['--s2', 'pilot']]) + '<p class="p1l-cap">Pilot density ' + (r.D * 100).toFixed(1) + ' % · ' + U + ' used subcarriers of ' + p.N + (p.Nco ? ' · grid shifted ' + p.Nco : '') + '</p>');
    return () => { drawMap(a, r, false); drawMap(b, r, true); };
  }
  if (key === 'pdp') {
    const a = cv(), d = () => plot(a, { x: [-1, Math.max(p.L, 4)], y: [0, Math.max(...r.pw) * 1.15], xl: 'delay (samples) · 1 sample = ' + (1e6 / p.fm).toFixed(3) + ' µs', s: [{ t: 'stem', x: r.delays, y: r.pw, c: 's1' }] });
    d(); note('<p class="p1l-cap">' + r.delays.length + ' path(s), max delay ' + Math.max(...r.delays) + ' samples = ' + (Math.max(...r.delays) / p.fm * 1e6).toFixed(1) + ' µs · prefix ' + p.E + ' samples (' + (p.cyc ? 'cyclic' : 'guard') + ')</p>'); return d;
  }
  if (key === 'hf') {
    const a = cv(), b = cv(), ku = [r.hAt.k, r.hAt.k + U - 1];
    const lo = Math.min(...r.hf.db), hi = Math.max(...r.hf.db);
    const d = () => {
      plot(a, { h: 150, x: [-p.N / 2, p.N / 2], y: [Math.floor(Math.min(lo, -1) - 2), Math.ceil(Math.max(hi, 1) + 2)], xl: 'subcarrier k — modulus (dB)', shade: [{ x0: ku[0] - 0.5, x1: ku[1] + 0.5, c: 's1', a: U > 1 ? 0.1 : 0.4 }], s: [{ t: 'line', x: r.hf.k, y: r.hf.db, c: 's1' }].concat(U === 1 ? [{ t: 'mk', x: [r.hAt.k], y: [r.hAt.db], c: 's2' }] : []) });
      plot(b, { h: 150, x: [-p.N / 2, p.N / 2], y: [-180, 180], yt: [-180, -90, 0, 90, 180], xl: 'subcarrier k — phase (degrees)', shade: [{ x0: ku[0] - 0.5, x1: ku[1] + 0.5, c: 's1', a: U > 1 ? 0.1 : 0.4 }], s: [{ t: 'line', x: r.hf.k, y: r.hf.ph, c: 's3' }].concat(U === 1 ? [{ t: 'mk', x: [r.hAt.k], y: [r.hAt.ph], c: 's2' }] : []) });
    };
    d(); note('<p class="p1l-cap">' + (U === 1 ? 'At the used carrier k = ' + r.hAt.k + ': |H| = ' + r.hAt.db.toFixed(2) + ' dB, ∠H = ' + r.hAt.ph.toFixed(1) + '° → the received constellation is scaled and rotated by this.' : 'Shaded: the ' + U + ' used subcarriers. One path → flat; longer impulse response → faster ripple.') + '</p>'); return d;
  }
  if (key === 'tx' || key === 'rx') {
    const a = cv(), re = key === 'tx' ? r.tm.xr : r.tm.yr, im = key === 'tx' ? r.tm.xi : r.tm.yi;
    let m = 0; for (let j = 0; j < re.length; j++) m = Math.max(m, Math.abs(re[j]), Math.abs(im[j]));
    const d = () => plot(a, { h: 190, x: [r.tm.t[0], r.tm.t[r.tm.t.length - 1]], y: [-m * 1.1, m * 1.1], xl: 'time (ms)', shade: r.tm.pre.map(q => ({ x0: q[0], x1: q[1], c: 's2', a: 0.18 })), s: [{ t: 'line', x: r.tm.t, y: re, c: 's1', w: 1.2 }, { t: 'line', x: r.tm.t, y: im, c: 's2', w: 1.2 }] });
    d(); note(legend([['--s1', 'real part'], ['--s2', 'imaginary part']]) + (p.E ? '<p class="p1l-cap">Shaded: the prefix of each symbol (' + (p.cyc ? 'copy of the symbol end' : 'zeros') + ').</p>' : '')); return d;
  }
  if (key === 'hist') {
    const a = cv(), nb = r.hist.v.length, bw = r.hist.max / nb, xs = Array.from({ length: nb }, (_, j) => (j - 0.5) * bw), ym = Math.max(...r.hist.v);
    const d = () => plot(a, { h: 180, x: [-bw, r.hist.max], y: [0, ym * 1.1], xl: 'instantaneous power |x|²' + (U > 1 ? ' (mean = ' + r.pmean.toFixed(0) + ')' : ''), s: [{ t: 'bar', x: xs, y: Array.from(r.hist.v), bw, c: 's1' }] });
    d(); note('<p class="p1l-cap">Relative frequency. PAPR = ' + r.papr.toFixed(1) + ' dB.</p>'); return d;
  }
  if (key === 'spec') {
    const a = cv(), fc = p.fc / 1e6, zoom = U === 1, span = zoom ? 0.1 : p.fm / 2e6;
    const xs = [], ys = []; r.spec.f.forEach((f, j) => { if (Math.abs(f - fc) <= span) { xs.push(f); ys.push(r.spec.v[j]); } });
    const d = () => plot(a, { h: 180, x: [fc - span, fc + span], y: [-60, 3], L: 40, xl: 'frequency (MHz)' + (zoom ? ', zoom ±100 kHz' : ''), xt: zoom ? [fc - 0.05, fc, fc + 0.05] : null, nx: 4, xf: v => v.toFixed(zoom ? 2 : 1), s: [{ t: 'line', x: xs, y: ys, c: 's1', w: 1.2 }] });
    d(); note('<p class="p1l-cap">PSD in dB (0 = max). ' + (zoom ? 'Δf = ' + (r.df / 1e3).toFixed(1) + ' kHz, main lobe 2Δf wide, at f_c + ' + p.Nco + 'Δf.' : U + ' × ' + (r.df / 1e3).toFixed(0) + ' kHz = ' + (U * r.df / 1e6).toFixed(2) + ' MHz occupied.') + '</p>'); return d;
  }
  if (key === 'estf') {
    if (U === 1) { note('<p class="p1l-cap">One subcarrier: nothing to interpolate in frequency.</p>'); return () => {}; }
    const full = r.estf.pil.length >= U, Z = full ? U : Math.min(U, 4 * p.P);
    const cut = (arr) => arr.slice(0, Z), pil = r.estf.pil.filter(q => q[0] <= Z);
    const m = Math.max(...cut(r.estf.tr), ...cut(r.estf.er)), a = cv(), rbL = [];
    for (let j = p.P; j < Z; j += p.P) rbL.push(j + 0.5);
    const d = () => plot(a, { h: 190, x: [1, Z], y: [0, Math.min(m * 1.15, 4)], xl: 'subcarrier' + (full ? '' : ' (first 4 RBs)') + ' — |H|, last pilot symbol', s: [{ t: 'vl', x: rbL, c: 'ink3' }, { t: 'line', x: cut(r.estf.i), y: cut(r.estf.tr), c: 's1', w: 2 }, { t: 'line', x: cut(r.estf.i), y: cut(r.estf.er), c: 's2', dash: 1, w: 1.8 }, { t: 'mk', x: pil.map(q => q[0]), y: pil.map(q => q[1]), c: 's2', r: 4 }] });
    d(); note(legend([['--s1', 'real channel'], ['--s2', 'estimate (' + p.Meth + ')', 1]]) + '<p class="p1l-cap">Circles: pilots (LS estimate Y/X). Dotted: RB borders; each RB is interpolated from its own pilots (' + (p.Meth === 'linear' ? 'linear, held flat outside them' : p.Meth) + ').</p>'); return d;
  }
  if (key === 'estt') {
    const a = cv(), m = Math.max(1e-3, ...r.estt.hr.map(Math.abs), ...r.estt.hi.map(Math.abs), ...r.estt.er.map(Math.abs), ...r.estt.ei.map(Math.abs));
    const d = () => plot(a, { h: 190, x: [r.estt.s[0], r.estt.s[r.estt.s.length - 1]], y: [-Math.min(m, 4) * 1.1, Math.min(m, 4) * 1.1], nx: 4, xl: 'OFDM symbol (subcarrier ' + r.estt.sc + ')', s: [{ t: 'vl', x: r.estt.pil, c: 'ink3' }, { t: 'line', x: r.estt.s, y: r.estt.hr, c: 's1', w: 1.8 }, { t: 'line', x: r.estt.s, y: r.estt.hi, c: 's3', w: 1.8 }, { t: 'line', x: r.estt.s, y: r.estt.er, c: 's2', dash: 1 }, { t: 'line', x: r.estt.s, y: r.estt.ei, c: 's2', dash: 1 }] });
    d(); note(legend([['--s1', 'Re H real'], ['--s3', 'Im H real'], ['--s2', 'estimate', 1]]) + '<p class="p1l-cap">Dotted verticals: pilot symbols. f_D = ' + r.fD.toFixed(0) + ' Hz.</p>'); return d;
  }
  if (key === 'const') {
    const wrap = document.createElement('div'); wrap.className = 'p1l-c3'; body.append(wrap);
    const parts = [['Transmitted', r.cons.tx, 1.6], ['Received (before compensation)', r.cons.rx, 0], [p.sc ? 'Compensated + IDFT' : 'Compensated', r.cons.cp, 1.6]];
    const cvs = parts.map(q => { const d = document.createElement('div'), t = document.createElement('p'), e = document.createElement('canvas'); t.className = 'p1l-cap'; t.textContent = q[0]; d.append(t, e); wrap.append(d); return e; });
    const d = () => parts.forEach((q, j) => {
      let lim = q[2];
      if (!lim) { const v = []; for (let n = 0; n < q[1][0].length; n++) v.push(Math.max(Math.abs(q[1][0][n]), Math.abs(q[1][1][n]))); v.sort((x, y) => x - y); lim = Math.max(0.5, v[Math.floor(v.length * 0.99)] * 1.15); }
      plot(cvs[j], { square: 1, L: 34, x: [-lim, lim], y: [-lim, lim], nx: 4, ny: 4, s: [{ t: 'pts', x: q[1][0], y: q[1][1], c: j === 2 ? 's2' : 's1', r: 2, a: 0.45 }] });
    });
    d(); return d;
  }
  return () => {};
}

/* ---------------- widget ---------------- */
const CACHE = {};
function run(series, idx) { const key = series + idx; if (!CACHE[key]) CACHE[key] = simulate(params(series, idx)); return CACHE[key]; }
const CSS = `
.p1l { background: var(--surface); border: 1px solid var(--line-2); border-radius: 12px; padding: 16px; margin: 1.3em 0; display: grid; gap: 12px; min-width: 0; }
.p1l-h { display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: baseline; }
.p1l-h span { font: 500 .66rem/1.3 var(--f-m); letter-spacing: .09em; text-transform: uppercase; color: var(--accent); }
.p1l-h b { font: 600 1rem/1.3 var(--f-b); }
.p1l-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.p1l .seg button { min-width: 3.2em; }
.p1l-btn { font: 500 .84rem/1.2 var(--f-b); border: 1px solid var(--line-2); background: var(--bg); color: var(--ink); padding: 7px 12px; border-radius: 8px; cursor: pointer; }
.p1l-btn:hover { border-color: var(--accent); }
.p1l-what { background: var(--surface-2); border-radius: 9px; padding: 10px 14px; font-size: .93rem; }
.p1l-what p { margin: .25em 0; }
.p1l-what .chg { font-weight: 600; }
.p1l-what .ref { color: var(--ink-3); font-size: .86rem; }
.p1l-kv { display: flex; flex-wrap: wrap; gap: 6px 18px; font: 400 .84rem/1.4 var(--f-m); color: var(--ink-2); }
.p1l-kv b { color: var(--ink); font-weight: 600; }
.p1l-figs { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 12px; }
.p1l-fig { border: 1px solid var(--line); border-radius: 10px; padding: 10px; min-width: 0; background: var(--bg); }
.p1l-fig.focus { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent) inset; }
.p1l-fig h4 { margin: 0 0 6px; font: 600 .82rem/1.3 var(--f-b); display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; }
.p1l-fig.focus h4::after { content: "look here"; font: 500 .62rem/1.3 var(--f-m); letter-spacing: .08em; text-transform: uppercase; color: var(--accent); }
.p1l-fig.wide { grid-column: 1 / -1; }
.p1l canvas { display: block; width: 100%; }
.p1l-cap { margin: 4px 0 0; font-size: .8rem; color: var(--ink-3); }
.p1l-c3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 8px; }
.p1l-leg { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: .78rem; color: var(--ink-2); margin-top: 4px; }
.p1l-leg i { display: inline-block; width: 18px; border-top: 2.5px solid; vertical-align: middle; margin-right: 5px; }
.p1l-busy { font-size: .9rem; color: var(--ink-3); padding: 18px 0; }
.p1l-quiz { display: grid; gap: 8px; }
.p1l-quiz .opts { display: flex; flex-wrap: wrap; gap: 6px; }
.p1l-quiz .opts button.ok { border-color: var(--ok); background: var(--ok-soft); }
.p1l-quiz .opts button.no { border-color: var(--no); background: var(--no-soft); }
.p1l-quiz .fb { font-size: .92rem; }
`;
(function () { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); })();

function tex(s) { return window.katex ? s.replace(/\$([^$]+)\$/g, (_, t) => { try { return window.katex.renderToString(t, { throwOnError: false }); } catch (e) { return t; } }) : s.replace(/\$([^$]+)\$/g, '$1').replace(/\\,/g, ' ').replace(/\\angle/g, '∠').replace(/\\cdot/g, '·').replace(/\\pi/g, 'π').replace(/\\Delta/g, 'Δ'); }

function mount(el, series) {
  series = TESTS[series] ? series : '1C';
  const list = TESTS[series], names = { '1C': 'single carrier (OFDM_1C)', 'MC': 'multicarrier (OFDM_MC)', 'SC': 'SC-FDM (OFDM_SC)' };
  el.classList.add('p1l');
  el.innerHTML = '<div class="p1l-h"><span>Lab · runs in your browser</span><b>Practice 1, ' + names[series] + '</b></div>' +
    '<div class="p1l-bar"><div class="seg">' + list.map((t, i) => '<button type="button" data-i="' + i + '">' + t.id + '</button>').join('') + '</div>' +
    '<button type="button" class="p1l-btn" data-q>Quiz me: which test is this?</button></div><div class="p1l-body"></div>';
  const body = el.querySelector('.p1l-body'), btns = [...el.querySelectorAll('.seg button')];
  let redraws = [], cur = 0, job = 0;
  const draw = () => redraws.forEach(f => f());
  if (window.ResizeObserver) { let w = 0, tm; new ResizeObserver(() => { if (Math.abs(el.clientWidth - w) < 4) return; w = el.clientWidth; clearTimeout(tm); tm = setTimeout(draw, 120); }).observe(el); }

  function figures(r, t, quiz) {
    const box = document.createElement('div'); box.className = 'p1l-figs';
    redraws = [];
    FIGS.forEach(([k, title]) => {
      if (r.U === 1 && k === 'estf') return;
      const f = document.createElement('div'); f.className = 'p1l-fig' + (!quiz && t.look.includes(k) ? ' focus' : '') + (k === 'const' || k === 'tx' || k === 'rx' ? ' wide' : '');
      f.innerHTML = '<h4>' + title + '</h4>'; box.append(f);
      if (!box.parentNode) body.append(box);
      redraws.push(fig(k, r, f));
    });
    return box;
  }
  function kvs(r, quiz) {
    const p = r.p, d = document.createElement('div'); d.className = 'p1l-kv';
    const rows = quiz ? [] : [['Δf', (r.df / 1e3).toFixed(2) + ' kHz'], ['T_S', (p.N / p.fm * 1e6).toFixed(1) + ' µs'], ['prefix', p.E + ' (' + (p.E / p.fm * 1e6).toFixed(1) + ' µs, ' + (p.E ? (p.cyc ? 'cyclic' : 'guard') : 'none') + ')'], ['η', (r.eff * 100).toFixed(2) + ' %'], ['pilot density', (r.D * 100).toFixed(1) + ' %'], ['bit rate', r.Rb >= 1e6 ? (r.Rb / 1e6).toFixed(2) + ' Mbit/s' : (r.Rb / 1e3).toFixed(1) + ' kbit/s'], ['f_D', r.fD.toFixed(0) + ' Hz'], ['SNR', p.SNR + ' dB'], ['estimation', p.ChEst ? 'realistic, ' + p.Meth : 'ideal'], ['data', p.M + '-QAM']];
    rows.push(['SER', r.ser ? r.ser.toExponential(2) : '0'], ['BER', r.ber ? r.ber.toExponential(2) : '0'], ['PAPR', r.papr.toFixed(1) + ' dB']);
    d.innerHTML = rows.map(q => '<span>' + q[0] + ' <b>' + q[1] + '</b></span>').join('');
    return d;
  }
  function show(i) {
    cur = i; btns.forEach((b, j) => b.classList.toggle('on', j === i)); el._p1test = i;
    body.innerHTML = '<p class="p1l-busy">Simulating ' + series + ' ' + list[i].id + '…</p>';
    const my = ++job;
    setTimeout(() => {
      if (my !== job) return;
      let r; try { r = run(series, i); } catch (e) { body.innerHTML = '<p class="p1l-busy">The simulation failed.</p>'; if (window.console) console.error(e); return; }
      const t = list[i]; body.innerHTML = '';
      const w = document.createElement('div'); w.className = 'p1l-what';
      w.innerHTML = '<p class="chg">' + t.id + ' · ' + (i ? 'Change: ' : '') + t.d + '</p><p>' + tex(t.note) + '</p>' + (t.ref ? '<p class="ref">Tutor’s guidelines (MATLAB): ' + t.ref + '</p>' : '');
      body.append(w, kvs(r, false));
      figures(r, t, false); draw();
      const cap = document.createElement('p'); cap.className = 'p1l-cap';
      cap.textContent = 'Simulated here with ' + r.p.frames + ' frames (MATLAB: 500) and a random channel of the same type (noise calibrated on the guidelines’ MC P3): the figures and the trends from test to test match the practice; exact numbers differ.';
      body.append(cap);
    }, 30);
  }
  function quiz() {
    btns.forEach(b => b.classList.remove('on'));
    const i = Math.floor(Math.random() * list.length);
    body.innerHTML = '<p class="p1l-busy">Preparing a test…</p>';
    const my = ++job;
    setTimeout(() => {
      if (my !== job) return;
      const r = run(series, i); body.innerHTML = '';
      const q = document.createElement('div'); q.className = 'p1l-quiz';
      q.innerHTML = '<p class="p1l-what">These figures come from one of the ' + series + ' tests. Which one? Look at the maps, the time signal, the histogram, the estimate and the constellation, then choose.</p><div class="opts">' +
        list.map((t, j) => '<button type="button" class="p1l-btn" data-j="' + j + '">' + t.id + ' · ' + t.d + '</button>').join('') + '</div><p class="fb"></p>';
      body.append(q, kvs(r, true)); figures(r, list[i], true); draw();
      q.querySelectorAll('[data-j]').forEach(b => b.addEventListener('click', () => {
        const j = +b.dataset.j, ok = j === i;
        b.classList.add(ok ? 'ok' : 'no');
        if (ok) q.querySelector('[data-j="' + i + '"]').classList.add('ok');
        q.querySelector('.fb').innerHTML = (ok ? '<b>Right.</b> ' : '<b>Not this one.</b> ' + (j !== i ? 'Try again, or ' : '')) + (ok ? tex(list[i].note) : '<a href="#" data-show>show the answer</a>.');
        const s = q.querySelector('[data-show]'); if (s) s.addEventListener('click', e => { e.preventDefault(); show(i); });
      }));
    }, 30);
  }
  btns.forEach((b, i) => b.addEventListener('click', () => show(i)));
  el.querySelector('[data-q]').addEventListener('click', quiz);
  el._p1show = show;
  // run lazily, when the lab scrolls into view
  if (window.IntersectionObserver) {
    body.innerHTML = '<p class="p1l-busy">The lab starts when you scroll here.</p>';
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); if (!job) show(0); } }, { rootMargin: '200px' });
    io.observe(el);
  } else show(0);
}

window.P1Lab = { mount, _sim: { simulate, params, TESTS } };
})();
