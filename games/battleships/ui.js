// Battleships UI. Placing: ships start shuffled; tap a ship to pick it, tap a square to move it there,
// tap it again to turn it. Battle: tap a square in their waters to fire. Your own fleet is below.
import { validFleet, shipCells, MISS, HIT, WATER } from './rules.js';

if (!document.querySelector('link[href$="battleships/ui.css"]')) {
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = new URL('./ui.css', import.meta.url).href;
  document.head.append(l);
}
const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
const LETTERS = 'ABCDEFGHIJ';

export function mount(root, ctx) { return new ShipsUI(root, ctx); }

class ShipsUI {
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx; this.kit = ctx.kit;
    this.s = null; this.busy = false; this.draft = null; this.sel = null;
    root.innerHTML = '<div class="bs"></div>';
    this.el = root.querySelector('.bs');
    this.el.addEventListener('click', e => this.onClick(e));
  }
  get my() { return this.s ? this.s.players.findIndex(p => same(p.name, this.ctx.me.name)) : -1; }
  get foe() { return this.my >= 0 ? 1 - this.my : 1; }
  anchorFor(name) { const i = this.s?.players.findIndex(p => same(p.name, name)); return i >= 0 ? this.el.querySelector(`[data-who="${i}"]`) : null; }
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

  async update(snap, events) {
    this.s = snap.state;
    const { sound, fx } = this.kit, my = this.my;
    const me = this.s.players[my];
    if (this.s.phase !== 'place' || !me || me.ready) { this.draft = null; this.sel = null; }
    else if (!this.draft) this.draft = me.ships.map(x => [...x.cells]);
    for (const e of events) {
      if (e.type === 'shot') {
        this.render();
        const mine = e.seat === my;
        const grid = this.el.querySelector(mine || my < 0 ? '[data-grid="foe"]' : '[data-grid="me"]');
        const cell = grid?.querySelector(`[data-i="${e.cell}"]`);
        sound.play('whoosh');
        cell?.classList.add('incoming');
        await fx.sleep(380);
        cell?.classList.remove('incoming');
        if (e.result === 'miss') { sound.play('pop'); cell?.classList.add('splash'); }
        else { sound.play('build'); fx.haptic(e.seat === my ? 30 : [40, 40, 80]); cell?.classList.add('boom'); fx.shake?.(grid); }
        if (e.result === 'sunk') {
          await fx.sleep(250);
          fx.banner(mine ? `Sunk their ${e.name.toLowerCase()}!` : `Your ${e.name.toLowerCase()} sank!`, { color: mine ? undefined : '#FF5A4E' });
          sound.play(mine ? 'gavel' : 'bad');
        }
        await fx.sleep(e.result === 'miss' ? 250 : 450);
      } else if (e.type === 'battle') {
        this.render(); fx.banner('Battle stations!'); sound.play('turn');
      } else if (e.type === 'turn' && e.seat === my && this.s.phase === 'fire') {
        sound.play('turn'); fx.haptic(25);
      } else if (e.type === 'win') {
        this.render();
        if (e.seat === my) { fx.confetti(); sound.play('win'); fx.banner('Fleet destroyed — you win!'); }
        else { sound.play('bad'); fx.banner(`${this.s.players[e.seat].name} wins!`, { color: my >= 0 ? '#FF5A4E' : undefined }); }
      }
    }
    this.render();
  }
  presence() {}
  menuItems() {
    const items = [{ label: '📖 How to play', run: () => this.helpSheet() }];
    if (this.my >= 0 && !this.s?.over) items.push({ label: '🏳️ Give up', cls: 'danger', run: async () => {
      if (await this.kit.fx.confirmSheet('Give up?', 'Your opponent wins.', { yes: 'Give up', danger: true })) this.act({ type: 'resign' });
    } });
    return items;
  }
  destroy() {}

  // ------------------------------------------------------------------ drawing
  grid(kind, { ships = [], shots = null, small = false, target = false, hits = null } = {}) {
    const s = this.s, n = s.size;
    let cells = '';
    for (let i = 0; i < n * n; i++) {
      const v = shots ? shots[i] : 0;
      const mark = v === HIT ? '<b class="mk hit"></b>' : v === MISS ? '<b class="mk miss"></b>' : v === WATER ? '<b class="mk water"></b>' : '';
      const last = s.last && s.last.cell === i && ((kind === 'foe' && s.last.seat === this.my) || (kind === 'me' && s.last.seat !== this.my));
      cells += `<button class="sq ${target && !v ? 'aim' : ''} ${last ? 'last' : ''}" data-i="${i}" aria-label="${LETTERS[i % n]}${Math.floor(i / n) + 1}" ${target && !v ? '' : 'tabindex="-1"'}>${mark}</button>`;
    }
    const shipEls = ships.map((sh, k) => {
      const c = [...sh.cells].sort((a, b) => a - b), r0 = Math.floor(c[0] / n), c0 = c[0] % n, vertical = c.length > 1 && c[1] - c[0] === n;
      const w = vertical ? 1 : c.length, h = vertical ? c.length : 1;
      const dead = sh.sunk || (hits && sh.cells.every(x => hits[x] === HIT));
      return `<div class="ship ${vertical ? 'v' : 'h'} ${dead ? 'sunk' : ''} ${this.sel === k && kind === 'place' ? 'sel' : ''}" data-ship="${k}"
        style="left:${(c0 / n) * 100}%;top:${(r0 / n) * 100}%;width:${(w / n) * 100}%;height:${(h / n) * 100}%"><i></i></div>`;
    }).join('');
    const labels = small ? '' : `<div class="bs-cols">${[...LETTERS.slice(0, n)].map(l => `<span>${l}</span>`).join('')}</div><div class="bs-rows">${Array.from({ length: n }, (_, k) => `<span>${k + 1}</span>`).join('')}</div>`;
    return `<div class="bs-gridwrap ${small ? 'small' : ''}">${labels}<div class="bs-grid ${kind}" data-grid="${kind}" style="--n:${n}">${cells}<div class="ships">${shipEls}</div></div></div>`;
  }
  fleetList(seat) {
    const s = this.s, p = s.players[seat];
    return `<div class="bs-fleet">${s.fleet.map((f, k) => `<span class="${p.ships[k]?.sunk ? 'gone' : ''}" title="${f.name}">${'▮'.repeat(f.len)}</span>`).join('')}</div>`;
  }
  render() {
    const s = this.s, my = this.my, { esc } = this.kit;
    if (!s) return;
    const me = s.players[my], foe = s.players[this.foe];
    let h = '';
    if (s.phase === 'place' && me && !me.ready) {
      this.draft ||= me.ships.map(x => [...x.cells]);
      const err = validFleet(s.size, s.fleet.map(f => [f.name, f.len]), this.draft.map(c => ({ cells: c })), s.settings.touch);
      h = `<div class="bs-head"><b>Hide your fleet</b><small>Tap a ship, then tap where it should go. Tap it again to turn it.</small></div>
        ${this.grid('place', { ships: this.draft.map(c => ({ cells: c })) })}
        <div class="bs-tools"><button class="btn" data-a="shuffle">🔀 Shuffle</button><button class="btn" data-a="rotate" ${this.sel === null ? 'disabled' : ''}>⟳ Turn</button></div>
        <button class="btn primary big block" data-a="ready" ${err ? 'disabled' : ''}>⚓ Ready</button>
        ${err ? `<p class="bs-err">${esc(err)}</p>` : ''}`;
    } else if (s.phase === 'place') {
      const waiting = s.players.filter(p => !p.ready).map(p => esc(p.name)).join(' and ');
      h = `<div class="bs-head"><b>⚓ Fleet hidden</b><small>Waiting for ${waiting} to hide their ships…</small></div>
        ${me ? this.grid('me', { ships: me.ships }) : ''}`;
    } else {
      const myTurn = s.phase === 'fire' && s.turn === my;
      const status = s.over ? `🏆 <b>${esc(s.players[s.over.winner].name)}</b> wins!`
        : myTurn ? '🎯 <b>Your shot</b> — tap a square in their waters.' : `<b>${esc(s.players[s.turn].name)}</b> is aiming…`;
      const foeShips = foe.ships.filter(x => x.cells);
      h = `<div class="bs-status ${myTurn ? 'go' : ''}">${status}</div>
        <div class="bs-label" data-who="${this.foe}"><span>${esc(foe.avatar || '🙂')} ${esc(foe.name)}’s waters</span>${this.fleetList(this.foe)}</div>
        ${this.grid('foe', { ships: foeShips, shots: me ? me.shots : s.players[this.foe === 1 ? 0 : 1].shots, target: myTurn })}
        ${me ? `<div class="bs-label" data-who="${my}"><span>${esc(me.avatar || '🙂')} Your fleet</span>${this.fleetList(my)}</div>
        ${this.grid('me', { ships: me.ships, shots: foe.shots, small: true, hits: foe.shots })}` : ''}
        ${s.over && my >= 0 ? '<button class="btn primary big block" data-a="rematch" style="margin-top:10px">Play again</button>' : ''}`;
    }
    this.el.innerHTML = h;
  }

  // ------------------------------------------------------------------ input
  onClick(e) {
    const b = e.target.closest('[data-a]');
    if (b && !b.disabled) return this.onAction(b.dataset.a, b);
    const s = this.s;
    if (!s) return;
    if (s.phase === 'place' && this.draft) return this.onPlace(e);
    const sq = e.target.closest('[data-grid="foe"] .sq');
    if (sq && s.phase === 'fire' && s.turn === this.my && !this.busy) {
      const i = Number(sq.dataset.i);
      if (s.players[this.my].shots[i]) { this.kit.fx.toast('You already fired there'); return; }
      this.kit.sound.play('tap');
      this.act({ type: 'fire', cell: i });
    }
  }
  onPlace(e) {
    const { sound, fx } = this.kit, n = this.s.size;
    const sq = e.target.closest('[data-grid="place"] .sq');
    if (!sq) return;
    const k = this.draft.findIndex(c => c.includes(Number(sq.dataset.i)));
    if (k >= 0) {
      if (this.sel === k) return this.rotate();
      this.sel = k; sound.play('tap'); return this.render();
    }
    if (sq && this.sel !== null) {
      const cells = this.draft[this.sel], vertical = cells.length > 1 && cells[1] - cells[0] === n;
      const moved = shipCells(n, Number(sq.dataset.i), cells.length, vertical);
      if (!moved) { fx.toast('It doesn’t fit there'); sound.play('bad'); return; }
      if (!this.fits(this.sel, moved)) { fx.toast(this.s.settings.touch ? 'Ships can’t overlap' : 'Ships need a free square between them'); sound.play('bad'); return; }
      this.draft[this.sel] = moved; sound.play('pop'); return this.render();
    }
    fx.toast('Tap a ship first');
  }
  fits(k, cells) {
    const draft = this.draft.map((c, j) => (j === k ? cells : c));
    return !validFleet(this.s.size, this.s.fleet.map(f => [f.name, f.len]), draft.map(c => ({ cells: c })), this.s.settings.touch);
  }
  rotate() {
    const n = this.s.size, k = this.sel, cells = [...this.draft[k]].sort((a, b) => a - b);
    const vertical = cells.length > 1 && cells[1] - cells[0] === n;
    const turned = shipCells(n, cells[0], cells.length, !vertical);
    if (!turned || !this.fits(k, turned)) { this.kit.fx.toast('No room to turn it here'); this.kit.sound.play('bad'); return; }
    this.draft[k] = turned; this.kit.sound.play('whoosh'); this.render();
  }
  async onAction(a, btn) {
    const { sound } = this.kit;
    sound.play('tap');
    if (a === 'rotate' && this.sel !== null) return this.rotate();
    if (a === 'shuffle') {
      this.sel = null;
      if (await this.act({ type: 'shuffle' }, btn)) this.draft = null;
      return;
    }
    if (a === 'ready') return this.act({ type: 'ready', ships: this.draft.map(c => ({ cells: c })) }, btn);
    if (a === 'rematch') return this.ctx.raw({ t: 'rematch' });
  }
  helpSheet() {
    const st = this.s.settings;
    this.kit.sheet(`<h2>How to play</h2><div class="help">
      <p><b>Hide your fleet:</b> ships start in random spots. Tap one to pick it, tap a square to move it there, tap it again to turn it. 🔀 Shuffle mixes them up. Then press Ready.${st.touch ? '' : ' Ships need a free square around them.'}</p>
      <p><b>Battle:</b> take turns tapping a square in the other player’s waters. ⚪ is a miss, 🔥 a hit.${st.streak ? ' After a hit you shoot again.' : ''}</p>
      <p><b>Sinking:</b> hit every square of a ship to sink it${st.touch ? '' : ' — the squares around it are then marked as empty water'}. Sink the whole fleet to win.</p></div>`);
  }
}
