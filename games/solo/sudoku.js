// Sudoku — single player, runs entirely in the browser (works offline). Puzzles are generated on the
// device with a unique solution. Progress and best times are saved here. mount(root, kit) → { destroy }
const LEVELS = { easy: { label: 'Easy', givens: 40 }, medium: { label: 'Medium', givens: 32 }, hard: { label: 'Hard', givens: 26 } };
const KEY = 'solo_sudoku', BEST = 'solo_sudoku_best';
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* full */ } };
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const row = i => Math.floor(i / 9), col = i => i % 9, box = i => Math.floor(row(i) / 3) * 3 + Math.floor(col(i) / 3);
const PEERS = Array.from({ length: 81 }, (_, i) => {
  const s = new Set();
  for (let k = 0; k < 81; k++) if (k !== i && (row(k) === row(i) || col(k) === col(i) || box(k) === box(i))) s.add(k);
  return [...s];
});

// Counts solutions (stops at `limit`). grid: array of 81 numbers, 0 = empty. Fills `out` with the first solution.
function solve(grid, limit = 2, out = null, rand = false) {
  const g = grid.slice();
  const R = Array(9).fill(0), C = Array(9).fill(0), B = Array(9).fill(0);
  for (let i = 0; i < 81; i++) if (g[i]) { const b = 1 << g[i]; R[row(i)] |= b; C[col(i)] |= b; B[box(i)] |= b; }
  let count = 0;
  const rec = () => {
    let best = -1, bestMask = 0, bestN = 10;
    for (let i = 0; i < 81; i++) {
      if (g[i]) continue;
      const m = ~(R[row(i)] | C[col(i)] | B[box(i)]) & 0x3fe;
      let n = 0; for (let x = m; x; x &= x - 1) n++;
      if (n < bestN) { best = i; bestMask = m; bestN = n; if (n <= 1) break; }
    }
    if (best < 0) { count++; if (out && count === 1) out.splice(0, 81, ...g); return count >= limit; }
    const digits = [];
    for (let d = 1; d <= 9; d++) if (bestMask & (1 << d)) digits.push(d);
    if (rand) for (let k = digits.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [digits[k], digits[j]] = [digits[j], digits[k]]; }
    const r = row(best), c = col(best), bx = box(best);
    for (const d of digits) {
      const b = 1 << d;
      g[best] = d; R[r] |= b; C[c] |= b; B[bx] |= b;
      if (rec()) return true;
      g[best] = 0; R[r] &= ~b; C[c] &= ~b; B[bx] &= ~b;
    }
    return false;
  };
  rec();
  return count;
}

export function generate(givens) {
  const full = [];
  solve(Array(81).fill(0), 1, full, true);
  const puzzle = full.slice();
  const order = [...Array(81).keys()].sort(() => Math.random() - 0.5);
  let filled = 81;
  for (const i of order) {
    if (filled <= givens) break;
    const keep = puzzle[i];
    puzzle[i] = 0;
    if (solve(puzzle, 2) !== 1) puzzle[i] = keep; else filled--;
  }
  return { puzzle, solution: full };
}

export function mount(root, kit) {
  const { sound, fx } = kit;
  let g = load(KEY, null);
  let timer = null, sel = -1, notesMode = false;
  root.innerHTML = `
    <div class="solo sd">
      <div class="seg ms-levels" role="group" aria-label="Difficulty">${Object.entries(LEVELS).map(([k, l]) => `<button data-level="${k}">${l.label}</button>`).join('')}</div>
      <div class="ms-bar card"><span>❌ <b data-mist>0</b></span><b data-lvl></b><span>⏱ <b data-time>0:00</b></span></div>
      <div class="sd-grid" role="grid" aria-label="Sudoku"></div>
      <div class="sd-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button class="sd-num" data-n="${n}">${n}<small></small></button>`).join('')}</div>
      <div class="sd-tools">
        <button class="btn small" data-undo>↩️ Undo</button>
        <button class="btn small" data-erase>🧽 Erase</button>
        <button class="btn small" data-notes aria-pressed="false">✏️ Notes</button>
        <button class="btn small" data-hint>💡 Hint</button>
      </div>
      <button class="btn block" data-new style="margin-top:12px">New puzzle</button>
    </div>`;
  const gridEl = root.querySelector('.sd-grid');

  function fresh(level = g?.level || 'easy') {
    gridEl.innerHTML = '<div class="loading" style="min-height:0;grid-column:1/-1;padding:40px"><div class="spinner"></div></div>';
    setTimeout(() => {
      const { puzzle, solution } = generate(LEVELS[level].givens);
      g = { level, puzzle, solution, vals: puzzle.slice(), notes: Array(81).fill(0), mistakes: 0, time: 0, done: false, undo: [] };
      sel = puzzle.findIndex(v => !v);
      persist(); draw(); startClock();
    }, 30);
  }
  const persist = () => save(KEY, g);
  function startClock() {
    clearInterval(timer);
    timer = setInterval(() => { if (!g.done && !document.hidden) { g.time++; root.querySelector('[data-time]').textContent = fmt(g.time); if (g.time % 5 === 0) persist(); } }, 1000);
  }
  function put(n) {
    if (sel < 0 || g.done || g.puzzle[sel]) return;
    g.undo.push([sel, g.vals[sel], g.notes[sel]]);
    if (g.undo.length > 200) g.undo.shift();
    if (notesMode) {
      if (g.vals[sel]) return;
      g.notes[sel] ^= 1 << n; sound.play('tap');
    } else {
      if (g.vals[sel] === n) { g.vals[sel] = 0; sound.play('tap'); }
      else {
        g.vals[sel] = n; g.notes[sel] = 0;
        if (n !== g.solution[sel]) { g.mistakes++; sound.play('bad'); fx.haptic(40); fx.shake(gridEl.children[sel]); }
        else {
          for (const p of PEERS[sel]) g.notes[p] &= ~(1 << n);
          sound.play('pop');
          checkUnits(sel);
        }
      }
    }
    if (g.vals.every((v, i) => v === g.solution[i])) return win();
    persist(); draw();
  }
  function checkUnits(i) {
    const units = [k => row(k) === row(i), k => col(k) === col(i), k => box(k) === box(i)];
    if (units.some(u => [...Array(81).keys()].filter(u).every(k => g.vals[k] === g.solution[k]))) sound.play('coin');
  }
  function win() {
    g.done = true; clearInterval(timer);
    const best = load(BEST, {});
    const record = !best[g.level] || g.time < best[g.level];
    if (record) { best[g.level] = g.time; save(BEST, best); }
    sound.play('win'); fx.confetti();
    fx.toast(record ? `Solved! New best: ${fmt(g.time)}` : `Solved in ${fmt(g.time)}`, 'good');
    persist(); draw();
  }

  function draw() {
    root.querySelectorAll('[data-level]').forEach(b => b.setAttribute('aria-pressed', b.dataset.level === g.level));
    root.querySelector('[data-lvl]').textContent = LEVELS[g.level].label;
    root.querySelector('[data-mist]').textContent = g.mistakes;
    root.querySelector('[data-time]').textContent = fmt(g.time);
    const sv = sel >= 0 ? g.vals[sel] : 0;
    let html = '';
    for (let i = 0; i < 81; i++) {
      const v = g.vals[i];
      const cls = ['sd-c'];
      if (g.puzzle[i]) cls.push('given');
      if (i === sel) cls.push('sel');
      else if (sel >= 0 && (row(i) === row(sel) || col(i) === col(sel) || box(i) === box(sel))) cls.push('peer');
      if (v && sv && v === sv && i !== sel) cls.push('same');
      if (v && v !== g.solution[i]) cls.push('wrong');
      if (col(i) % 3 === 2 && col(i) !== 8) cls.push('sd-br');
      if (row(i) % 3 === 2 && row(i) !== 8) cls.push('sd-bb');
      let inner = v || '';
      if (!v && g.notes[i]) inner = `<span class="sd-notes">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<i>${g.notes[i] & (1 << n) ? n : ''}</i>`).join('')}</span>`;
      html += `<button class="${cls.join(' ')}" data-i="${i}">${inner}</button>`;
    }
    gridEl.innerHTML = html;
    const counts = Array(10).fill(0);
    g.vals.forEach((v, i) => { if (v && v === g.solution[i]) counts[v]++; });
    root.querySelectorAll('.sd-num').forEach(b => { const n = +b.dataset.n; b.classList.toggle('done', counts[n] === 9); b.querySelector('small').textContent = 9 - counts[n] || ''; });
    const nb = root.querySelector('[data-notes]');
    nb.setAttribute('aria-pressed', notesMode); nb.classList.toggle('primary', notesMode);
  }

  gridEl.addEventListener('click', e => { const c = e.target.closest('[data-i]'); if (!c) return; sel = Number(c.dataset.i); sound.play('tap'); draw(); });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.closest('.sd-grid')) return;
    const d = b.dataset;
    if (d.level) { sound.play('tap'); fresh(d.level); }
    else if (d.n) put(Number(d.n));
    else if (b.hasAttribute('data-new')) { sound.play('pop'); fresh(); }
    else if (b.hasAttribute('data-notes')) { notesMode = !notesMode; sound.play('tap'); draw(); }
    else if (b.hasAttribute('data-erase')) { if (sel >= 0 && !g.puzzle[sel] && !g.done) { g.undo.push([sel, g.vals[sel], g.notes[sel]]); g.vals[sel] = 0; g.notes[sel] = 0; sound.play('tap'); persist(); draw(); } }
    else if (b.hasAttribute('data-undo')) { const u = g.undo.pop(); if (u && !g.done) { [sel, g.vals[u[0]], g.notes[u[0]]] = [u[0], u[1], u[2]]; sound.play('tap'); persist(); draw(); } }
    else if (b.hasAttribute('data-hint')) {
      if (g.done) return;
      let i = sel >= 0 && !g.puzzle[sel] && g.vals[sel] !== g.solution[sel] ? sel : g.vals.findIndex((v, k) => v !== g.solution[k]);
      if (i < 0) return;
      g.undo.push([i, g.vals[i], g.notes[i]]);
      g.vals[i] = g.solution[i]; g.notes[i] = 0; sel = i;
      sound.play('buy');
      if (g.vals.every((v, k) => v === g.solution[k])) return win();
      persist(); draw();
    }
  });
  const onKey = e => {
    if (e.key >= '1' && e.key <= '9') put(Number(e.key));
    else if (e.key === 'Backspace' || e.key === 'Delete') root.querySelector('[data-erase]').click();
    else if (e.key.startsWith('Arrow') && sel >= 0) {
      const d = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[e.key];
      sel = Math.min(80, Math.max(0, sel + d)); draw(); e.preventDefault();
    }
  };
  addEventListener('keydown', onKey);

  if (!g || !g.solution) fresh('easy');
  else { sel = g.vals.findIndex(v => !v); draw(); if (!g.done) startClock(); }
  return { destroy() { clearInterval(timer); removeEventListener('keydown', onKey); if (g) persist(); } };
}

export function bestText() {
  const b = load(BEST, {});
  const parts = Object.entries(LEVELS).filter(([k]) => b[k]).map(([k, l]) => `${l.label} ${fmt(b[k])}`);
  return parts.length ? `Best: ${parts.join(', ')}` : '';
}
