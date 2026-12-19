// Bankroll — board UI. The board fills the phone screen; players, the die and the buttons sit in the
// middle of the board. Cities, trades and the log open as sheets. Tokens are plain coloured circles
// that slide from square to square.
import { BOARD, GROUPS, INFRA_RENT } from './data.js';
import { rentFor, worth, canBuild, canSell, canMortgage, canUnmortgage, unmortgageCost, ownsGroup, groupOf, canTradeNow, bail, jailRounds, STEP_MS } from './rules.js';

if (!document.querySelector('link[href$="bankroll/ui.css"]')) {
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = new URL('./ui.css', import.meta.url).href;
  document.head.append(l);
}

const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
const N = BOARD.length;                                   // 28
const place = pos => (pos <= 7 ? [8, 8 - pos] : pos <= 14 ? [15 - pos, 1] : pos <= 21 ? [1, pos - 13] : [pos - 20, 8]);
const side = pos => (pos % 7 === 0 ? 'corner' : pos < 7 ? 'bottom' : pos < 14 ? 'left' : pos < 21 ? 'top' : 'right');
const OUT = { bottom: [0, 1], top: [0, -1], left: [-1, 0], right: [1, 0], corner: [0, 0] };
const GROUP_ORDER = ['brown', 'sky', 'pink', 'orange', 'red', 'yellow', 'green', 'navy', 'infra'];
const CORNER = {
  start: () => '<span class="ce">🏁</span><b>Start</b>',
  surprise: () => '<span class="ce">❔</span><b>Surprise</b>',
  jail: () => '<span class="ce">🚔</span><b>Jail</b>',
  trade: () => '<span class="ce">🤝</span><b>Trade</b>',
};

export function mount(root, ctx) { return new BankrollUI(root, ctx); }

class BankrollUI {
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx; this.kit = ctx.kit; this.money = ctx.kit.money;
    this.s = null; this.snap = null; this.busy = false; this.moving = new Set();
    root.innerHTML = `
      <div class="br">
        <div class="br-board">
          ${BOARD.map((sp, i) => this.cellHTML(sp, i)).join('')}
          <div class="br-center">
            <div class="br-goal"></div>
            <div class="br-die"></div>
            <div class="br-status" aria-live="polite"></div>
          </div>
          <div class="br-tokens"></div>
        </div>
        <div class="br-players"></div>
        <div class="br-dock"></div>
        <div class="br-links">
          <button data-sheet="cities">🏙️ Cities</button>
          <button data-sheet="trades">🤝 Trade<span class="badge hidden"></span></button>
          <button data-sheet="log">📜 Log</button>
        </div>
      </div>`;
    this.board = root.querySelector('.br-board');
    this.cells = [...root.querySelectorAll('.cell')];
    this.tokensEl = root.querySelector('.br-tokens');
    this.playersEl = root.querySelector('.br-players');
    this.dock = root.querySelector('.br-dock');
    this.statusEl = root.querySelector('.br-status');
    this.goalEl = root.querySelector('.br-goal');
    this.dice = new this.kit.Dice(root.querySelector('.br-die'), { count: 1, size: 64 });
    root.querySelector('.br').addEventListener('click', e => {
      const c = e.target.closest('.cell'); if (c) { this.kit.sound.play('tap'); return this.propertySheet(Number(c.dataset.pos)); }
      const l = e.target.closest('[data-sheet]'); if (l) { this.kit.sound.play('tap'); return this.openSheet(l.dataset.sheet); }
      const pl = e.target.closest('.pl[data-seat]'); if (pl) { this.kit.sound.play('tap'); return this.playerSheet(Number(pl.dataset.seat)); }
    });
    this.dock.onclick = e => this.onDock(e);
    this.fit = () => this.placeTokens();
    addEventListener('resize', this.fit);
    this.ro = new ResizeObserver(() => this.placeTokens());
    this.ro.observe(this.board);
  }

  cellHTML(sp, i) {
    const [r, c] = place(i), sd = side(i);
    const at = `data-pos="${i}" style="grid-area:${r}/${c}${sp.group ? `;--g:${GROUPS[sp.group].color}` : ''}" aria-label="${sp.name}"`;
    if (sd === 'corner') return `<button class="cell corner t-${sp.type}" ${at}>${CORNER[sp.type]()}</button>`;
    if (sp.type === 'infra') return `<button class="cell t-infra" ${at}><span class="il">${sp.name}</span><span class="ico">${sp.flag}</span><span class="pr">$${sp.price}</span></button>`;
    return `<button class="cell t-city" ${at}><i class="hb"></i><span class="pr">$${sp.price}</span><span class="nm">${sp.name}</span></button>`;
  }

  // ------------------------------------------------------------------ helpers
  get my() { return this.s ? this.s.players.findIndex(p => same(p.name, this.ctx.me.name)) : -1; }
  row(seat) { return this.playersEl.querySelector(`[data-seat="${seat}"]`); }
  anchorFor(name) { const i = this.s?.players.findIndex(p => same(p.name, name)); return i >= 0 ? this.row(i) : null; }
  async act(move, btn) {
    if (this.busy) return;
    this.busy = true;
    if (btn) btn.disabled = true;
    try { await this.ctx.send(move); } catch { /* the shell shows the error */ }
    this.busy = false;
    if (btn?.isConnected) btn.disabled = false;
  }
  // Where a token sits inside a cell: the lower part, so the price stays readable.
  spot(pos, k = 0, n = 1) {
    const el = this.cells[pos];
    const w = el.offsetWidth, h = el.offsetHeight;
    let x = el.offsetLeft + w / 2, y = el.offsetTop + h * 0.76;
    if (n > 1) {
      const [dx, dy] = [[-1, -1], [1, -1], [-1, 1], [1, 1]][k % 4];
      x += dx * w * 0.2; y += dy * h * 0.1;
    }
    return [x, y];
  }
  tokenSize() { return Math.max(12, Math.min(20, this.cells[1].offsetWidth * 0.3)); }

  // ------------------------------------------------------------------ server updates
  async update(snap, events) {
    const first = !this.s;
    this.snap = snap;
    this.s = snap.state;
    if (first || !events.length) {
      this.renderAll();
      if (first && this.s.dice) this.dice.set(this.s.dice, true);
      return;
    }
    const { sound, fx } = this.kit, my = this.my;
    this.renderPlayers(true);
    for (const ev of events) {
      switch (ev.type) {
        case 'start': fx.banner('Let’s go!'); sound.play('win'); break;
        case 'roll': await this.dice.roll(ev.dice); break;
        case 'move': await this.animateMove(ev); break;
        case 'cash': fx.floatAt(this.row(ev.seat), `+${this.money(ev.amount)}`, 'plus'); sound.play('coin'); break;
        case 'pay':
          fx.floatAt(this.row(ev.from), `−${this.money(ev.amount)}`, 'minus');
          if (typeof ev.to === 'number') setTimeout(() => fx.floatAt(this.row(ev.to), `+${this.money(ev.amount)}`, 'plus'), 250);
          sound.play(ev.from === my ? 'pay' : 'coin');
          await fx.sleep(350);
          break;
        case 'buy': this.stamp(ev.pos, ev.seat); sound.play('buy'); await fx.sleep(300); break;
        case 'card': await this.showCard(ev); break;
        case 'jail': fx.banner('Jail!', { color: '#FF5A4E' }); sound.play('jail'); fx.haptic(60); await fx.sleep(450); break;
        case 'free': sound.play('pop'); if (ev.seat === my) fx.toast('🔓 You’re out of Jail', 'good'); break;
        case 'debt': if (ev.seat === my) { fx.banner('Short on cash!', { color: '#FF5A4E' }); fx.haptic(80); } sound.play('bad'); break;
        case 'auction': fx.banner('Auction!'); sound.play('gavel'); this.pulse(ev.pos); break;
        case 'again': fx.toast(ev.seat === my ? '🎲 You rolled a 6 — roll again!' : `🎲 ${this.s.players[ev.seat].name} rolled a 6 and goes again`, ev.seat === my ? 'good' : ''); if (ev.seat === my) sound.play('turn'); break;
        case 'tradeField': if (ev.seat === my) { fx.banner('Trade time!'); sound.play('whoosh'); } break;
        case 'bid': fx.floatAt(this.row(ev.seat), this.money(ev.amount), 'plus'); sound.play('tap'); break;
        case 'build': this.pulse(ev.pos); sound.play('build'); break;
        case 'sell': case 'mortgage': sound.play('pay'); break;
        case 'unmortgage': sound.play('coin'); break;
        case 'offer': if (ev.to === my) { fx.toast(`${this.s.players[ev.from].name} sent you a trade offer`); sound.play('turn'); } break;
        case 'trade': fx.toast('🤝 Trade done!', 'good'); sound.play('buy'); break;
        case 'reject': if (ev.from === my) fx.toast(`${this.s.players[ev.to].name} turned down your offer`); break;
        case 'bankrupt': fx.banner('Bankrupt!', { color: '#FF5A4E' }); sound.play('bankrupt'); await fx.sleep(600); break;
        case 'turn': if (ev.seat === my) { this.renderAll(); fx.banner('Your turn!'); sound.play('turn'); fx.haptic([30, 60, 30]); } break;
        case 'win': this.renderAll(); fx.confetti(); sound.play('win'); fx.banner(`${this.s.players[ev.seat].name} wins!`); break;
      }
    }
    this.renderAll();
  }
  presence(online) { if (this.snap) { this.snap.room.online = online; this.renderPlayers(); } }
  menuItems() {
    const items = [{ label: '📖 How to play', run: () => this.helpSheet() }];
    const my = this.my;
    if (my >= 0 && this.s && !this.s.over && !this.s.players[my].bankrupt) {
      items.push({ label: '🏳️ Resign from this game', cls: 'danger', run: async () => {
        const owes = this.s.debts.find(d => d.from === my);
        if (await this.kit.fx.confirmSheet('Resign?', owes ? 'You go bankrupt and everything goes to whoever you owe.' : 'Your cities go back to the bank and you’re out of the game.', { yes: 'Resign', danger: true })) this.act({ type: 'bankrupt' });
      } });
    }
    return items;
  }
  destroy() { this.ro.disconnect(); removeEventListener('resize', this.fit); this.closeSheet?.(); }

  // ------------------------------------------------------------------ animations
  async animateMove(ev) {
    const t = this.tokensEl.querySelector(`[data-seat="${ev.seat}"]`);
    if (!t) return;
    const { sound, fx } = this.kit;
    const half = t.offsetWidth / 2;
    const at = pos => { const [x, y] = this.spot(pos); return `translate(${x - half}px,${y - half}px)`; };
    this.moving.add(ev.seat);
    t.classList.add('moving');
    if (ev.fly || !ev.steps) {
      sound.play('whoosh');
      await t.animate([{ opacity: 1, transform: at(ev.from) }, { opacity: 0, transform: at(ev.from) }], { duration: 220, fill: 'forwards' }).finished.catch(() => {});
      t.style.transform = at(ev.to);
      await t.animate([{ opacity: 0, transform: `${at(ev.to)} scale(.4)` }, { opacity: 1, transform: `${at(ev.to)} scale(1)` }], { duration: 300, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {});
    } else {
      const dir = Math.sign(ev.steps), n = Math.abs(ev.steps);
      let p = ev.from;
      for (let k = 1; k <= n; k++) {
        const from = at(p);
        p = (p + dir + N) % N;
        const to = at(p);
        t.style.transform = to;
        await t.animate([{ transform: from }, { transform: to }], { duration: STEP_MS - 20, easing: 'ease-in-out' }).finished.catch(() => {});
        sound.play('step', k);
        if (p === 0 && k < n) this.pulse(0);
        await fx.sleep(20);
      }
      sound.play('land');
      this.pulse(ev.to);
    }
    t.getAnimations().forEach(a => a.cancel());
    t.classList.remove('moving');
    this.moving.delete(ev.seat);
  }
  pulse(pos) { this.cells[pos].animate([{ filter: 'brightness(1)' }, { filter: 'brightness(1.25)' }, { filter: 'brightness(1)' }], { duration: 380 }); }
  stamp(pos, seat) {
    const c = this.cells[pos];
    c.style.setProperty('--own', `var(--seat-${seat})`);
    c.classList.add('owned');
    this.pulse(pos);
  }
  showCard(ev) {
    const { sound, esc, fx } = this.kit;
    sound.play('card');
    const card = document.createElement('div');
    card.className = 'ty-card';
    card.innerHTML = `<div class="ty-card-in"><div class="ty-card-head">❔ Surprise</div><p>${esc(ev.text)}</p><small>${esc(this.s.players[ev.seat]?.name || '')}</small></div>`;
    document.body.append(card);
    return new Promise(res => {
      let done = false;
      const close = () => { if (done) return; done = true; card.classList.add('out'); setTimeout(() => { card.remove(); res(); }, 220); };
      card.onclick = close;
      setTimeout(close, Math.min(3600, 1500 + ev.text.length * 22));
      fx.haptic(15);
    });
  }

  // ------------------------------------------------------------------ rendering
  renderAll() {
    if (!this.s) return;
    this.renderCells(); this.renderTokens(); this.renderPlayers(); this.renderStatus(); this.renderDock(); this.renderLinks();
    this.sheetRefresh?.();
  }
  renderCells() {
    const s = this.s;
    this.cells.forEach((c, i) => {
      const pr = s.props[i];
      if (!pr) return;
      const sp = BOARD[i];
      c.classList.toggle('owned', pr.owner !== null);
      c.classList.toggle('mortgaged', !!pr.mortgaged);
      if (pr.owner !== null) c.style.setProperty('--own', `var(--seat-${pr.owner})`); else c.style.removeProperty('--own');
      const el = c.querySelector('.pr');
      el.innerHTML = pr.owner === null ? `$${sp.price}` : pr.mortgaged ? 'mortg.' : `$${rentFor(s, i)}`;
      const hb = c.querySelector('.hb');
      if (hb) hb.textContent = pr.houses === 5 ? '🏨' : pr.houses ? `🏠${pr.houses}` : '';
    });
    const here = s.auction?.pos ?? s.pending;
    this.cells.forEach((c, i) => c.classList.toggle('focus', i === here));
  }
  renderTokens() {
    const s = this.s;
    if (this.tokensEl.children.length !== s.players.length) {
      this.tokensEl.innerHTML = s.players.map((p, i) => `<div class="token" data-seat="${i}" style="--c:var(--seat-${i})"></div>`).join('');
    }
    this.placeTokens();
  }
  placeTokens() {
    if (!this.s) return;
    const s = this.s, size = this.tokenSize();
    this.tokensEl.style.setProperty('--ts', `${size}px`);
    const groups = {};
    s.players.forEach((p, i) => { if (!p.bankrupt) (groups[p.pos] ||= []).push(i); });
    s.players.forEach((p, i) => {
      const t = this.tokensEl.querySelector(`[data-seat="${i}"]`);
      if (!t || this.moving.has(i)) return;
      t.classList.toggle('gone', p.bankrupt);
      t.classList.toggle('turn', i === s.turn && !s.over);
      t.classList.toggle('jailed', p.jail);
      const g = groups[p.pos] || [i];
      const [x, y] = this.spot(p.pos, g.indexOf(i), g.length);
      t.style.transform = `translate(${x - size / 2}px,${y - size / 2}px)`;
    });
  }
  waitingSeats() {
    const s = this.s;
    if (s.over) return [];
    if (s.debts.length) return s.debts.map(d => d.from);
    if (s.phase === 'auction' && s.auction) return s.players.map((_, i) => i).filter(i => !s.players[i].bankrupt && !s.auction.passed.includes(i) && i !== s.auction.bidder);
    return [s.turn];
  }
  renderPlayers(keepCash = false) {
    const s = this.s, { esc } = this.kit;
    if (!s) return;
    const online = new Set((this.snap?.room.online || []).map(n => n.toLowerCase()));
    const bots = new Set((this.snap?.room.players || []).filter(p => p.bot).map(p => p.name.toLowerCase()));
    const act = new Set(this.waitingSeats());
    this.playersEl.style.setProperty('--n', s.players.length);
    if (this.playersEl.children.length !== s.players.length) {
      this.playersEl.innerHTML = s.players.map((p, i) => `<button class="pl" data-seat="${i}" style="--c:var(--seat-${i})">
        <span class="pl-av">${esc(p.avatar)}<i class="pl-tok"></i></span>
        <span class="pl-txt"><span class="pl-nm">${esc(p.name)}</span>
          <span class="pl-money"><b class="cash" data-cash="${p.cash}">${this.money(p.cash)}</b> <small class="worth"></small></span>
          <span class="pl-props"></span></span>
        <span class="pl-tag"></span></button>`).join('');
    }
    s.players.forEach((p, i) => {
      const r = this.row(i);
      r.classList.toggle('active', act.has(i));
      r.classList.toggle('broke', p.bankrupt);
      r.classList.toggle('me', i === this.my);
      r.classList.toggle('away', !online.has(p.name.toLowerCase()) && !bots.has(p.name.toLowerCase()));
      r.querySelector('.pl-tag').textContent = p.bankrupt ? '💥' : p.jail ? `🚔${p.jailTurns || ''}` : '';
      const mine = Object.keys(s.props).map(Number).filter(k => s.props[k].owner === i);
      r.querySelector('.pl-props').innerHTML = mine.map(k => `<i style="--g:${GROUPS[BOARD[k].group]?.color || '#9AA3C7'}" class="${s.props[k].mortgaged ? 'm' : ''}" title="${esc(BOARD[k].name)}"></i>`).join('');
      r.querySelector('.worth').textContent = `(${this.money(worth(s, i))})`;
      if (!keepCash) this.tweenCash(r.querySelector('.cash'), p.cash);
    });
  }
  tweenCash(el, to) {
    const from = Number(el.dataset.cash);
    if (from === to) return;
    el.dataset.cash = to;
    const t0 = performance.now(), dur = 600;
    el.classList.toggle('up', to > from); el.classList.toggle('down', to < from);
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3;
      el.textContent = this.money(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step); else setTimeout(() => el.classList.remove('up', 'down'), 300);
    };
    requestAnimationFrame(step);
  }
  renderStatus() {
    const s = this.s, my = this.my, st = s.settings;
    const nm = i => s.players[i].name;
    let text;
    if (s.over) text = `🏆 ${nm(s.over.winner)} wins!`;
    else if (s.debts.length) text = `${nm(s.debts[0].from)} must pay`;
    else if (s.phase === 'auction') text = '🔨 Auction!';
    else text = s.turn === my ? 'Your turn' : `${nm(s.turn)}’s turn`;
    this.goalEl.innerHTML = st.targetWorth ? `<b>${this.money(st.targetWorth)}</b> net worth to win` : st.maxRounds ? `Richest after <b>${st.maxRounds}</b> rounds wins` : 'Last one standing wins';
    this.statusEl.innerHTML = '<b></b><small></small>';
    this.statusEl.querySelector('b').textContent = text;
    this.statusEl.querySelector('small').textContent = `Round ${s.round}${st.maxRounds ? ` of ${st.maxRounds}` : ''}`;
  }
  renderLinks() {
    const n = this.s.offers.filter(o => o.to === this.my).length;
    const b = this.root.querySelector('.br-links .badge');
    b.textContent = n; b.classList.toggle('hidden', !n);
  }
  propMini(pos) {
    const sp = BOARD[pos], col = GROUPS[sp.group].color;
    return `<div class="mini" style="--g:${col}"><span class="mini-fl">${sp.flag}</span><div><b>${sp.name}</b><small>${this.money(sp.price)}${sp.type === 'city' ? `, rent from ${this.money(sp.rent[0])}` : ', infrastructure'}</small></div></div>`;
  }

  renderDock() {
    const s = this.s, my = this.my, { esc } = this.kit;
    const me = s.players[my];
    const name = i => esc(s.players[i].name);
    let h = '';
    if (s.over) {
      h = `<div class="win-mini"><b>🏆 ${name(s.over.winner)} wins!</b>
        <ol class="ranking">${s.over.ranking.map(r => `<li><span>${name(r.seat)}</span><b>${r.bankrupt ? 'bankrupt' : this.money(r.worth)}</b></li>`).join('')}</ol></div>
        ${my >= 0 ? '<button class="btn primary block" data-rematch>Play again</button>' : ''}<button class="btn block" data-lobby>Back to lobby</button>`;
    } else if (my >= 0 && s.debts.some(d => d.from === my)) {
      const d = s.debts.find(x => x.from === my);
      h = `<div class="dock-msg bad"><b>You owe ${this.money(d.amount)} to ${typeof d.to === 'number' ? name(d.to) : 'the bank'}</b><small>Sell houses or mortgage cities. It’s paid automatically once you have enough.</small></div>
        <button class="btn primary block" data-sheet-open="cities">Raise cash</button><button class="btn danger block" data-bankrupt>Go bankrupt</button>`;
    } else if (s.debts.length) {
      h = `<div class="dock-msg">⏳ Waiting for ${name(s.debts[0].from)} to pay ${this.money(s.debts[0].amount)}…</div>`;
    } else if (s.phase === 'auction' && s.auction) {
      const a = s.auction;
      const inIt = my >= 0 && !me.bankrupt && !a.passed.includes(my);
      const leader = a.bidder !== null ? name(a.bidder) : 'nobody yet';
      const left = s.players.map((p, i) => i).filter(i => !s.players[i].bankrupt && !a.passed.includes(i) && i !== a.bidder);
      let ctrl;
      if (!inIt) ctrl = `<div class="dock-msg"><small>Waiting for ${left.map(name).join(', ')}…</small></div>`;
      else if (a.bidder === my) ctrl = `<div class="dock-msg"><small>You’re winning. Waiting for ${left.map(name).join(', ')}…</small></div>`;
      else ctrl = `<div class="bid-grid">${[10, 50, 100].map(x => { const v = a.bid + x; return `<button class="btn primary" data-bid="${v}" ${v > me.cash ? 'disabled' : ''}>${this.money(v)}</button>`; }).join('')}</div>
        <button class="btn block" data-pass>Drop out</button>`;
      h = `${this.propMini(a.pos)}<div class="auction-bid"><span>Top bid</span><b>${this.money(a.bid)}</b><span>${leader}</span></div>${ctrl}`;
    } else if (my >= 0 && s.offers.some(o => o.to === my)) {
      const o = s.offers.find(x => x.to === my);
      h = `<div class="card offer for-me"><div class="offer-head"><b>${name(o.from)}</b> wants to trade</div>
        <div class="offer-side"><small>You get</small><div class="flags">${this.sideText(o.give)}</div></div>
        <div class="offer-side"><small>You give</small><div class="flags">${this.sideText(o.get)}</div></div></div>
        <div class="row"><button class="btn go big" data-accept="${o.id}">Accept</button><button class="btn big" data-reject="${o.id}">No thanks</button></div>`;
    } else if (s.turn === my) {
      if (s.phase === 'bail') {
        const n = me.jailTurns;
        h = `<div class="dock-msg"><b>🚔 You’re in Jail!</b><small>Pay ${this.money(bail(s))} to walk out now, or sit out your next ${n === 1 ? 'turn' : `${n} turns`}.</small></div>
          <button class="btn go big block" data-move="payBail">Pay ${this.money(bail(s))}</button>
          <button class="btn block" data-move="stayJail">Stay in Jail (${n} round${n > 1 ? 's' : ''})</button>`;
      } else if (s.phase === 'roll') {
        h = '<button class="btn primary big block roll-btn" data-move="roll">🎲 Roll</button>';
      } else if (s.phase === 'buy') {
        const sp = BOARD[s.pending];
        h = `${this.propMini(s.pending)}<button class="btn go big block" data-move="buy" ${me.cash < sp.price ? 'disabled' : ''}>Buy ${this.money(sp.price)}</button>
          <button class="btn block" data-move="decline">${s.settings.auctions ? 'Skip (auction it)' : 'Skip'}</button>`;
      } else if (s.phase === 'end') {
        const mine = s.offers.filter(o => o.from === my);
        if (canTradeNow(s, my)) {
          h = `<div class="dock-msg"><b>🤝 You’re on the Trade corner</b><small>${mine.length ? `Waiting for ${[...new Set(mine.map(o => name(o.to)))].join(', ')} to answer…` : 'Offer cities and cash to anyone. Offers close when you move on.'}</small></div>
            <button class="btn sky big block" data-new-offer>🤝 ${mine.length ? 'Make another offer' : 'Make a trade offer'}</button>`;
        }
        if (me.jail) h = `<div class="dock-msg"><b>🚔 You’re sitting in Jail</b><small>${me.jailTurns ? `${me.jailTurns} more round${me.jailTurns > 1 ? 's' : ''} after this one.` : 'You’re out on your next turn.'} You can still build or mortgage.</small></div>`;
        h += s.again ? '<button class="btn primary big block roll-btn" data-move="roll">🎲 Roll again</button>' : '<button class="btn primary big block" data-move="endTurn">End turn</button>';
      }
    } else {
      const cur = s.turn;
      const what = s.phase === 'buy' ? `is deciding on ${BOARD[s.pending].name}` : s.phase === 'bail' ? 'is deciding whether to pay to leave Jail'
        : s.phase === 'end' ? (s.players[cur].jail ? 'is sitting in Jail' : canTradeNow(s, cur) ? 'is trading' : 'is finishing') : 'is about to roll';
      h = `<div class="dock-msg"><span class="wait-dot" style="--c:var(--seat-${cur})"></span><span><b>${name(cur)}</b> ${what}…</span></div>`;
    }
    this.dock.innerHTML = h;
  }

  onDock(e) {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const { sound } = this.kit;
    if (b.dataset.move) {
      sound.play('tap');
      if (b.dataset.move === 'roll') this.dice.wiggle();
      return this.act({ type: b.dataset.move }, b).then(() => this.dice.wiggle(false));
    }
    if (b.dataset.bid) { sound.play('tap'); return this.act({ type: 'bid', amount: Number(b.dataset.bid) }, b); }
    if (b.hasAttribute('data-pass')) return this.act({ type: 'passBid' }, b);
    if (b.dataset.accept) return this.act({ type: 'acceptOffer', id: Number(b.dataset.accept) }, b);
    if (b.dataset.reject) return this.act({ type: 'rejectOffer', id: Number(b.dataset.reject) }, b);
    if (b.hasAttribute('data-new-offer')) { sound.play('tap'); return this.tradeSheet(); }
    if (b.dataset.sheetOpen) return this.openSheet(b.dataset.sheetOpen);
    if (b.hasAttribute('data-bankrupt')) {
      return this.kit.fx.confirmSheet('Go bankrupt?', 'You’re out of the game and your cities go to whoever you owe.', { yes: 'Go bankrupt', danger: true })
        .then(ok => ok && this.act({ type: 'bankrupt' }));
    }
    if (b.hasAttribute('data-rematch')) return this.ctx.raw({ t: 'rematch' });
    if (b.hasAttribute('data-lobby')) location.hash = '#/';
  }

  // ------------------------------------------------------------------ sheets
  openSheet(kind) {
    this.closeSheet?.();
    const { sheet } = this.kit;
    const sh = sheet('<div data-x></div>', { onClose: () => { this.sheetRefresh = null; this.closeSheet = null; } });
    const el = sh.body.querySelector('[data-x]');
    const draw = () => {
      if (kind === 'cities') el.innerHTML = `<h2>${this.my >= 0 ? 'My cities' : 'Cities'}</h2>${this.citiesHTML()}`;
      else if (kind === 'trades') el.innerHTML = `<h2>Trades</h2>${this.tradesHTML()}`;
      else el.innerHTML = `<h2>Log</h2><div class="log">${this.s.log.slice().reverse().slice(0, 50).map(l => `<p>${this.kit.esc(l)}</p>`).join('')}</div>`;
    };
    draw();
    this.sheetRefresh = draw; this.closeSheet = sh.close;
    el.onclick = e => this.onSheet(e);
  }
  onSheet(e) {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.prop) { this.closeSheet?.(); return this.propertySheet(Number(d.prop)); }
    if (d.build) return this.act({ type: 'build', pos: Number(d.build) }, b);
    if (d.sell) return this.act({ type: 'sell', pos: Number(d.sell) }, b);
    if (d.mortgage) return this.act({ type: 'mortgage', pos: Number(d.mortgage) }, b);
    if (d.unmortgage) return this.act({ type: 'unmortgage', pos: Number(d.unmortgage) }, b);
    if (d.accept) return this.act({ type: 'acceptOffer', id: Number(d.accept) }, b);
    if (d.reject) return this.act({ type: 'rejectOffer', id: Number(d.reject) }, b);
    if (d.cancel) return this.act({ type: 'cancelOffer', id: Number(d.cancel) }, b);
    if (b.hasAttribute('data-new-offer')) { this.closeSheet?.(); return this.tradeSheet(); }
  }
  houseIcons(pr) { return pr.houses === 5 ? '<span class="hicons">🏨</span>' : pr.houses ? `<span class="hicons">${'🏠'.repeat(pr.houses)}</span>` : ''; }
  citiesHTML() {
    const s = this.s, my = this.my, { esc } = this.kit;
    if (my < 0) {
      return `<div class="stack">${s.players.map((p, i) => {
        const owned = Object.keys(s.props).map(Number).filter(k => s.props[k].owner === i);
        return `<div class="card owner-card"><b>${esc(p.name)}</b> <span class="hint">worth ${this.money(worth(s, i))}</span>
          <div class="flags">${owned.map(pos => `<button class="flag-chip" data-prop="${pos}" style="--g:${GROUPS[BOARD[pos].group].color}">${BOARD[pos].flag} ${BOARD[pos].short}</button>`).join('') || '<span class="hint">No cities yet</span>'}</div></div>`;
      }).join('')}</div>`;
    }
    const owned = Object.keys(s.props).map(Number).filter(p => s.props[p].owner === my);
    if (!owned.length) return '<p class="muted">You don’t own anything yet. Land on a city and buy it!</p>';
    return `<div class="stack">${GROUP_ORDER.map(g => ({ g, list: owned.filter(p => BOARD[p].group === g) })).filter(x => x.list.length).map(({ g, list }) => {
      const total = groupOf(list[0]).length, full = ownsGroup(s, my, g);
      return `<div class="card set-card" style="--g:${GROUPS[g].color}">
        <div class="set-head"><span class="set-dot"></span><b>${g === 'infra' ? 'Infrastructure' : full ? 'Full set!' : 'Colour set'}</b><span class="hint">${list.length}/${total}${GROUPS[g].house ? `, houses ${this.money(GROUPS[g].house)}` : ''}</span></div>
        ${list.map(pos => this.cityRow(pos)).join('')}</div>`;
    }).join('')}</div>`;
  }
  cityRow(pos) {
    const s = this.s, my = this.my, sp = BOARD[pos], pr = s.props[pos];
    const rent = pr.mortgaged ? 'mortg.' : `rent ${this.money(rentFor(s, pos))}`;
    const btns = [];
    if (sp.type === 'city' && !pr.mortgaged) {
      if (!canSell(s, my, pos)) btns.push(`<button class="btn small" data-sell="${pos}">Sell 🏠 +${this.money(GROUPS[sp.group].house / 2)}</button>`);
      const be = canBuild(s, my, pos);
      if (ownsGroup(s, my, sp.group) && pr.houses < 5) btns.push(`<button class="btn small go" data-build="${pos}" ${be ? 'disabled' : ''}>${pr.houses === 4 ? 'Hotel' : 'Build 🏠'} ${this.money(GROUPS[sp.group].house)}</button>`);
    }
    if (pr.mortgaged) btns.push(`<button class="btn small sky" data-unmortgage="${pos}" ${canUnmortgage(s, my, pos) ? 'disabled' : ''}>Pay off ${this.money(unmortgageCost(pos))}</button>`);
    else if (!canMortgage(s, my, pos)) btns.push(`<button class="btn small" data-mortgage="${pos}">Mortgage +${this.money(sp.price / 2)}</button>`);
    return `<div class="city-row ${pr.mortgaged ? 'is-mortgaged' : ''}"><button class="city-name" data-prop="${pos}"><span>${sp.flag}</span><span><b>${sp.name}</b><small>${rent}</small></span>${this.houseIcons(pr)}</button><div class="city-btns">${btns.join('')}</div></div>`;
  }
  sideText(x) {
    const parts = x.props.map(p => `<span class="flag-chip" style="--g:${GROUPS[BOARD[p].group].color}">${BOARD[p].flag} ${BOARD[p].short}</span>`);
    if (x.cash) parts.push(`<span class="flag-chip cashy">${this.money(x.cash)}</span>`);
    return parts.join('') || '<span class="hint">nothing</span>';
  }
  tradesHTML() {
    const s = this.s, my = this.my, { esc } = this.kit;
    const name = i => esc(s.players[i].name);
    const offers = s.offers.slice().sort((a, b) => (b.to === my) - (a.to === my));
    const canOffer = my >= 0 && canTradeNow(s, my);
    return `<div class="stack">
      ${canOffer ? '<button class="btn sky block" data-new-offer>🤝 Make a trade offer</button>' : '<p class="muted" style="margin:0">Trades happen on the 🤝 Trade corner: whoever lands there can offer cities and cash to the others.</p>'}
      ${offers.length ? offers.map(o => `<div class="card offer ${o.to === my ? 'for-me' : ''}">
        <div class="offer-head"><b>${name(o.from)}</b> → <b>${name(o.to)}</b></div>
        <div class="offer-side"><small>${o.from === my ? 'You give' : `${name(o.from)} gives`}</small><div class="flags">${this.sideText(o.give)}</div></div>
        <div class="offer-side"><small>${o.to === my ? 'You give' : `${name(o.to)} gives`}</small><div class="flags">${this.sideText(o.get)}</div></div>
        ${o.to === my ? `<div class="row"><button class="btn go" data-accept="${o.id}">Accept</button><button class="btn" data-reject="${o.id}">Decline</button></div>` : ''}
        ${o.from === my ? `<button class="btn small" data-cancel="${o.id}">Withdraw offer</button>` : ''}
      </div>`).join('') : '<p class="muted">No open offers.</p>'}</div>`;
  }
  tradeSheet() {
    const s = this.s, my = this.my, { esc, sheet, sound } = this.kit;
    const others = s.players.map((p, i) => i).filter(i => i !== my && !s.players[i].bankrupt);
    if (!others.length) return;
    let to = others[0];
    const give = { props: new Set(), cash: 0 }, get = { props: new Set(), cash: 0 };
    const tradeableBy = seat => Object.keys(s.props).map(Number).filter(p => s.props[p].owner === seat && !(BOARD[p].type === 'city' && groupOf(p).some(q => s.props[q].houses > 0)));
    const sh = sheet('<h2>Trade offer</h2><div data-t></div>');
    const body = sh.body.querySelector('[data-t]');
    const sideHTML = (seat, x, key) => {
      const p = s.players[seat];
      return `<div class="trade-side"><div class="trade-title">${key === 'give' ? 'You give' : `${esc(p.name)} gives`} <span class="hint">has ${this.money(p.cash)}</span></div>
        <div class="flags">${tradeableBy(seat).map(pos => `<button class="flag-chip pick" data-side="${key}" data-p="${pos}" aria-pressed="${x.props.has(pos)}" style="--g:${GROUPS[BOARD[pos].group].color}">${BOARD[pos].flag} ${BOARD[pos].short}${s.props[pos].mortgaged ? ' 💤' : ''}</button>`).join('') || '<span class="hint">Nothing to trade</span>'}</div>
        <div class="cash-row"><span>Cash</span><button class="btn small" data-side="${key}" data-cash="-50">−50</button><input class="input cash-in" inputmode="numeric" data-side="${key}" value="${x.cash}"><button class="btn small" data-side="${key}" data-cash="50">+50</button></div></div>`;
    };
    const draw = () => {
      body.innerHTML = `<div class="trade-who">${others.map(i => `<button class="who" data-to="${i}" aria-pressed="${i === to}" style="--c:var(--seat-${i})"><span></span>${esc(s.players[i].name)}</button>`).join('')}</div>
        ${sideHTML(my, give, 'give')}${sideHTML(to, get, 'get')}<button class="btn primary big block" data-send>Send offer</button>`;
    };
    draw();
    body.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      const x = b.dataset.side === 'give' ? give : get;
      if (b.dataset.to) { to = Number(b.dataset.to); get.props.clear(); get.cash = 0; sound.play('tap'); return draw(); }
      if (b.dataset.p) { const p = Number(b.dataset.p); x.props.has(p) ? x.props.delete(p) : x.props.add(p); sound.play('tap'); b.setAttribute('aria-pressed', x.props.has(p)); return; }
      if (b.dataset.cash) {
        const owner = b.dataset.side === 'give' ? my : to;
        x.cash = Math.max(0, Math.min(s.players[owner].cash, x.cash + Number(b.dataset.cash)));
        b.parentElement.querySelector('input').value = x.cash; sound.play('tap'); return;
      }
      if (b.hasAttribute('data-send')) {
        const pack = x2 => ({ props: [...x2.props], cash: x2.cash });
        b.disabled = true;
        this.ctx.send({ type: 'offer', to, give: pack(give), get: pack(get) })
          .then(() => { sh.close(); this.kit.fx.toast('Offer sent', 'good'); })
          .catch(() => { b.disabled = false; });
      }
    };
    body.oninput = e => {
      const i = e.target;
      const x = i.dataset.side === 'give' ? give : get;
      if (i.classList.contains('cash-in')) x.cash = Math.max(0, Math.floor(Number(i.value.replace(/\D/g, '')) || 0));
    };
  }
  propertySheet(pos) {
    this.closeSheet?.();
    const { sheet } = this.kit;
    const sh = sheet('<div data-p></div>', { onClose: () => { this.sheetRefresh = null; this.closeSheet = null; } });
    const el = sh.body.querySelector('[data-p]');
    const draw = () => { el.innerHTML = this.propertyHTML(pos); };
    draw();
    this.sheetRefresh = draw; this.closeSheet = sh.close;
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      const d = b.dataset;
      if (d.build !== undefined) this.act({ type: 'build', pos }, b);
      if (d.sell !== undefined) this.act({ type: 'sell', pos }, b);
      if (d.mortgage !== undefined) this.act({ type: 'mortgage', pos }, b);
      if (d.unmortgage !== undefined) this.act({ type: 'unmortgage', pos }, b);
    };
  }
  propertyHTML(pos) {
    const s = this.s, sp = BOARD[pos], my = this.my, { esc } = this.kit;
    const info = {
      start: `Collect ${this.money(s.settings.goSalary)} every time you pass or land here.`,
      surprise: 'Draw a Surprise card: money, a shortcut, a trip to Jail…',
      jail: `Land here and you’re in Jail. Pay ${this.money(bail(s))} right away to walk out, or sit out your next ${jailRounds(s)} turn${jailRounds(s) > 1 ? 's' : ''}. You still collect rent while you’re inside.`,
      trade: 'Land here to trade: offer cities and cash to the other players. It’s the only place where trades happen, and your offers close when you move on.',
    };
    if (!sp.price) return `<div class="prop-head plain"><span class="prop-fl">${sp.flag}</span><h2>${sp.name}</h2></div><p class="muted">${info[sp.type] || ''}</p>`;
    const pr = s.props[pos], col = GROUPS[sp.group].color;
    const owner = pr.owner !== null ? s.players[pr.owner] : null;
    let table;
    if (sp.type === 'city') {
      const full = pr.owner !== null && ownsGroup(s, pr.owner, sp.group);
      const rows = [['Rent', sp.rent[0], pr.houses === 0 && !full], ['With the full set', sp.rent[0] * 2, pr.houses === 0 && full],
        ...[1, 2, 3, 4].map(n => [`${n} house${n > 1 ? 's' : ''}`, sp.rent[n], pr.houses === n]), ['Hotel', sp.rent[5], pr.houses === 5]];
      table = rows.map(([l, v, on]) => `<tr class="${on && owner ? 'on' : ''}"><td>${l}</td><td>${this.money(v)}</td></tr>`).join('')
        + `<tr class="sep"><td>Each house</td><td>${this.money(GROUPS[sp.group].house)}</td></tr>`;
    } else {
      const n = pr.owner !== null ? Object.keys(s.props).filter(k => BOARD[k].type === 'infra' && s.props[k].owner === pr.owner).length : 0;
      table = [1, 2, 3, 4].map(k => `<tr class="${k === n ? 'on' : ''}"><td>Owner has ${k} of 4</td><td>${this.money(INFRA_RENT[k])}</td></tr>`).join('');
    }
    table += `<tr class="sep"><td>Mortgage value</td><td>${this.money(sp.price / 2)}</td></tr>`;
    let actions = '';
    if (my >= 0 && pr.owner === my && !s.over) {
      const b = [];
      if (sp.type === 'city') {
        const be = canBuild(s, my, pos), se = canSell(s, my, pos);
        b.push(`<button class="btn go" data-build ${be ? 'disabled' : ''}>${pr.houses === 4 ? 'Build hotel' : 'Build house'} ${this.money(GROUPS[sp.group].house)}</button>`);
        if (!se) b.push(`<button class="btn" data-sell>Sell ${pr.houses === 5 ? 'hotel' : 'house'} +${this.money(GROUPS[sp.group].house / 2)}</button>`);
        if (be && be !== 'It already has a hotel') actions += `<div class="hint">${be}.</div>`;
      }
      if (pr.mortgaged) b.push(`<button class="btn sky" data-unmortgage ${canUnmortgage(s, my, pos) ? 'disabled' : ''}>Pay off mortgage ${this.money(unmortgageCost(pos))}</button>`);
      else b.push(`<button class="btn" data-mortgage ${canMortgage(s, my, pos) ? 'disabled' : ''}>Mortgage +${this.money(sp.price / 2)}</button>`);
      actions = `<div class="stack" style="margin-top:14px">${b.join('')}</div>${actions}`;
    }
    return `<div class="prop-head" style="--g:${col}"><span class="prop-fl">${sp.flag}</span><h2>${sp.name}</h2></div>
      <div class="prop-owner">${owner ? `Owned by <b>${esc(owner.name)}</b>${pr.mortgaged ? ' — mortgaged, no rent' : ''}` : `For sale: <b>${this.money(sp.price)}</b>`} ${this.houseIcons(pr)}</div>
      <table class="rent">${table}</table>${actions}`;
  }
  playerSheet(seat) {
    this.closeSheet?.();
    const s = this.s, p = s.players[seat], { esc, sheet } = this.kit;
    const owned = Object.keys(s.props).map(Number).filter(k => s.props[k].owner === seat);
    const sh = sheet(`<div class="prop-head plain"><span class="prop-dot" style="--c:var(--seat-${seat})"></span><h2>${esc(p.name)}</h2></div>
      <div class="pstats"><div><small>Cash</small><b>${this.money(p.cash)}</b></div><div><small>Net worth</small><b>${this.money(worth(s, seat))}</b></div><div><small>Owns</small><b>${owned.length}</b></div></div>
      <div class="flags" style="margin-top:12px">${owned.map(pos => `<button class="flag-chip" data-prop="${pos}" style="--g:${GROUPS[BOARD[pos].group].color}">${BOARD[pos].flag} ${BOARD[pos].short}${s.props[pos].houses ? ` ${s.props[pos].houses === 5 ? '🏨' : '🏠' + s.props[pos].houses}` : ''}</button>`).join('') || '<span class="hint">Nothing yet.</span>'}</div>
      ${p.jail ? '<p>🔒 In Jail.</p>' : ''}`);
    sh.body.onclick = e => { const b = e.target.closest('[data-prop]'); if (b) { sh.close(); this.propertySheet(Number(b.dataset.prop)); } };
  }
  helpSheet() {
    this.kit.sheet(`<h2>How to play</h2><div class="help">
      <p><b>Goal:</b> be the richest. Depending on the table you win by being the last one not bankrupt, by reaching the target net worth, or by being richest after the last round.</p>
      <p><b>Your turn:</b> roll the die and move. Roll a 6 and you go again (unless it lands you in Jail). Land on a free city or infrastructure space and you can buy it. If you skip, everyone can bid on it.</p>
      <p><b>Rent:</b> others pay you when they land on yours. Own a whole colour street (2 or 3 cities) to double the rent and build houses, then a hotel. Infrastructure rent grows with how many of the 4 you own.</p>
      <p><b>Corners:</b> 🏁 Start pays your salary each time you pass. ❔ Surprise draws a card. 🚔 Jail: pay ${this.money(bail(this.s))} right away, or sit out ${jailRounds(this.s)} turn${jailRounds(this.s) > 1 ? 's' : ''}. 🤝 Trade lets you offer cities and cash to the others.</p>
      <p><b>Short on cash?</b> Sell houses or mortgage cities from <b>Cities</b>. Debts are paid automatically once you have enough.</p>
      <p><b>Trading</b> only happens on the 🤝 Trade corner. Tap any square to see its details.</p></div>`);
  }
}
