// Chess UI: tap a piece, tap where it goes. Your side is always at the bottom.
import * as E from './engine.js';
import { colorOf, seatOf } from './rules.js';

if (!document.querySelector('link[href$="chess/ui.css"]')) {
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = new URL('./ui.css', import.meta.url).href;
  document.head.append(l);
}

const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const NAME = { p: 'Pawn', n: 'Knight', b: 'Bishop', r: 'Rook', q: 'Queen', k: 'King' };

// hand-drawn pieces, 45×45
const SHAPES = {
  p: '<circle cx="22.5" cy="12.5" r="5.6"/><path d="M16.5 32.5C16.5 26 19 22 22.5 20 26 22 28.5 26 28.5 32.5Z"/><rect x="17" y="17.5" width="11" height="3.6" rx="1.8"/><rect x="11.5" y="32" width="22" height="6.5" rx="3.2"/>',
  r: '<path d="M14.5 32.5 16 17h13l1.5 15.5Z"/><path d="M12.5 17V9h4v3h3.8V9h4.4v3h3.8V9h4v8Z"/><rect x="11" y="32.5" width="23" height="6.5" rx="3.2"/><path class="d" d="M16.5 23.5h12"/>',
  b: '<path d="M15.5 33c.5-4 2.5-5.5 7-5.5s6.5 1.5 7 5.5Z"/><path d="M22.5 8.5c-5.5 4.5-7.5 9.5-6 14.5 1 3.5 11 3.5 12 0 1.5-5-.5-10-6-14.5Z"/><rect x="16" y="24.5" width="13" height="4" rx="2"/><circle cx="22.5" cy="6.5" r="2.6"/><path class="d" d="M20 14.5l5.5 5.5"/><rect x="11" y="33" width="23" height="6" rx="3"/>',
  n: '<path d="M14.5 33c0-5.5 3-8.5 5.5-11-3 1-5.5 2.5-7.5 1.5s-2-3.5-.5-5.5c2-3 4.5-6.5 7-8.5L18.5 6l3 2.5c6 0 10.5 4.5 10.5 12.5 0 5-1 8.5-1 12Z"/><path class="d" d="M23.5 10c3.5 2 6 6.5 6 12"/><circle class="e" cx="18.3" cy="14" r="1.4"/><circle class="e" cx="13.4" cy="20.3" r=".9"/><rect x="11" y="33" width="23" height="6" rx="3"/>',
  q: '<path d="M12 33 9.5 15l4.5 9 2-13 3.5 11 3-13.5 3 13.5 3.5-11 2 13 4.5-9L33 33Z"/><circle cx="9.5" cy="14" r="2.5"/><circle cx="16" cy="10.5" r="2.5"/><circle cx="22.5" cy="8" r="2.5"/><circle cx="29" cy="10.5" r="2.5"/><circle cx="35.5" cy="14" r="2.5"/><path class="d" d="M12.5 29h20"/><rect x="10" y="33" width="25" height="6" rx="3"/>',
  k: '<path d="M21 4.5h3V8h3.5v3H24v5.5h-3V11h-3.5V8H21Z"/><path d="M12.5 33c-4.5-7-2.5-15.5 4-15 3 .3 5 2.5 6 5 1-2.5 3-4.7 6-5 6.5-.5 8.5 8 4 15Z"/><path class="d" d="M13 29h19"/><rect x="10" y="33" width="25" height="6" rx="3"/>',
};
export const pieceSVG = c => `<svg viewBox="0 0 45 45" class="${c === c.toUpperCase() ? 'w' : 'b'}" aria-hidden="true">${SHAPES[c.toLowerCase()]}</svg>`;

export function mount(root, ctx) { return new ChessUI(root, ctx); }

class ChessUI {
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx; this.kit = ctx.kit;
    this.s = null; this.snap = null; this.sel = null; this.busy = false;
    root.innerHTML = `
      <div class="ch">
        <div class="ch-bar" data-bar="top"></div>
        <div class="ch-board-wrap"><div class="ch-board">
          <div class="ch-squares"></div><div class="ch-pieces"></div>
        </div></div>
        <div class="ch-bar" data-bar="bottom"></div>
        <div class="ch-dock" aria-live="polite"></div>
      </div>`;
    this.squaresEl = root.querySelector('.ch-squares');
    this.piecesEl = root.querySelector('.ch-pieces');
    this.boardEl = root.querySelector('.ch-board');
    this.topBar = root.querySelector('[data-bar="top"]');
    this.botBar = root.querySelector('[data-bar="bottom"]');
    this.dock = root.querySelector('.ch-dock');
    this.squaresEl.innerHTML = Array.from({ length: 64 }, (_, k) => `<div class="sq" data-k="${k}"></div>`).join('');
    this.boardEl.addEventListener('click', e => this.onTap(e));
    this.dock.onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) this.onDock(b); };
  }

  // ------------------------------------------------------------------ helpers
  get my() { return this.s ? this.s.players.findIndex(p => same(p.name, this.ctx.me.name)) : -1; }
  get myColor() { return this.my >= 0 ? colorOf(this.s, this.my) : null; }
  get flip() { return this.myColor === 'b'; }
  myTurn() { return this.s && !this.s.over && this.my >= 0 && this.s.turn === this.myColor; }
  rc(i) { const r = i >> 3, c = i & 7; return this.flip ? [7 - r, 7 - c] : [r, c]; }
  sqAt(r, c) { return this.flip ? (7 - r) * 8 + (7 - c) : r * 8 + c; }
  barFor(seat) { return seat === (this.my >= 0 ? this.my : seatOf(this.s, 'w')) ? this.botBar : this.topBar; }
  anchorFor(name) { const i = this.s?.players.findIndex(p => same(p.name, name)); return i >= 0 ? this.barFor(i) : null; }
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
  legal() {
    if (this.legalFor === this.s) return this.legalCache;
    const pos = E.fromState(this.s);
    this.legalCache = E.legalMoves(pos).map(m => ({ from: E.to64(E.mFrom(m)), to: E.to64(E.mTo(m)), promo: E.mPromo(m), cap: !!(E.mFlags(m) & 1) }));
    this.legalFor = this.s;
    return this.legalCache;
  }

  // ------------------------------------------------------------------ updates
  async update(snap, events) {
    const first = !this.s;
    this.snap = snap; this.s = snap.state;
    if (first) this.flipped = this.flip;
    if (!this.myTurn()) this.sel = null;
    const { sound, fx } = this.kit, my = this.my;
    for (const e of events) {
      if (e.type === 'move') {
        await this.animateMove(e);
        sound.play(e.castle ? 'whoosh' : e.captured ? 'build' : 'land');
        if (e.check) { sound.play('jail'); }
        if (e.seat !== my && my >= 0 && !this.s.over) fx.haptic(25);
      } else if (e.type === 'drawOffer' && e.seat !== my) { sound.play('turn'); fx.haptic([30, 60, 30]); }
      else if (e.type === 'drawDeclined' && e.seat !== my && this.s.players[my]) fx.toast(`${this.s.players[e.seat].name} wants to play on`);
      else if (e.type === 'over') {
        this.render();
        const o = this.s.over;
        if (o.draw) { fx.banner('Draw!'); sound.play('gavel'); }
        else if (o.winner === my) { fx.banner(o.reason === 'mate' ? 'Checkmate! You win!' : 'You win!'); fx.confetti(); sound.play('win'); }
        else { fx.banner(o.reason === 'mate' ? 'Checkmate!' : `${this.s.players[o.winner].name} wins!`, { color: my >= 0 ? '#FF5A4E' : undefined }); sound.play(my >= 0 ? 'bad' : 'win'); }
      }
    }
    this.render();
  }
  presence() { if (this.s) this.renderBars(); }
  menuItems() {
    const items = [{ label: '📜 Moves', run: () => this.movesSheet() }, { label: '📖 How to play', run: () => this.helpSheet() }];
    if (this.my >= 0 && !this.s?.over) items.push({ label: '🏳️ Resign', cls: 'danger', run: async () => {
      if (await this.kit.fx.confirmSheet('Resign this game?', 'Your opponent wins.', { yes: 'Resign', danger: true })) this.act({ type: 'resign' });
    } });
    return items;
  }
  destroy() {}

  async animateMove(e) {
    const el = this.piecesEl.querySelector(`[data-sq="${e.from}"]`);
    if (!el) return;
    const victim = this.piecesEl.querySelector(`[data-sq="${e.ep ? (e.from & ~7) | (e.to & 7) : e.to}"]`);
    if (victim && victim !== el) victim.classList.add('gone');
    this.place(el, e.to);
    if (e.castle) {
      const row = e.from & ~7, rf = row + (e.castle === 'K' ? 7 : 0), rt = row + (e.castle === 'K' ? 5 : 3);
      const rook = this.piecesEl.querySelector(`[data-sq="${rf}"]`);
      if (rook) this.place(rook, rt);
    }
    await this.kit.fx.sleep(260);
  }
  place(el, i) {
    const [r, c] = this.rc(i);
    el.dataset.sq = i;
    el.style.transform = `translate(${c * 100}%, ${r * 100}%)`;
  }

  // ------------------------------------------------------------------ rendering
  render() {
    if (!this.s) return;
    this.renderSquares(); this.renderPieces(); this.renderBars(); this.renderDock();
  }
  renderSquares() {
    const s = this.s, legal = this.sel !== null ? this.legal().filter(m => m.from === this.sel) : [];
    const hints = s.settings.hints !== false;
    const kingSq = s.check ? s.board.indexOf(s.turn === 'w' ? 'K' : 'k') : -1;
    [...this.squaresEl.children].forEach((d, k) => {
      const r = k >> 3, c = k & 7, i = this.sqAt(r, c);
      const t = legal.find(m => m.to === i);
      d.className = `sq ${(r + c) % 2 ? 'dk' : 'lt'}${s.last && (s.last.from === i || s.last.to === i) ? ' last' : ''}${this.sel === i ? ' sel' : ''}${t && hints ? (t.cap || s.board[i] ? ' tgt cap' : ' tgt') : ''}${i === kingSq ? ' chk' : ''}`;
      d.dataset.sq = i;
      const file = c === 0 ? `<i class="rk">${8 - (i >> 3)}</i>` : '';
      const rank = r === 7 ? `<i class="fl">${'abcdefgh'[i & 7]}</i>` : '';
      d.innerHTML = file + rank;
    });
  }
  renderPieces() {
    const s = this.s;
    let h = '';
    s.board.forEach((c, i) => {
      if (!c) return;
      const [r, col] = this.rc(i);
      h += `<div class="cp" data-sq="${i}" style="transform:translate(${col * 100}%, ${r * 100}%)">${pieceSVG(c)}</div>`;
    });
    this.piecesEl.innerHTML = h;
  }
  renderBars() {
    const s = this.s, { esc } = this.kit;
    const online = new Set((this.snap?.room?.online || []).map(n => String(n).toLowerCase()));
    const bots = new Set((this.snap?.room?.players || []).filter(p => p.bot).map(p => String(p.name).toLowerCase()));
    const mat = c => s.captured[c].reduce((t, p) => t + VAL[p], 0);
    for (const seat of [0, 1]) {
      const p = s.players[seat], color = colorOf(s, seat), bar = this.barFor(seat);
      const caps = [...s.captured[color]].sort((a, b) => VAL[b] - VAL[a]);
      const diff = mat(color) - mat(color === 'w' ? 'b' : 'w');
      const toMove = !s.over && s.turn === color;
      const away = !online.has(p.name.toLowerCase()) && !bots.has(p.name.toLowerCase());
      bar.className = `ch-bar${toMove ? ' active' : ''}${away ? ' away' : ''}`;
      bar.innerHTML = `<span class="ch-av ${color}">${esc(p.avatar || '🙂')}</span>
        <span class="ch-who"><b>${esc(p.name)}${seat === this.my ? ' <small>(you)</small>' : ''}</b>
          <span class="ch-caps">${caps.map(c => pieceSVG(color === 'w' ? c : c.toUpperCase())).join('')}${diff > 0 ? `<em>+${diff}</em>` : ''}</span></span>
        ${toMove ? `<span class="ch-turn">${seat === this.my ? 'Your move' : bots.has(p.name.toLowerCase()) ? 'Thinking…' : 'To move'}</span>` : ''}`;
    }
  }
  renderDock() {
    const s = this.s, my = this.my, { esc } = this.kit;
    let h = '';
    if (s.over) {
      const o = s.over;
      const why = { mate: 'by checkmate', resign: 'by resignation', stalemate: 'stalemate', fifty: '50-move rule', repetition: 'threefold repetition', material: 'not enough pieces to mate', agreed: 'agreed' }[o.reason];
      h = `<div class="ch-msg"><b>${o.draw ? '🤝 Draw' : `🏆 ${esc(s.players[o.winner].name)} wins`}</b><small>${why}</small></div>
        <div class="row">${my >= 0 ? '<button class="btn primary big" data-a="rematch">Play again</button>' : ''}<button class="btn big" data-a="moves">📜 Moves</button></div>`;
    } else if (my >= 0 && s.drawOffer !== null && s.drawOffer !== my) {
      h = `<div class="ch-msg"><b>🤝 ${esc(s.players[s.drawOffer].name)} offers a draw</b></div>
        <div class="row"><button class="btn go big" data-a="acceptDraw">Accept draw</button><button class="btn big" data-a="declineDraw">Keep playing</button></div>`;
    } else if (my >= 0) {
      const msg = this.myTurn() ? (s.check ? '⚠️ <b>Check!</b> Protect your king.' : this.sel !== null ? 'Tap where the piece should go.' : 'Your move: tap a piece.')
        : `${esc(s.players[seatOf(s, s.turn)].name)} is thinking…`;
      h = `<div class="ch-msg"><span>${msg}</span></div>
        <div class="row"><button class="btn" data-a="offerDraw" ${s.drawOffer === my ? 'disabled' : ''}>${s.drawOffer === my ? '🤝 Draw offered' : '🤝 Offer draw'}</button><button class="btn" data-a="moves">📜 Moves</button></div>`;
    } else {
      h = `<div class="ch-msg"><span>You’re watching. ${esc(s.players[seatOf(s, s.turn)].name)} to move.</span></div>`;
    }
    this.dock.innerHTML = h;
  }

  // ------------------------------------------------------------------ input
  async onTap(e) {
    const sqEl = e.target.closest('.sq') || this.squareFromPoint(e);
    if (!sqEl || !this.myTurn() || this.busy) return;
    const i = Number(sqEl.dataset.sq), s = this.s, mine = this.myColor;
    const piece = s.board[i];
    const isMine = piece && (piece === piece.toUpperCase() ? 'w' : 'b') === mine;
    const { sound } = this.kit;
    if (this.sel !== null) {
      const opts = this.legal().filter(m => m.from === this.sel && m.to === i);
      if (opts.length) {
        let promo;
        if (opts.some(m => m.promo)) { promo = await this.askPromo(); if (!promo) return; }
        const from = this.sel;
        this.sel = null;
        this.renderSquares();
        await this.act({ type: 'move', from, to: i, promo });
        return;
      }
    }
    if (isMine && this.sel !== i) {
      this.sel = i; sound.play('tap');
      if (!this.legal().some(m => m.from === i)) this.kit.fx.toast(s.check ? 'You’re in check — that piece can’t help' : 'That piece can’t move right now');
    } else this.sel = null;
    this.renderSquares(); this.renderDock();
  }
  squareFromPoint(e) {
    const r = this.boardEl.getBoundingClientRect();
    const c = Math.floor((e.clientX - r.left) / r.width * 8), row = Math.floor((e.clientY - r.top) / r.height * 8);
    if (c < 0 || c > 7 || row < 0 || row > 7) return null;
    return this.squaresEl.children[row * 8 + c];
  }
  askPromo() {
    const col = this.myColor;
    return new Promise(resolve => {
      let done = false;
      const sh = this.kit.sheet(`<h2>Promote your pawn</h2><div class="promo">${['q', 'r', 'b', 'n'].map(p => `<button data-p="${p}" aria-label="${NAME[p]}">${pieceSVG(col === 'w' ? p.toUpperCase() : p)}<small>${NAME[p]}</small></button>`).join('')}</div>`,
        { onClose: () => { if (!done) resolve(null); } });
      sh.body.querySelector('.promo').onclick = ev => {
        const b = ev.target.closest('[data-p]'); if (!b) return;
        done = true; sh.close(); resolve(b.dataset.p);
      };
    });
  }
  onDock(b) {
    const a = b.dataset.a;
    this.kit.sound.play('tap');
    if (a === 'moves') return this.movesSheet();
    if (a === 'rematch') return this.ctx.raw({ t: 'rematch' });
    return this.act({ type: a }, b);
  }

  // ------------------------------------------------------------------ sheets
  movesSheet() {
    const m = this.s.moves, rows = [];
    for (let k = 0; k < m.length; k += 2) rows.push(`<tr><td>${k / 2 + 1}.</td><td>${m[k]}</td><td>${m[k + 1] || ''}</td></tr>`);
    this.kit.sheet(`<h2>Moves</h2>${rows.length ? `<table class="ch-moves">${rows.join('')}</table>` : '<p class="muted">No moves yet.</p>'}`);
  }
  helpSheet() {
    this.kit.sheet(`<h2>How to play</h2><div class="help">
      <p><b>Goal:</b> checkmate — attack the other king so it can’t escape.</p>
      <p><b>Moving:</b> tap one of your pieces, then tap a highlighted square. White moves first.</p>
      <p><b>Special moves:</b> castling (move the king two squares towards a rook that hasn’t moved), en passant (a pawn can take a pawn that just jumped two squares past it) and promotion (a pawn reaching the far side becomes a queen, rook, bishop or knight).</p>
      <p><b>Draws:</b> stalemate (no legal move but not in check), the same position three times, 50 moves without a capture or pawn move, too few pieces to mate, or a draw you both agree on.</p></div>`);
  }
}
