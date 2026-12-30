// Ludo UI: classic cross-shaped board. Roll with the button below the board, then tap a glowing token.
import { START, SAFE, FINISH, HOME_IN, absOf, target } from './rules.js';

if (!document.querySelector('link[href$="ludo/ui.css"]')) {
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = new URL('./ui.css', import.meta.url).href;
  document.head.append(l);
}

const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
const HEX = { red: '#FF5A4E', green: '#2FCB6E', yellow: '#FFC22E', blue: '#3FA9F5' };
const LIGHT = { red: '#FFD0CC', green: '#C4F1D7', yellow: '#FFEDB8', blue: '#C9E6FC' };
const NAME = { red: 'Red', green: 'Green', yellow: 'Yellow', blue: 'Blue' };

// the 52 track squares as [row, col] on a 15×15 grid, starting at Red's start square
const TRACK = (() => {
  const t = [];
  for (let c = 1; c <= 5; c++) t.push([6, c]);
  for (let r = 5; r >= 0; r--) t.push([r, 6]);
  t.push([0, 7], [0, 8]);
  for (let r = 1; r <= 5; r++) t.push([r, 8]);
  for (let c = 9; c <= 14; c++) t.push([6, c]);
  t.push([7, 14], [8, 14]);
  for (let c = 13; c >= 9; c--) t.push([8, c]);
  for (let r = 9; r <= 14; r++) t.push([r, 8]);
  t.push([14, 7], [14, 6]);
  for (let r = 13; r >= 9; r--) t.push([r, 6]);
  for (let c = 5; c >= 0; c--) t.push([8, c]);
  t.push([7, 0], [6, 0]);
  return t;
})();
const HOME_COL = {
  red: [1, 2, 3, 4, 5].map(c => [7, c]), green: [1, 2, 3, 4, 5].map(r => [r, 7]),
  yellow: [13, 12, 11, 10, 9].map(c => [7, c]), blue: [13, 12, 11, 10, 9].map(r => [r, 7]),
};
const BASE = { red: [0, 0], green: [0, 9], yellow: [9, 9], blue: [9, 0] };
const GOAL = { red: [7.5, 6.38], green: [6.38, 7.5], yellow: [7.5, 8.62], blue: [8.62, 7.5] };   // inside each home triangle (rows/cols 6–9)
const SLOTS = [[2, 2], [2, 4], [4, 2], [4, 4]];

// centre of the cell (in cell units) where a token at this progress sits
function spot(color, p, t) {
  if (p < 0) { const [br, bc] = BASE[color], [sr, sc] = SLOTS[t]; return [br + sr, bc + sc]; }
  if (p >= FINISH) { const [gr, gc] = GOAL[color], o = (t - 1.5) * 0.5; return color === 'red' || color === 'yellow' ? [gr + o, gc] : [gr, gc + o]; }
  if (p >= HOME_IN) { const [r, c] = HOME_COL[color][p - HOME_IN]; return [r + 0.5, c + 0.5]; }
  const [r, c] = TRACK[(START[color] + p) % 52];
  return [r + 0.5, c + 0.5];
}

export function mount(root, ctx) { return new LudoUI(root, ctx); }

class LudoUI {
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx; this.kit = ctx.kit;
    this.s = null; this.snap = null; this.busy = false;
    root.innerHTML = `
      <div class="ld">
        <div class="ld-players"></div>
        <div class="ld-board-wrap"><div class="ld-board"><div class="ld-cells"></div><div class="ld-tokens"></div></div></div>
        <div class="ld-dock"><div class="ld-die"></div><div class="ld-side"><div class="ld-msg" aria-live="polite"></div><div class="ld-act"></div></div></div>
      </div>`;
    this.cells = root.querySelector('.ld-cells');
    this.tokensEl = root.querySelector('.ld-tokens');
    this.playersEl = root.querySelector('.ld-players');
    this.msg = root.querySelector('.ld-msg');
    this.actEl = root.querySelector('.ld-act');
    this.dice = new this.kit.Dice(root.querySelector('.ld-die'), { count: 1, size: 56 });
    this.dice.set([6], true);
    this.tokensEl.addEventListener('click', e => this.onToken(e));
    root.querySelector('.ld-board').addEventListener('click', e => { if (!e.target.closest('.tk')) this.onBoardTap(e); });
    this.actEl.onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) this.onAct(b); };
  }

  get my() { return this.s ? this.s.players.findIndex(p => same(p.name, this.ctx.me.name)) : -1; }
  myTurn() { return this.s && !this.s.over && this.s.turn === this.my; }
  anchorFor(name) { const i = this.s?.players.findIndex(p => same(p.name, name)); return i >= 0 ? this.playersEl.children[i] : null; }
  async act(move, btn) {
    if (this.busy) return false;
    this.busy = true;
    if (btn) btn.disabled = true;
    let ok = true;
    try { await this.ctx.send(move); } catch { ok = false; }
    this.busy = false;
    if (btn?.isConnected) btn.disabled = false;
    return ok;
  }

  // ------------------------------------------------------------------ board
  drawBoard() {
    const used = new Set(this.s.players.map(p => p.color));
    let h = '';
    for (const [color, [br, bc]] of Object.entries(BASE)) {
      h += `<div class="base ${used.has(color) ? '' : 'unused'}" style="--c:${HEX[color]};--cl:${LIGHT[color]};grid-area:${br + 1}/${bc + 1}/span 6/span 6"><div class="yard"></div></div>`;
      for (const [sr, sc] of SLOTS) h += `<i class="slot ${used.has(color) ? '' : 'unused'}" style="--c:${HEX[color]};--cl:${LIGHT[color]};left:${((bc + sc) / 15) * 100}%;top:${((br + sr) / 15) * 100}%"></i>`;
    }
    TRACK.forEach(([r, c], i) => {
      const startOf = Object.keys(START).find(k => START[k] === i);
      const star = SAFE.includes(i) && !startOf;
      h += `<div class="lc ${startOf ? 'start' : ''} ${star ? 'star' : ''}" style="grid-area:${r + 1}/${c + 1};${startOf ? `--c:${HEX[startOf]}` : ''}">${startOf ? '<b>➜</b>' : star ? '<b>★</b>' : ''}</div>`;
    });
    for (const [color, cells] of Object.entries(HOME_COL)) for (const [r, c] of cells) h += `<div class="lc homecol" style="grid-area:${r + 1}/${c + 1};--c:${HEX[color]}"></div>`;
    h += `<div class="goal" style="grid-area:7/7/span 3/span 3"></div>`;
    this.cells.innerHTML = h;
    // start arrows point along the direction of travel
    const dir = { red: 0, green: 90, yellow: 180, blue: 270 };
    this.cells.querySelectorAll('.lc.start').forEach((el, k) => { const color = Object.keys(START)[k]; el.querySelector('b').style.rotate = `${dir[color]}deg`; });
  }
  tokenEls() { return [...this.tokensEl.children]; }
  layoutTokens(skip = null) {
    const s = this.s;
    // group tokens per cell so stacks spread out a little
    const groups = new Map();
    s.players.forEach((p, i) => p.tokens.forEach((pos, t) => {
      if (p.out) return;
      const [r, c] = spot(p.color, pos, t);
      const key = pos < 0 || pos >= FINISH ? `${i}:${t}:x` : `${r},${c}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push([i, t, r, c]);
    }));
    for (const list of groups.values()) list.forEach(([i, t, r, c], k) => {
      if (skip && skip[0] === i && skip[1] === t) return;
      const n = list.length, off = n > 1 ? 0.22 : 0, ang = (k / n) * Math.PI * 2;
      const pl = s.players[i];
      if (pl.tokens[t] >= FINISH) {               // tokens that made it home line up inside their triangle
        const done = pl.tokens.map((x, k) => (x >= FINISH ? k : -1)).filter(k => k >= 0), m = done.indexOf(t), o = (m - (done.length - 1) / 2) * 0.45;
        const [gr, gc] = GOAL[pl.color], across = pl.color === 'red' || pl.color === 'yellow';
        return this.put(this.el(i, t), across ? gr + o : gr, across ? gc : gc + o, 0.6);
      }
      this.put(this.el(i, t), r + Math.sin(ang) * off, c + Math.cos(ang) * off, n > 1 ? 0.78 : 1);
    });
  }
  el(i, t) { return this.tokensEl.querySelector(`[data-p="${i}"][data-t="${t}"]`); }
  put(el, r, c, scale = 1) {
    if (!el) return;
    el.style.left = `${(c / 15) * 100}%`;
    el.style.top = `${(r / 15) * 100}%`;
    el.style.setProperty('--sc', scale);
  }
  buildTokens() {
    const s = this.s;
    this.tokensEl.innerHTML = s.players.map((p, i) => p.out ? '' : p.tokens.map((_, t) =>
      `<button class="tk" data-p="${i}" data-t="${t}" style="--c:${HEX[p.color]};--cl:${LIGHT[p.color]}" aria-label="${NAME[p.color]} token ${t + 1}"></button>`).join('')).join('');
    this.layoutTokens();
  }

  async animateMove(e) {
    const p = this.s.players[e.seat], el = this.el(e.seat, e.token), { sound, fx } = this.kit;
    if (!el) return;
    el.classList.add('moving');
    if (e.from < 0) { const [r, c] = spot(p.color, 0, e.token); this.put(el, r, c); sound.play('pop'); await fx.sleep(260); }
    else {
      for (let q = e.from + 1; q <= e.to; q++) {
        const [r, c] = spot(p.color, q, e.token);
        this.put(el, r, c);
        sound.play('step');
        await fx.sleep(150);
      }
    }
    el.classList.remove('moving');
  }

  // ------------------------------------------------------------------ updates
  async update(snap, events) {
    const first = !this.s;
    const prevPlayers = this.s?.players.length;
    this.snap = snap; this.s = snap.state;
    if (first || prevPlayers !== this.s.players.length) { this.drawBoard(); this.buildTokens(); if (this.s.die) this.dice.set([this.s.die], true); }
    const { sound, fx } = this.kit, my = this.my;
    if (!first) for (const e of events) {
      if (e.type === 'roll') { this.renderPanel(); await this.dice.roll([e.die]); }
      else if (e.type === 'move') { await this.animateMove(e); }
      else if (e.type === 'capture') {
        const el = this.el(e.victim, e.token), p = this.s.players[e.victim];
        sound.play(e.victim === my ? 'bad' : 'pay'); fx.haptic(40);
        if (el) { el.classList.add('hit'); await fx.sleep(250); const [r, c] = spot(p.color, -1, e.token); this.put(el, r, c); await fx.sleep(350); el.classList.remove('hit'); }
      } else if (e.type === 'home') { sound.play('buy'); fx.floatAt(this.playersEl.children[e.seat], '🏠', 'plus'); }
      else if (e.type === 'retry') { if (e.seat === my) fx.toast(`No 6 yet — ${e.left === 1 ? 'one more try' : `${e.left} more tries`}`); await fx.sleep(300); }
      else if (e.type === 'nomove') { if (e.seat === my) fx.toast('No token can move with that roll'); await fx.sleep(350); }
      else if (e.type === 'again') { if (e.seat === my) { fx.toast('🎲 Roll again!', 'good'); sound.play('turn'); } }
      else if (e.type === 'forfeit') { fx.toast('Three 6s in a row — turn over', 'bad'); sound.play('bad'); }
      else if (e.type === 'turn') { if (e.seat === my) { this.renderPanel(); fx.banner('Your turn!'); sound.play('turn'); fx.haptic([30, 60, 30]); } }
      else if (e.type === 'win') { this.layoutTokens(); fx.confetti(); sound.play('win'); fx.banner(`${this.s.players[e.seat].name} wins!`); }
    }
    this.layoutTokens();
    this.renderPanel();
  }
  presence() { if (this.s) this.renderPlayers(); }
  menuItems() {
    const items = [{ label: '📖 How to play', run: () => this.helpSheet() }];
    const p = this.s?.players[this.my];
    if (p && !this.s.over && !p.out) items.push({ label: '🏳️ Leave this game', cls: 'danger', run: async () => {
      if (await this.kit.fx.confirmSheet('Leave the game?', 'Your tokens leave the board and the others carry on.', { yes: 'Leave', danger: true })) this.act({ type: 'resign' });
    } });
    return items;
  }
  destroy() {}

  renderPlayers() {
    const s = this.s, { esc } = this.kit;
    this.playersEl.innerHTML = s.players.map((p, i) => `<div class="ld-pl ${!s.over && s.turn === i ? 'active' : ''} ${p.out ? 'out' : ''}" style="--c:${HEX[p.color]};--cl:${LIGHT[p.color]}">
      <span class="av">${esc(p.avatar || '🙂')}</span><span class="nm">${esc(p.name)}${i === this.my ? ' <small>(you)</small>' : ''}</span>
      <span class="hm">${p.tokens.map(x => `<i class="${x >= FINISH ? 'in' : ''}"></i>`).join('')}</span></div>`).join('');
  }
  renderPanel() {
    const s = this.s, my = this.my, { esc } = this.kit;
    this.renderPlayers();
    const cur = s.players[s.turn];
    this.root.querySelector('.ld-dock').style.setProperty('--c', HEX[cur?.color || 'red']);
    // glowing tokens + where they'd land
    this.tokenEls().forEach(el => el.classList.remove('can'));
    this.cells.querySelectorAll('.dest').forEach(d => d.remove());
    let msg = '', act = '';
    if (s.over) {
      msg = `🏆 <b>${esc(s.players[s.over.winner].name)}</b> wins!`;
      act = my >= 0 ? '<button class="btn primary big" data-a="rematch">Play again</button>' : '';
    } else if (this.myTurn()) {
      if (s.phase === 'roll') { msg = s.die === 6 ? 'A 6 — roll again!' : s.tries ? `Try ${s.tries + 1} of 3 to roll a 6.` : 'Your turn.'; act = '<button class="btn primary big" data-a="roll">🎲 Roll</button>'; }
      else {
        msg = 'Tap a glowing token to move it.';
        for (const t of s.movable) {
          this.el(my, t)?.classList.add('can');
          const to = target(s, my, t, s.die), [r, c] = spot(s.players[my].color, to, t);
          const d = document.createElement('div');
          d.className = 'dest'; d.dataset.t = t;
          d.style.cssText = `left:${(c / 15) * 100}%;top:${(r / 15) * 100}%;--c:${HEX[s.players[my].color]}`;
          this.cells.append(d);
        }
      }
    } else msg = `<b>${esc(cur.name)}</b> ${s.phase === 'move' ? `rolled a ${s.die}…` : 'is rolling…'}`;
    this.msg.innerHTML = msg;
    this.actEl.innerHTML = act;
  }

  // ------------------------------------------------------------------ input
  onToken(e) {
    const el = e.target.closest('.tk');
    if (!el || !this.myTurn() || this.s.phase !== 'move' || this.busy) return;
    const i = Number(el.dataset.p), t = Number(el.dataset.t);
    if (i !== this.my) return;
    if (!this.s.movable.includes(t)) { this.kit.fx.toast('That token can’t move with this roll'); return; }
    this.kit.sound.play('tap');
    this.act({ type: 'move', token: t });
  }
  onBoardTap(e) {
    // tapping a landing spot also moves that token
    const d = e.target.closest('.dest');
    if (d && this.myTurn() && this.s.phase === 'move') { this.kit.sound.play('tap'); this.act({ type: 'move', token: Number(d.dataset.t) }); }
  }
  onAct(b) {
    const a = b.dataset.a;
    this.kit.sound.play('tap');
    if (a === 'roll') { this.dice.wiggle(); return this.act({ type: 'roll' }, b).then(() => this.dice.wiggle(false)); }
    if (a === 'rematch') return this.ctx.raw({ t: 'rematch' });
  }
  helpSheet() {
    const st = this.s.settings;
    this.kit.sheet(`<h2>How to play</h2><div class="help">
      <p><b>Goal:</b> get all your tokens around the board, up your coloured column and into the middle.</p>
      <p><b>Leaving the base:</b> you need ${st.enter === 'fivesix' ? 'a 5 or a 6' : 'a 6'} to bring a token onto your start square. While tokens wait in the base, that roll has to bring one out. With no tokens on the board you get three tries.</p>
      <p><b>Moving:</b> roll, then tap the token to move. If only one move is possible it happens by itself. A 6 rolls again${st.threeSixes ? ', but three 6s in a row end your turn' : ''}.</p>
      <p><b>Capturing:</b> land on another player’s token to send it back to their base${st.safe ? ' (not on ★ or start squares)' : ''}.${st.bonus ? ' Capturing or getting a token home gives an extra roll.' : ''}</p>
      <p><b>Home lane:</b> in your coloured lane you can’t jump over or land on your own tokens.${st.exact ? ' You need the exact number to reach the middle.' : ''}</p></div>`);
  }
}
