// Base screen for card games: opponents along the top, a felt table in the middle, your hand at the
// bottom, an action dock, and Scores/Log tabs. A card game extends CardTable and fills in:
//   renderCenter(s), renderDock(s), oppBadge(p, i, s), handCards(s), playEvent(ev, s) (async),
//   scoresHTML(s), helpHTML()
// Everything else (seats, selection, animation queue, presence, emote anchors, resign) is shared.
import { card, flyCard } from './cards.js';

const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();

if (!document.querySelector('link[href$="core/cards.css"]')) {
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = new URL('./cards.css', import.meta.url).href;
  document.head.append(l);
}

export class CardTable {
  constructor(root, ctx, { name, tabs = ['Scores', 'Log'], multiSelect = false } = {}) {
    this.root = root; this.ctx = ctx; this.kit = ctx.kit;
    this.s = null; this.snap = null; this.sel = []; this.multi = multiSelect; this.busy = false;
    this.tab = tabs[0].toLowerCase();
    this.gameName = name;
    root.innerHTML = `
      <div class="ct">
        <div class="ct-opps"></div>
        <div class="ct-felt"><div class="ct-center"></div><div class="ct-status" aria-live="polite"></div></div>
        <div class="ct-me"><div class="ct-mebar"></div><div class="ct-hand" role="group" aria-label="Your cards"></div></div>
        <div class="ct-dock"></div>
        <div class="tabs ct-tabs" role="tablist">${tabs.map(t => `<button role="tab" data-tab="${t.toLowerCase()}">${t}</button>`).join('')}</div>
        <div class="ct-panel"></div>
      </div>`;
    this.oppsEl = root.querySelector('.ct-opps');
    this.center = root.querySelector('.ct-center');
    this.statusEl = root.querySelector('.ct-status');
    this.mebar = root.querySelector('.ct-mebar');
    this.handEl = root.querySelector('.ct-hand');
    this.dock = root.querySelector('.ct-dock');
    this.panel = root.querySelector('.ct-panel');
    root.querySelector('.ct-tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { this.tab = b.dataset.tab; this.kit.sound.play('tap'); this.renderPanel(); } };
    this.handEl.onclick = e => { const c = e.target.closest('.pc[data-c]'); if (c && !this.busy) this.toggleSelect(c.dataset.c); };
    this.dock.onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) this.onDock(b, e); };
    this.center.onclick = e => this.onCenter(e);
  }

  // ------------------------------------------------------------------ helpers for games
  get me() { return this.ctx.me; }
  get my() { return this.s ? this.s.players.findIndex(p => same(p.name, this.me.name)) : -1; }
  get myHand() { const p = this.s?.players[this.my]; return p?.hand || []; }
  name(i) { return this.kit.esc(this.s.players[i]?.name || ''); }
  oppEl(i) { return i === this.my ? this.handEl : this.oppsEl.querySelector(`[data-seat="${i}"]`); }
  anchorFor(name) { const i = this.s?.players.findIndex(p => same(p.name, name)); return i === this.my ? this.mebar : i >= 0 ? this.oppEl(i) : null; }
  card(c, o) { return card(c, o); }
  fly(from, to, c, o) { return flyCard(from, to, card(c), o); }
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
  toggleSelect(c) {
    const i = this.sel.indexOf(c);
    if (i >= 0) this.sel.splice(i, 1);
    else if (this.multi) this.sel.push(c);
    else this.sel = [c];
    this.kit.sound.play('tap');
    this.renderHand(); this.renderDock(this.s); this.renderCenter(this.s);
  }
  seatsInOrder() {
    const n = this.s.players.length, my = this.my;
    const start = my >= 0 ? my + 1 : 0;
    return Array.from({ length: n }, (_, k) => (start + k) % n).filter(i => i !== my);
  }

  // ------------------------------------------------------------------ server updates
  async update(snap, events) {
    const first = !this.s;
    this.snap = snap;
    this.prev = this.s;
    this.s = snap.state;
    const hand = this.myHand;
    this.sel = this.sel.filter(c => hand.includes(c));
    if (first || !events.length) return this.render();
    for (const ev of events) {
      try { await this.playEvent(ev, this.s); } catch (e) { console.error(e); }
    }
    this.render();
  }
  presence(online) { if (this.snap) { this.snap.room.online = online; this.renderOpps(); } }
  menuItems() {
    const items = [{ label: '📖 How to play', run: () => this.kit.sheet(`<h2>How to play</h2><div class="help">${this.helpHTML()}</div>`) }];
    const p = this.s?.players[this.my];
    if (p && !this.s.over && !p.out) items.push({ label: '🏳️ Leave this game', cls: 'danger', run: async () => {
      if (await this.kit.fx.confirmSheet('Leave the game?', 'You’re out for good and the others carry on.', { yes: 'Leave', danger: true })) this.act({ type: 'resign' });
    } });
    return items;
  }
  destroy() {}

  // ------------------------------------------------------------------ rendering
  render() {
    if (!this.s) return;
    this.renderOpps(); this.renderCenter(this.s); this.renderMe(); this.renderHand(); this.renderDock(this.s); this.renderTabs(); this.renderPanel();
  }
  renderOpps() {
    const s = this.s, { esc } = this.kit;
    const online = new Set((this.snap?.room.online || []).map(n => n.toLowerCase()));
    const bots = new Set((this.snap?.room.players || []).filter(p => p.bot).map(p => p.name.toLowerCase()));
    const turn = this.turnSeats(s);
    this.oppsEl.innerHTML = this.seatsInOrder().map(i => {
      const p = s.players[i];
      return `<div class="opp ${turn.includes(i) ? 'turn' : ''} ${p.out ? 'gone' : ''} ${p.folded ? 'folded' : ''}" data-seat="${i}" style="--c:var(--seat-${i % 8})">
        <span class="opp-av">${esc(p.avatar)}${online.has(p.name.toLowerCase()) || bots.has(p.name.toLowerCase()) ? '<i class="online"></i>' : ''}</span>
        <b class="opp-name">${esc(p.name)}</b>
        <span class="opp-badge">${this.oppBadge(p, i, s)}</span>
        <span class="opp-cards">${this.oppCards(p, i, s)}</span>
      </div>`;
    }).join('');
  }
  oppCards(p) {
    const n = p.count ?? (p.hand ? p.hand.length : 0);
    return n ? `<span class="mini-backs">${'<i></i>'.repeat(Math.min(n, 8))}</span>` : '';
  }
  renderMe() {
    const s = this.s, my = this.my, { esc } = this.kit;
    if (my < 0) { this.mebar.innerHTML = '<span class="hint">You’re watching</span>'; return; }
    const p = s.players[my];
    this.mebar.innerHTML = `<span class="opp-av sm" style="--c:var(--seat-${my % 8})">${esc(p.avatar)}</span><b>${esc(p.name)}</b><span class="me-badge">${this.meBadge(p, my, s)}</span>`;
    this.mebar.classList.toggle('turn', this.turnSeats(s).includes(my));
  }
  renderHand() {
    const cards = this.handCards(this.s);
    const n = cards.length;
    const classes = cards.map(c => this.handClass(c) + (this.sel.includes(c) ? ' sel' : ''));
    const gaps = classes.filter(c => /\bgap\b/.test(c)).length;
    // Big cards, nearly side by side; only overlap when there are many (each stays ≥ ~40px wide to tap).
    const W = (this.handEl.clientWidth || innerWidth - 24) - 8, GAP = 10;
    const cw = Math.max(58, Math.min(88, (W - gaps * GAP) / Math.max(1, n * 0.93)));
    const step = n > 1 ? Math.min(cw * 0.94, (W - cw - gaps * GAP) / (n - 1)) : cw;
    this.handEl.style.setProperty('--n', n);
    this.handEl.style.setProperty('--hcw', `${cw.toFixed(1)}px`);
    this.handEl.style.setProperty('--hm', `${(step - cw).toFixed(1)}px`);
    this.handEl.innerHTML = cards.map((c, k) => this.card(c, { cls: classes[k] })).join('');
  }
  handClass() { return ''; }
  renderTabs() { this.root.querySelectorAll('.ct-tabs [data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === this.tab)); }
  renderPanel() {
    this.renderTabs();
    if (this.tab === 'log') this.panel.innerHTML = `<div class="card log">${this.s.log.slice().reverse().slice(0, 40).map(l => `<p>${this.kit.esc(l)}</p>`).join('')}</div>`;
    else this.panel.innerHTML = this.scoresHTML(this.s);
  }
  // defaults games may override
  turnSeats(s) { return s.over ? [] : s.phase === 'reveal' || s.phase === 'handEnd' ? [] : [s.turn]; }
  oppBadge() { return ''; }
  meBadge() { return ''; }
  handCards(s) { return s.players[this.my]?.hand || []; }
  renderCenter() {}
  renderDock() {}
  onDock() {}
  onCenter() {}
  async playEvent() {}
  scoresHTML() { return ''; }
  helpHTML() { return ''; }

  // a common "who won" ranking card
  winHTML(s, rows, buttons = true) {
    const { esc } = this.kit;
    return `<div class="card dock-card win"><div class="win-head">🏆 ${this.name(s.over.winner)} wins!</div>
      <ol class="ranking">${rows.map(r => `<li><span>${esc(s.players[r.seat].avatar)} ${this.name(r.seat)}</span><b>${r.text}</b></li>`).join('')}</ol>
      ${buttons ? `<div class="row">${this.my >= 0 ? '<button class="btn primary" data-rematch>Play again</button>' : ''}<button class="btn" data-lobby>Back to lobby</button></div>` : ''}</div>`;
  }
  commonDock(b) {
    if (b.hasAttribute('data-rematch')) { this.ctx.raw({ t: 'rematch' }); return true; }
    if (b.hasAttribute('data-lobby')) { location.hash = '#/'; return true; }
    return false;
  }
}
