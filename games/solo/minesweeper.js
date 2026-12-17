// Minesweeper — single player, runs entirely in the browser (works offline). Progress and best times
// are saved on this device. mount(root, kit) → { destroy }
const LEVELS = {
  easy: { label: 'Easy', cols: 9, rows: 9, mines: 10 },
  medium: { label: 'Medium', cols: 12, rows: 16, mines: 30 },
  hard: { label: 'Hard', cols: 14, rows: 22, mines: 58 },
};
const KEY = 'solo_mines', BEST = 'solo_mines_best';
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* full */ } };
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function mount(root, kit) {
  const { sound, fx } = kit;
  let g = load(KEY, null);
  let timer = null, flagMode = false, press = null;
  root.innerHTML = `
    <div class="solo ms">
      <div class="seg ms-levels" role="group" aria-label="Difficulty">${Object.entries(LEVELS).map(([k, l]) => `<button data-level="${k}">${l.label}</button>`).join('')}</div>
      <div class="ms-bar card">
        <span title="Mines left">💣 <b data-left>0</b></span>
        <button class="ms-face" data-new aria-label="New game">🙂</button>
        <span title="Time">⏱ <b data-time>0:00</b></span>
      </div>
      <div class="ms-board-wrap"><div class="ms-board" role="grid"></div></div>
      <div class="row ms-tools">
        <button class="btn" data-mode aria-pressed="false">⛏️ Dig</button>
        <button class="btn" data-new>New game</button>
      </div>
      <p class="dock-hint">Tap to dig. Switch to 🚩 (or press and hold) to place a flag. Tap a number whose flags are all placed to clear around it.</p>
    </div>`;
  const boardEl = root.querySelector('.ms-board');
  const face = root.querySelector('.ms-face');

  function fresh(level = g?.level || 'easy') {
    const L = LEVELS[level];
    g = { level, cols: L.cols, rows: L.rows, mines: L.mines, cells: Array(L.cols * L.rows).fill(0), mine: null, open: [], flag: [], state: 'ready', time: 0 };
    persist(); draw();
  }
  function persist() { save(KEY, g); }
  const nb = i => {
    const out = [], x = i % g.cols, y = Math.floor(i / g.cols);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < g.cols && ny < g.rows) out.push(ny * g.cols + nx);
    }
    return out;
  };
  function plant(safe) {
    const n = g.cols * g.rows, banned = new Set([safe, ...nb(safe)]);
    const spots = [];
    for (let i = 0; i < n; i++) if (!banned.has(i)) spots.push(i);
    for (let i = spots.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [spots[i], spots[j]] = [spots[j], spots[i]]; }
    g.mine = Array(n).fill(0);
    for (const i of spots.slice(0, g.mines)) g.mine[i] = 1;
    g.cells = g.mine.map((m, i) => (m ? -1 : nb(i).reduce((t, k) => t + g.mine[k], 0)));
    g.open = Array(n).fill(0); g.flag = Array(n).fill(0);
    g.state = 'play';
    startClock();
  }
  function startClock() {
    clearInterval(timer);
    timer = setInterval(() => { if (g.state === 'play' && !document.hidden) { g.time++; root.querySelector('[data-time]').textContent = fmt(g.time); if (g.time % 5 === 0) persist(); } }, 1000);
  }
  function reveal(i) {
    const stack = [i]; let opened = 0;
    while (stack.length) {
      const k = stack.pop();
      if (g.open[k] || g.flag[k]) continue;
      g.open[k] = 1; opened++;
      if (g.cells[k] === 0) for (const m of nb(k)) if (!g.open[m]) stack.push(m);
    }
    return opened;
  }
  function dig(i) {
    if (g.state === 'ready') plant(i);
    if (g.state !== 'play' || g.flag[i]) return;
    if (g.open[i]) { // chord
      const around = nb(i);
      if (g.cells[i] > 0 && around.filter(k => g.flag[k]).length === g.cells[i]) {
        let boom = false, n = 0;
        for (const k of around) if (!g.open[k] && !g.flag[k]) { if (g.mine[k]) boom = true; n += reveal(k); }
        if (boom) return lose();
        if (n) sound.play(n > 3 ? 'step' : 'tap', 4);
      }
      return after();
    }
    if (g.mine[i]) { g.open[i] = 1; return lose(i); }
    const n = reveal(i);
    sound.play(n > 3 ? 'whoosh' : 'tap');
    after();
  }
  function flag(i) {
    if (g.state !== 'play' || g.open[i]) return;
    g.flag[i] ^= 1;
    sound.play('pop'); fx.haptic(15);
    persist(); draw();
  }
  function after() {
    const n = g.cols * g.rows;
    let closed = 0; for (let k = 0; k < n; k++) if (!g.open[k]) closed++;
    if (closed === g.mines) return win();
    persist(); draw();
  }
  function lose(hit) {
    g.state = 'lost'; g.hit = hit ?? -1;
    clearInterval(timer);
    sound.play('bankrupt'); fx.haptic(120); fx.shake(boardEl);
    persist(); draw();
  }
  function win() {
    g.state = 'won';
    clearInterval(timer);
    for (let k = 0; k < g.mine.length; k++) if (g.mine[k]) g.flag[k] = 1;
    const best = load(BEST, {});
    const record = !best[g.level] || g.time < best[g.level];
    if (record) { best[g.level] = g.time; save(BEST, best); }
    sound.play('win'); fx.confetti();
    fx.toast(record ? `New best time: ${fmt(g.time)}!` : `Cleared in ${fmt(g.time)}`, 'good');
    persist(); draw();
  }

  function draw() {
    root.querySelectorAll('[data-level]').forEach(b => b.setAttribute('aria-pressed', b.dataset.level === g.level));
    const flags = g.flag.length ? g.flag.reduce((a, b) => a + b, 0) : 0;
    root.querySelector('[data-left]').textContent = g.mines - flags;
    root.querySelector('[data-time]').textContent = fmt(g.time);
    face.textContent = g.state === 'lost' ? '😵' : g.state === 'won' ? '😎' : '🙂';
    boardEl.style.setProperty('--cols', g.cols);
    const n = g.cols * g.rows;
    let html = '';
    for (let i = 0; i < n; i++) {
      const open = g.open[i], fl = g.flag[i];
      let cls = 'ms-c', txt = '';
      if (open) {
        cls += ' open';
        if (g.mine?.[i]) { cls += ' boom'; txt = '💥'; }
        else if (g.cells[i] > 0) { cls += ` n${g.cells[i]}`; txt = g.cells[i]; }
      } else if (g.state === 'lost' && g.mine?.[i] && !fl) { cls += ' open mine'; txt = '💣'; }
      else if (fl) { cls += g.state === 'lost' && !g.mine?.[i] ? ' wrong' : ' flag'; txt = g.state === 'lost' && !g.mine?.[i] ? '❌' : '🚩'; }
      html += `<button class="${cls}" data-i="${i}" aria-label="cell">${txt}</button>`;
    }
    boardEl.innerHTML = html;
    const mode = root.querySelector('[data-mode]');
    mode.textContent = flagMode ? '🚩 Flag' : '⛏️ Dig';
    mode.setAttribute('aria-pressed', flagMode);
    mode.classList.toggle('primary', flagMode);
  }

  boardEl.addEventListener('pointerdown', e => {
    const c = e.target.closest('[data-i]'); if (!c) return;
    press = { i: Number(c.dataset.i), t: setTimeout(() => { press.long = true; flag(press.i); }, 420) };
  });
  const cancel = () => { if (press) clearTimeout(press.t); };
  boardEl.addEventListener('pointerleave', cancel);
  boardEl.addEventListener('pointercancel', () => { cancel(); press = null; });
  boardEl.addEventListener('contextmenu', e => e.preventDefault());
  boardEl.addEventListener('click', e => {
    const c = e.target.closest('[data-i]'); if (!c) return;
    cancel();
    if (press?.long) { press = null; return; }
    press = null;
    const i = Number(c.dataset.i);
    if (flagMode && !g.open[i]) flag(i); else dig(i);
  });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.closest('.ms-board')) return;
    if (b.dataset.level) { sound.play('tap'); fresh(b.dataset.level); }
    else if (b.hasAttribute('data-new')) { sound.play('pop'); fresh(); }
    else if (b.hasAttribute('data-mode')) { flagMode = !flagMode; sound.play('tap'); draw(); }
  });

  if (!g || !LEVELS[g.level]) fresh('easy'); else { draw(); if (g.state === 'play') startClock(); }
  return { destroy() { clearInterval(timer); persist(); } };
}

export function bestText() {
  const b = load(BEST, {});
  const parts = Object.entries(LEVELS).filter(([k]) => b[k]).map(([k, l]) => `${l.label} ${fmt(b[k])}`);
  return parts.length ? `Best: ${parts.join(', ')}` : '';
}
