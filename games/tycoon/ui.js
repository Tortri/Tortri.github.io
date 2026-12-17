// World Tycoon — board UI. Mounted by core/app.js: mount(root, ctx) → { update, presence, anchorFor, menuItems, destroy }.
// ctx.send(move) sends a move; ctx.kit has the shared dice, sounds, effects and sheets.
import { BOARD, GROUPS, AIRPORT_RENT, JAIL_FINE } from './data.js';
import { rentFor, worth, canBuild, canSell, canMortgage, canUnmortgage, unmortgageCost, ownsGroup, groupOf } from './rules.js';

if (!document.querySelector('link[href$="tycoon/ui.css"]')) {
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.dataset.tycoon = '1';
  l.href = new URL('./ui.css', import.meta.url).href;
  document.head.append(l);
}

const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
const OWNABLE = new Set(['city', 'airport', 'utility']);
const place = pos => pos <= 10 ? [11, 11 - pos] : pos <= 20 ? [21 - pos, 1] : pos <= 30 ? [1, pos - 19] : [pos - 29, 11];
const side = pos => pos % 10 === 0 ? 'corner' : pos < 10 ? 'bottom' : pos < 20 ? 'left' : pos < 30 ? 'top' : 'right';
const OFFS = [[-6, -6], [6, -6], [-6, 6], [6, 6]];
const GROUP_ORDER = ['brown', 'sky', 'pink', 'orange', 'red', 'yellow', 'green', 'navy', 'airport', 'utility'];
const CORNER_TEXT = { go: '<b class="go-text">GO</b><small>collect salary</small>', jail: '<span class="ce">🛂</span><small>Customs</small>', beach: '<span class="ce">🏖️</span><small>Beach Break</small>', gotojail: '<span class="ce">👮</span><small>Go to Customs</small>' };

export function mount(root, ctx) { return new TycoonUI(root, ctx); }

class TycoonUI {
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx; this.kit = ctx.kit;
    this.s = null; this.snap = null; this.tab = 'cities'; this.busy = false;
    this.tokenPos = []; this.shownCash = [];
    const { money } = this.kit;
    this.money = money;

    root.innerHTML = `
      <div class="ty">
        <div class="ty-board" role="grid" aria-label="Game board">
          ${BOARD.map((sp, i) => this.cellHTML(sp, i)).join('')}
          <div class="ty-center">
            <div class="ty-brand">World Tycoon</div>
            <div class="ty-dice"></div>
            <div class="ty-status" aria-live="polite"></div>
            <div class="ty-pot hidden"></div>
          </div>
          <div class="ty-tokens"></div>
        </div>
        <div class="ty-players"></div>
        <div class="ty-dock"></div>
        <div class="tabs ty-tabs" role="tablist">
          <button role="tab" data-tab="cities">My cities</button>
          <button role="tab" data-tab="trades">Trades</button>
          <button role="tab" data-tab="log">Log</button>
        </div>
        <div class="ty-panel"></div>
      </div>`;
    this.board = root.querySelector('.ty-board');
    this.cells = [...root.querySelectorAll('.cell')];
    this.tokensEl = root.querySelector('.ty-tokens');
    this.playersEl = root.querySelector('.ty-players');
    this.dock = root.querySelector('.ty-dock');
    this.panel = root.querySelector('.ty-panel');
    this.statusEl = root.querySelector('.ty-status');
    this.potEl = root.querySelector('.ty-pot');
    this.dice = new this.kit.Dice(root.querySelector('.ty-dice'), { count: 2, size: 38 });

    this.board.addEventListener('click', e => { const c = e.target.closest('.cell'); if (c) { this.kit.sound.play('tap'); this.propertySheet(Number(c.dataset.pos)); } });
    root.querySelector('.ty-tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { this.tab = b.dataset.tab; this.kit.sound.play('tap'); this.renderPanel(); } };
    this.dock.onclick = e => this.onDock(e);
    this.panel.onclick = e => this.onPanel(e);
    this.ro = new ResizeObserver(() => this.placeTokens());
    this.ro.observe(this.board);
  }

  cellHTML(sp, i) {
    const [r, c] = place(i);
    const sd = side(i);
    if (sd === 'corner') return `<button class="cell corner t-${sp.type}" data-pos="${i}" style="grid-area:${r}/${c}" aria-label="${sp.name}">${CORNER_TEXT[sp.type]}</button>`;
    const band = sp.type === 'city' ? `<span class="band" style="background:${GROUPS[sp.group].color}"><span class="houses"></span></span>` : '';
    return `<button class="cell ${sd} t-${sp.type}" data-pos="${i}" style="grid-area:${r}/${c}" aria-label="${sp.name}">${band}<span class="fl">${sp.flag}</span><span class="nm${sp.short.length > 7 ? ' long' : ''}">${sp.short}</span></button>`;
  }

  // ------------------------------------------------------------------ helpers
  get me() { return this.ctx.me; }
  get my() { return this.s ? this.s.players.findIndex(p => same(p.name, this.me.name)) : -1; }
  chip(seat) { return this.playersEl.querySelector(`[data-seat="${seat}"]`); }
  anchorFor(name) { const i = this.s?.players.findIndex(p => same(p.name, name)); return i >= 0 ? this.chip(i) : null; }
  center(pos) { const el = this.cells[pos]; return [el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2]; }
  async act(move, btn) {
    if (this.busy) return;
    this.busy = true;
    if (btn) btn.disabled = true;
    try { await this.ctx.send(move); } catch { /* the error toast is shown by the shell */ }
    this.busy = false;
    if (btn && btn.isConnected) btn.disabled = false;
  }

  // ------------------------------------------------------------------ updates from the server
  async update(snap, events) {
    const first = !this.s;
    this.snap = snap;
    const prev = this.s;
    this.s = snap.state;
    if (first || !events.length) { this.renderAll(); if (first && this.s.dice) this.dice.set(this.s.dice, true); return; }
    this.prevState = prev;
    const { sound, fx } = this.kit;
    const my = this.my;
    for (const ev of events) {
      switch (ev.type) {
        case 'start': fx.banner('Let’s go!'); sound.play('win'); break;
        case 'roll': await this.dice.roll(ev.dice); break;
        case 'move': await this.animateMove(ev); break;
        case 'cash': fx.floatAt(this.chip(ev.seat), `+${this.money(ev.amount)}`, 'plus'); sound.play('coin'); break;
        case 'pay':
          fx.floatAt(this.chip(ev.from), `−${this.money(ev.amount)}`, 'minus');
          if (typeof ev.to === 'number') setTimeout(() => fx.floatAt(this.chip(ev.to), `+${this.money(ev.amount)}`, 'plus'), 250);
          sound.play(ev.from === my ? 'pay' : 'coin');
          await fx.sleep(350);
          break;
        case 'buy': this.stamp(ev.pos, ev.seat); sound.play('buy'); await fx.sleep(300); break;
        case 'card': await this.showCard(ev); break;
        case 'jail': fx.banner('Customs!', { color: '#FF5A4E' }); sound.play('jail'); fx.haptic(60); await fx.sleep(500); break;
        case 'free': sound.play('pop'); break;
        case 'debt': if (ev.seat === my) { fx.banner('Short on cash!', { color: '#FF5A4E' }); fx.haptic(80); } sound.play('bad'); break;
        case 'auction': fx.banner('Auction!'); sound.play('gavel'); break;
        case 'bid': fx.floatAt(this.chip(ev.seat), this.money(ev.amount), 'plus'); sound.play('tap'); break;
        case 'build': this.popCell(ev.pos); sound.play('build'); break;
        case 'sell': case 'mortgage': sound.play('pay'); break;
        case 'unmortgage': sound.play('coin'); break;
        case 'offer': if (ev.to === my) { fx.toast(`${this.s.players[ev.from].name} sent you a trade offer`); sound.play('turn'); this.tab = 'trades'; } break;
        case 'trade': fx.toast('🤝 Trade done!', 'good'); sound.play('buy'); break;
        case 'reject': if (ev.from === my) fx.toast(`${this.s.players[ev.to].name} turned down your offer`); break;
        case 'bankrupt': fx.banner('Bankrupt!', { color: '#FF5A4E' }); sound.play('bankrupt'); await fx.sleep(600); break;
        case 'jackpot': fx.confetti({ duration: 1500 }); sound.play('buy'); break;
        case 'turn':
          if (ev.seat === my) { this.renderAll(); fx.banner('Your turn!'); sound.play('turn'); fx.haptic([30, 60, 30]); }
          break;
        case 'win': this.renderAll(); fx.confetti(); sound.play('win'); fx.banner(`${this.s.players[ev.seat].name} wins!`); break;
      }
    }
    // a doubles roll gives the same player another go
    if (this.s.phase === 'roll' && this.s.turn === my && events.some(e => e.type === 'roll') && !events.some(e => e.type === 'turn')) {
      fx.toast('Doubles — roll again!', 'good');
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

  destroy() { this.ro.disconnect(); this.closeSheet?.(); }

  // ------------------------------------------------------------------ animations
  async animateMove(ev) {
    const t = this.tokensEl.querySelector(`[data-seat="${ev.seat}"]`);
    if (!t) return;
    const { sound, fx } = this.kit;
    const SZ = t.offsetWidth / 2;
    const at = pos => { const [x, y] = this.center(pos); return [x - SZ, y - SZ]; };
    t.classList.add('moving');
    if (ev.fly || ev.steps === 0) {
      const [x0, y0] = at(ev.from), [x1, y1] = at(ev.to);
      sound.play('whoosh');
      t.animate([
        { transform: `translate(${x0}px,${y0}px) scale(1)` },
        { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 40}px) scale(1.7)` },
        { transform: `translate(${x1}px,${y1}px) scale(1)` },
      ], { duration: 560, easing: 'cubic-bezier(.4,0,.2,1)' });
      t.style.transform = `translate(${x1}px,${y1}px)`;
      await fx.sleep(560);
    } else {
      const dir = Math.sign(ev.steps), n = Math.abs(ev.steps);
      const dur = n > 8 ? 95 : 120;
      let p = ev.from;
      for (let k = 1; k <= n; k++) {
        const [x0, y0] = at(p);
        p = (p + dir + 40) % 40;
        const [x1, y1] = at(p);
        t.animate([
          { transform: `translate(${x0}px,${y0}px) scale(1)` },
          { transform: `translate(${(x0 + x1) / 2}px,${(y0 + y1) / 2 - 13}px) scale(1.3)` },
          { transform: `translate(${x1}px,${y1}px) scale(1)` },
        ], { duration: dur, easing: 'ease-out' });
        t.style.transform = `translate(${x1}px,${y1}px)`;
        sound.play('step', k);
        if (p === 0 && k < n) this.popCell(0);
        await fx.sleep(dur);
      }
      sound.play('land');
    }
    t.classList.remove('moving');
    this.tokenPos[ev.seat] = ev.to;
    this.popCell(ev.to, true);
  }

  popCell(pos, soft = false) {
    const c = this.cells[pos];
    c.animate(soft ? [{ scale: 1 }, { scale: 1.12 }, { scale: 1 }] : [{ scale: 1 }, { scale: 1.35 }, { scale: .95 }, { scale: 1 }], { duration: soft ? 220 : 380, easing: 'ease-out' });
  }

  stamp(pos, seat) {
    const c = this.cells[pos];
    c.style.setProperty('--own', `var(--seat-${seat})`);
    c.classList.add('owned');
    this.popCell(pos);
  }

  showCard(ev) {
    const { sound, esc, fx } = this.kit;
    sound.play('card');
    const card = document.createElement('div');
    card.className = `ty-card deck-${ev.deck}`;
    card.innerHTML = `<div class="ty-card-in"><div class="ty-card-head">${ev.deck === 'trip' ? '🎲 Lucky Trip' : '💌 Postcard'}</div><p>${esc(ev.text)}</p><small>${esc(this.s.players[ev.seat]?.name || '')}</small></div>`;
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
    this.renderCells();
    this.renderTokens();
    this.renderCenter();
    this.renderPlayers();
    this.renderDock();
    this.renderTabs();
    this.renderPanel();
    this.sheetRefresh?.();
  }

  renderCells() {
    const s = this.s;
    this.cells.forEach((c, i) => {
      const pr = s.props[i];
      if (!pr) return;
      c.classList.toggle('owned', pr.owner !== null);
      c.classList.toggle('mortgaged', !!pr.mortgaged);
      if (pr.owner !== null) c.style.setProperty('--own', `var(--seat-${pr.owner})`); else c.style.removeProperty('--own');
      const h = c.querySelector('.houses');
      if (h) h.innerHTML = pr.houses === 5 ? '<i class="hotel"></i>' : '<i></i>'.repeat(pr.houses);
    });
    const here = this.s.pending ?? this.s.auction?.pos;
    this.cells.forEach((c, i) => c.classList.toggle('focus', i === here));
  }

  renderTokens() {
    const s = this.s;
    if (this.tokensEl.children.length !== s.players.length) {
      this.tokensEl.innerHTML = s.players.map((p, i) => `<div class="token" data-seat="${i}" style="--c:var(--seat-${i})">${this.kit.esc(p.avatar)}</div>`).join('');
    }
    s.players.forEach((p, i) => { this.tokenPos[i] = p.pos; });
    this.placeTokens();
  }

  placeTokens() {
    if (!this.s) return;
    const s = this.s;
    const groups = {};
    s.players.forEach((p, i) => { if (!p.bankrupt) (groups[p.pos] ||= []).push(i); });
    s.players.forEach((p, i) => {
      const t = this.tokensEl.querySelector(`[data-seat="${i}"]`);
      if (!t || t.classList.contains('moving')) return;
      t.classList.toggle('gone', p.bankrupt);
      t.classList.toggle('turn', i === s.turn && !s.over);
      t.classList.toggle('jailed', p.jail);
      const g = groups[p.pos] || [i];
      const k = g.indexOf(i);
      const [ox, oy] = g.length > 1 ? OFFS[k % 4] : [0, 0];
      const [x, y] = this.center(p.pos);
      const half = t.offsetWidth / 2 || 11;
      t.style.transform = `translate(${x - half + ox}px,${y - half + oy}px)`;
    });
  }

  renderCenter() {
    const s = this.s, my = this.my, { esc } = this.kit;
    let text;
    if (s.over) text = `🏆 ${esc(s.players[s.over.winner].name)} wins!`;
    else if (s.debts.length) text = `${esc(s.players[s.debts[0].from].name)} must pay`;
    else if (s.phase === 'auction') text = '🔨 Auction';
    else text = s.turn === my ? '<b>Your turn</b>' : `${esc(s.players[s.turn].avatar)} ${esc(s.players[s.turn].name)}`;
    const round = `Round ${s.round}${s.settings.maxRounds ? ` / ${s.settings.maxRounds}` : ''}`;
    this.statusEl.innerHTML = `<div>${text}</div><small>${round}${s.settings.targetWorth ? `, first to ${this.money(s.settings.targetWorth)}` : ''}</small>`;
    this.potEl.classList.toggle('hidden', !s.settings.jackpot);
    this.potEl.textContent = `🏖️ Jackpot ${this.money(s.pot)}`;
  }

  renderPlayers() {
    const s = this.s, { esc } = this.kit;
    if (!s) return;
    const online = new Set((this.snap?.room.online || []).map(n => n.toLowerCase()));
    const waiting = new Set(s.over ? [] : (s.debts.length ? s.debts.map(d => d.from) : s.phase === 'auction' && s.auction ? s.players.map((_, i) => i).filter(i => !s.players[i].bankrupt && !s.auction.passed.includes(i) && i !== s.auction.bidder) : [s.turn]));
    this.playersEl.style.setProperty('--n', s.players.length);
    if (this.playersEl.children.length !== s.players.length) {
      this.playersEl.innerHTML = s.players.map((p, i) => `<button class="chip" data-seat="${i}" style="--c:var(--seat-${i})">
        <span class="chip-av">${esc(p.avatar)}<i class="online hidden"></i></span>
        <span class="chip-txt"><b>${esc(p.name)}</b><span class="cash" data-cash="${p.cash}">${this.money(p.cash)}</span></span>
        <span class="chip-tags"></span></button>`).join('');
      this.playersEl.onclick = e => { const c = e.target.closest('.chip'); if (c) this.playerSheet(Number(c.dataset.seat)); };
    }
    s.players.forEach((p, i) => {
      const c = this.chip(i);
      c.classList.toggle('active', waiting.has(i));
      c.classList.toggle('broke', p.bankrupt);
      c.classList.toggle('me', i === this.my);
      c.querySelector('.online').classList.toggle('hidden', !online.has(p.name.toLowerCase()));
      c.querySelector('.chip-tags').innerHTML = (p.jail ? '<i title="In Customs">🛂</i>' : '') + (p.cards.length ? `<i title="Customs pass">🎫${p.cards.length > 1 ? p.cards.length : ''}</i>` : '') + (p.bankrupt ? '<i>💥</i>' : '');
      this.tweenCash(c.querySelector('.cash'), p.cash);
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

  propMini(pos) {
    const sp = BOARD[pos], col = GROUPS[sp.group].color;
    return `<div class="mini" style="--g:${col}"><span class="mini-fl">${sp.flag}</span><div><b>${sp.name}</b><small>${this.money(sp.price)}${sp.type === 'city' ? `, rent from ${this.money(sp.rent[0])}` : sp.type === 'airport' ? ', airport' : ', utility'}</small></div></div>`;
  }

  renderDock() {
    const s = this.s, my = this.my, { esc } = this.kit;
    const me = s.players[my];
    const name = i => esc(s.players[i].name);
    let h = '';
    if (s.over) {
      const reason = { last: 'Last tycoon standing.', target: `First to reach ${this.money(s.settings.targetWorth)}.`, rounds: 'Richest after the final round.' }[s.over.reason];
      h = `<div class="card dock-card win"><div class="win-head">🏆 ${name(s.over.winner)} wins!</div><div class="hint">${reason}</div>
        <ol class="ranking">${s.over.ranking.map(r => `<li><span>${esc(s.players[r.seat].avatar)} ${name(r.seat)}</span><b>${r.bankrupt ? 'bankrupt' : this.money(r.worth)}</b></li>`).join('')}</ol>
        <div class="row">${my >= 0 ? '<button class="btn primary" data-rematch>Play again</button>' : ''}<button class="btn" data-lobby>Back to lobby</button></div></div>`;
    } else if (my >= 0 && s.debts.some(d => d.from === my)) {
      const d = s.debts.find(x => x.from === my);
      const to = typeof d.to === 'number' ? name(d.to) : 'the bank';
      h = `<div class="card dock-card alert"><b>You owe ${this.money(d.amount)} to ${to}</b><div class="hint">You have ${this.money(me.cash)}. Sell houses or mortgage cities below — it’s paid automatically once you have enough.</div>
        <div class="row"><button class="btn primary" data-goto-cities>Raise cash</button><button class="btn danger" data-bankrupt>Go bankrupt</button></div></div>`;
    } else if (s.debts.length) {
      const d = s.debts[0];
      h = `<div class="card dock-card wait">⏳ Waiting for ${name(d.from)} to pay ${this.money(d.amount)}…</div>`;
    } else if (s.phase === 'auction' && s.auction) {
      const a = s.auction;
      const inIt = my >= 0 && !me.bankrupt && !a.passed.includes(my);
      const leader = a.bidder !== null ? `${esc(s.players[a.bidder].avatar)} ${name(a.bidder)}` : 'No bids yet';
      const left = s.players.map((p, i) => i).filter(i => !s.players[i].bankrupt && !a.passed.includes(i) && i !== a.bidder);
      let controls;
      if (!inIt) controls = `<div class="hint">${my >= 0 ? 'You dropped out.' : 'Watching the auction.'} Waiting for ${left.map(name).join(', ') || '…'}.</div>`;
      else if (a.bidder === my) controls = `<div class="hint">You’re the highest bidder. Waiting for ${left.map(name).join(', ')}.</div>`;
      else controls = `<div class="bid-row">${[10, 50, 100].map(x => { const v = a.bid + x; return `<button class="btn small primary" data-bid="${v}" ${v > me.cash ? 'disabled' : ''}>${this.money(v)}</button>`; }).join('')}</div>
        <button class="btn block" data-pass style="margin-top:8px">Drop out</button>`;
      h = `<div class="card dock-card">${this.propMini(a.pos)}<div class="auction-bid"><span>Top bid</span><b>${this.money(a.bid)}</b><span>${leader}</span></div>${controls}</div>`;
    } else if (s.turn === my) {
      if (s.phase === 'roll') {
        if (me.jail) {
          h = `<div class="card dock-card"><b>🛂 You’re in Customs</b><div class="hint">Roll doubles to get out (try ${me.jailTurns + 1} of 3), or pay to leave now.</div>
            <div class="row" style="margin-top:8px"><button class="btn primary" data-move="roll">🎲 Roll</button><button class="btn" data-move="payJail" ${me.cash < JAIL_FINE ? 'disabled' : ''}>Pay ${this.money(JAIL_FINE)}</button>${me.cards.length ? '<button class="btn sky" data-move="useCard">Use pass</button>' : ''}</div></div>`;
        } else {
          h = `<button class="btn primary big block roll-btn" data-move="roll">🎲 ${s.doubles ? 'Roll again' : 'Roll the dice'}</button>`;
        }
      } else if (s.phase === 'buy') {
        const sp = BOARD[s.pending];
        h = `<div class="card dock-card">${this.propMini(s.pending)}
          <div class="row" style="margin-top:10px"><button class="btn go" data-move="buy" ${me.cash < sp.price ? 'disabled' : ''}>Buy for ${this.money(sp.price)}</button><button class="btn" data-move="decline">${s.settings.auctions ? 'Auction it' : 'Skip'}</button></div>
          ${me.cash < sp.price ? '<div class="hint">Not enough cash — mortgage something below to afford it.</div>' : ''}</div>`;
      } else if (s.phase === 'end') {
        h = `<button class="btn primary big block" data-move="endTurn">End turn</button><div class="hint dock-hint">Build houses or make a trade first if you like.</div>`;
      }
    } else {
      const cur = s.turn;
      const what = s.phase === 'buy' ? `is deciding on ${BOARD[s.pending].name}` : s.phase === 'end' ? 'is finishing their turn' : 'is about to roll';
      h = `<div class="card dock-card wait"><span class="wait-av">${esc(s.players[cur].avatar)}</span><span><b>${name(cur)}</b> ${what}…</span></div>`;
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
    if (b.hasAttribute('data-goto-cities')) { this.tab = 'cities'; this.renderPanel(); this.renderTabs(); this.panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (b.hasAttribute('data-bankrupt')) {
      return this.kit.fx.confirmSheet('Go bankrupt?', 'You’re out of the game and your cities go to whoever you owe.', { yes: 'Go bankrupt', danger: true })
        .then(ok => ok && this.act({ type: 'bankrupt' }));
    }
    if (b.hasAttribute('data-rematch')) return this.ctx.raw({ t: 'rematch' });
    if (b.hasAttribute('data-lobby')) location.hash = '#/';
  }

  renderTabs() {
    const s = this.s, my = this.my;
    const incoming = s.offers.filter(o => o.to === my).length;
    this.root.querySelectorAll('.ty-tabs [data-tab]').forEach(b => {
      b.setAttribute('aria-selected', b.dataset.tab === this.tab);
      if (b.dataset.tab === 'trades') b.innerHTML = `Trades${incoming ? ` <span class="badge">${incoming}</span>` : ''}`;
      if (b.dataset.tab === 'cities') b.textContent = my >= 0 ? 'My cities' : 'Cities';
    });
  }

  // ------------------------------------------------------------------ panel tabs
  renderPanel() {
    if (!this.s) return;
    this.renderTabs();
    if (this.tab === 'log') return this.renderLog();
    if (this.tab === 'trades') return this.renderTrades();
    return this.renderCities();
  }

  renderLog() {
    const { esc } = this.kit;
    this.panel.innerHTML = `<div class="card log">${this.s.log.slice().reverse().slice(0, 40).map(l => `<p>${esc(l)}</p>`).join('')}</div>`;
  }

  houseIcons(pr) { return pr.houses === 5 ? '<span class="hicons">🏨</span>' : pr.houses ? `<span class="hicons">${'🏠'.repeat(pr.houses)}</span>` : ''; }

  renderCities() {
    const s = this.s, my = this.my, { esc } = this.kit;
    if (my < 0) {
      const rows = s.players.map((p, i) => {
        const owned = Object.keys(s.props).filter(k => s.props[k].owner === i).map(Number);
        return `<div class="card owner-card"><b>${esc(p.avatar)} ${esc(p.name)}</b> <span class="hint">worth ${this.money(worth(s, i))}</span>
          <div class="flags">${owned.map(pos => `<button class="flag-chip" data-prop="${pos}" style="--g:${GROUPS[BOARD[pos].group].color}">${BOARD[pos].flag} ${BOARD[pos].short}</button>`).join('') || '<span class="hint">No cities yet</span>'}</div></div>`;
      }).join('');
      this.panel.innerHTML = `<div class="stack">${rows}</div>`;
      return;
    }
    const owned = Object.keys(s.props).map(Number).filter(p => s.props[p].owner === my);
    if (!owned.length) { this.panel.innerHTML = '<div class="empty">You don’t own any cities yet. Land on one and buy it!</div>'; return; }
    const groups = GROUP_ORDER.map(g => ({ g, list: owned.filter(p => BOARD[p].group === g) })).filter(x => x.list.length);
    this.panel.innerHTML = `<div class="stack">${groups.map(({ g, list }) => {
      const total = groupOf(list[0]).length, full = ownsGroup(s, my, g);
      return `<div class="card set-card" style="--g:${GROUPS[g].color}">
        <div class="set-head"><span class="set-dot"></span><b>${g === 'airport' ? 'Airports' : g === 'utility' ? 'Utilities' : full ? 'Full set!' : 'Colour set'}</b><span class="hint">${list.length}/${total}${GROUPS[g].house ? `, houses ${this.money(GROUPS[g].house)}` : ''}</span></div>
        ${list.map(pos => this.cityRow(pos)).join('')}</div>`;
    }).join('')}</div>`;
  }

  cityRow(pos) {
    const s = this.s, my = this.my, sp = BOARD[pos], pr = s.props[pos];
    const rent = pr.mortgaged ? 'mortgaged' : sp.type === 'utility' ? (s.props[pos] && Object.keys(s.props).filter(k => BOARD[k].type === 'utility' && s.props[k].owner === my).length === 2 ? '10× dice' : '4× dice') : `rent ${this.money(rentFor(s, pos))}`;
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

  onPanel(e) {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.prop) return this.propertySheet(Number(d.prop));
    if (d.build) return this.act({ type: 'build', pos: Number(d.build) }, b);
    if (d.sell) return this.act({ type: 'sell', pos: Number(d.sell) }, b);
    if (d.mortgage) return this.act({ type: 'mortgage', pos: Number(d.mortgage) }, b);
    if (d.unmortgage) return this.act({ type: 'unmortgage', pos: Number(d.unmortgage) }, b);
    if (d.accept) return this.act({ type: 'acceptOffer', id: Number(d.accept) }, b);
    if (d.reject) return this.act({ type: 'rejectOffer', id: Number(d.reject) }, b);
    if (d.cancel) return this.act({ type: 'cancelOffer', id: Number(d.cancel) }, b);
    if (b.hasAttribute('data-new-offer')) return this.tradeSheet();
  }

  // ------------------------------------------------------------------ trades
  sideText(x) {
    const parts = x.props.map(p => `<span class="flag-chip" style="--g:${GROUPS[BOARD[p].group].color}">${BOARD[p].flag} ${BOARD[p].short}</span>`);
    if (x.cash) parts.push(`<span class="flag-chip cashy">${this.money(x.cash)}</span>`);
    if (x.cards) parts.push(`<span class="flag-chip">🎫×${x.cards}</span>`);
    return parts.join('') || '<span class="hint">nothing</span>';
  }

  renderTrades() {
    const s = this.s, my = this.my, { esc } = this.kit;
    const name = i => esc(s.players[i].name);
    const offers = s.offers.slice().sort((a, b) => (b.to === my) - (a.to === my));
    const canOffer = my >= 0 && !s.players[my].bankrupt && !s.over;
    this.panel.innerHTML = `<div class="stack">
      ${canOffer ? '<button class="btn sky block" data-new-offer>🤝 Make a trade offer</button>' : ''}
      ${offers.length ? offers.map(o => `<div class="card offer ${o.to === my ? 'for-me' : ''}">
        <div class="offer-head">${esc(s.players[o.from].avatar)} <b>${name(o.from)}</b> → ${esc(s.players[o.to].avatar)} <b>${name(o.to)}</b></div>
        <div class="offer-side"><small>${o.from === my ? 'You give' : `${name(o.from)} gives`}</small><div class="flags">${this.sideText(o.give)}</div></div>
        <div class="offer-side"><small>${o.to === my ? 'You give' : `${name(o.to)} gives`}</small><div class="flags">${this.sideText(o.get)}</div></div>
        ${o.to === my ? `<div class="row"><button class="btn go small" data-accept="${o.id}">Accept</button><button class="btn small" data-reject="${o.id}">Decline</button></div>` : ''}
        ${o.from === my ? `<button class="btn small" data-cancel="${o.id}">Withdraw offer</button>` : ''}
      </div>`).join('') : '<div class="empty">No open offers.</div>'}</div>`;
  }

  tradeSheet() {
    const s = this.s, my = this.my, { esc, sheet, sound } = this.kit;
    const others = s.players.map((p, i) => i).filter(i => i !== my && !s.players[i].bankrupt);
    if (!others.length) return;
    let to = others[0];
    const give = { props: new Set(), cash: 0, cards: 0 }, get = { props: new Set(), cash: 0, cards: 0 };
    const tradeableBy = seat => Object.keys(s.props).map(Number).filter(p => s.props[p].owner === seat && !(BOARD[p].type === 'city' && groupOf(p).some(q => s.props[q].houses > 0)));
    const sh = sheet('<h2>Trade offer</h2><div data-t></div>');
    const body = sh.body.querySelector('[data-t]');
    const sideHTML = (seat, x, key) => {
      const p = s.players[seat];
      const props = tradeableBy(seat);
      return `<div class="trade-side"><div class="trade-title">${key === 'give' ? 'You give' : `${esc(p.name)} gives`} <span class="hint">has ${this.money(p.cash)}</span></div>
        <div class="flags">${props.map(pos => `<button class="flag-chip pick" data-side="${key}" data-p="${pos}" aria-pressed="${x.props.has(pos)}" style="--g:${GROUPS[BOARD[pos].group].color}">${BOARD[pos].flag} ${BOARD[pos].short}${s.props[pos].mortgaged ? ' 💤' : ''}</button>`).join('') || '<span class="hint">No tradeable cities</span>'}</div>
        <div class="cash-row"><span>Cash</span><button class="btn small" data-side="${key}" data-cash="-50">−50</button><input class="input cash-in" inputmode="numeric" data-side="${key}" value="${x.cash}"><button class="btn small" data-side="${key}" data-cash="50">+50</button></div>
        ${p.cards.length ? `<label class="cash-row"><span>Customs passes</span><input type="checkbox" data-side="${key}" data-cards ${x.cards ? 'checked' : ''}></label>` : ''}</div>`;
    };
    const draw = () => {
      body.innerHTML = `<div class="trade-who">${others.map(i => `<button class="who" data-to="${i}" aria-pressed="${i === to}" style="--c:var(--seat-${i})"><span>${esc(s.players[i].avatar)}</span>${esc(s.players[i].name)}</button>`).join('')}</div>
        ${sideHTML(my, give, 'give')}${sideHTML(to, get, 'get')}
        <button class="btn primary big block" data-send>Send offer</button>`;
    };
    draw();
    body.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      const x = b.dataset.side === 'give' ? give : get;
      if (b.dataset.to) { to = Number(b.dataset.to); get.props.clear(); get.cash = 0; get.cards = 0; sound.play('tap'); return draw(); }
      if (b.dataset.p) { const p = Number(b.dataset.p); x.props.has(p) ? x.props.delete(p) : x.props.add(p); sound.play('tap'); b.setAttribute('aria-pressed', x.props.has(p)); return; }
      if (b.dataset.cash) {
        const owner = b.dataset.side === 'give' ? my : to;
        x.cash = Math.max(0, Math.min(s.players[owner].cash, x.cash + Number(b.dataset.cash)));
        b.parentElement.querySelector('input').value = x.cash; sound.play('tap'); return;
      }
      if (b.hasAttribute('data-send')) {
        const pack = x2 => ({ props: [...x2.props], cash: x2.cash, cards: x2.cards });
        b.disabled = true;
        this.ctx.send({ type: 'offer', to, give: pack(give), get: pack(get) })
          .then(() => { sh.close(); this.tab = 'trades'; this.renderPanel(); this.kit.fx.toast('Offer sent', 'good'); })
          .catch(() => { b.disabled = false; });
      }
    };
    body.oninput = e => {
      const i = e.target;
      const x = i.dataset.side === 'give' ? give : get;
      if (i.classList.contains('cash-in')) x.cash = Math.max(0, Math.floor(Number(i.value.replace(/\D/g, '')) || 0));
      if (i.hasAttribute('data-cards')) x.cards = i.checked ? s.players[i.dataset.side === 'give' ? my : to].cards.length : 0;
    };
  }

  // ------------------------------------------------------------------ sheets
  propertySheet(pos) {
    const { sheet } = this.kit;
    const sh = sheet('<div data-p></div>', { onClose: () => { this.sheetRefresh = null; this.closeSheet = null; } });
    const el = sh.body.querySelector('[data-p]');
    const draw = () => { el.innerHTML = this.propertyHTML(pos); };
    draw();
    this.sheetRefresh = draw; this.closeSheet = sh.close;
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      const d = b.dataset;
      if (d.build) this.act({ type: 'build', pos }, b);
      if (d.sell) this.act({ type: 'sell', pos }, b);
      if (d.mortgage) this.act({ type: 'mortgage', pos }, b);
      if (d.unmortgage) this.act({ type: 'unmortgage', pos }, b);
    };
  }

  propertyHTML(pos) {
    const s = this.s, sp = BOARD[pos], my = this.my, { esc } = this.kit;
    const info = {
      go: `Collect ${this.money(s.settings.goSalary)} every time you pass.`,
      jail: `Just visiting, unless you were sent here. To leave: roll doubles, pay ${this.money(JAIL_FINE)}, or use a Customs pass.`,
      beach: s.settings.jackpot ? `Free rest stop. Land here to take the jackpot: ${this.money(s.pot)}.` : 'Free rest stop. Nothing happens here.',
      gotojail: 'Go straight to Customs. You don’t collect your salary.',
      tax: `Pay ${this.money(sp.amount || 0)}.`,
      trip: 'Draw a Lucky Trip card.',
      post: 'Draw a Postcard.',
    };
    if (!OWNABLE.has(sp.type)) return `<div class="prop-head plain"><span class="prop-fl">${sp.flag}</span><h2>${sp.name}</h2></div><p class="muted">${info[sp.type] || ''}</p>`;
    const pr = s.props[pos], col = GROUPS[sp.group].color;
    const owner = pr.owner !== null ? s.players[pr.owner] : null;
    let table = '';
    if (sp.type === 'city') {
      const full = pr.owner !== null && ownsGroup(s, pr.owner, sp.group);
      const rows = [['Rent', sp.rent[0], pr.houses === 0 && !full], ['With the full set', sp.rent[0] * 2, pr.houses === 0 && full],
        ...[1, 2, 3, 4].map(n => [`${n} house${n > 1 ? 's' : ''}`, sp.rent[n], pr.houses === n]), ['Hotel', sp.rent[5], pr.houses === 5]];
      table = rows.map(([l, v, on]) => `<tr class="${on && owner ? 'on' : ''}"><td>${l}</td><td>${this.money(v)}</td></tr>`).join('')
        + `<tr class="sep"><td>Each house</td><td>${this.money(GROUPS[sp.group].house)}</td></tr>`;
    } else if (sp.type === 'airport') {
      const n = pr.owner !== null ? Object.keys(s.props).filter(k => BOARD[k].type === 'airport' && s.props[k].owner === pr.owner).length : 0;
      table = [1, 2, 3, 4].map(k => `<tr class="${k === n ? 'on' : ''}"><td>Owner has ${k} airport${k > 1 ? 's' : ''}</td><td>${this.money(AIRPORT_RENT[k])}</td></tr>`).join('');
    } else {
      table = '<tr><td>Owner has 1 utility</td><td>4× dice</td></tr><tr><td>Owner has both</td><td>10× dice</td></tr>';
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
      <div class="prop-owner">${owner ? `Owned by ${esc(owner.avatar)} <b>${esc(owner.name)}</b>${pr.mortgaged ? ' — mortgaged, no rent' : ''}` : `For sale: <b>${this.money(sp.price)}</b>`} ${this.houseIcons(pr)}</div>
      <table class="rent">${table}</table>${actions}`;
  }

  playerSheet(seat) {
    const s = this.s, p = s.players[seat], { esc, sheet } = this.kit;
    const owned = Object.keys(s.props).map(Number).filter(k => s.props[k].owner === seat);
    const sh = sheet(`<div class="prop-head plain"><span class="prop-fl">${esc(p.avatar)}</span><h2>${esc(p.name)}</h2></div>
      <div class="pstats"><div><small>Cash</small><b>${this.money(p.cash)}</b></div><div><small>Net worth</small><b>${this.money(worth(s, seat))}</b></div><div><small>Cities</small><b>${owned.length}</b></div></div>
      <div class="flags" style="margin-top:12px">${owned.map(pos => `<button class="flag-chip" data-prop="${pos}" style="--g:${GROUPS[BOARD[pos].group].color}">${BOARD[pos].flag} ${BOARD[pos].short}${s.props[pos].houses ? ` ${s.props[pos].houses === 5 ? '🏨' : '🏠' + s.props[pos].houses}` : ''}</button>`).join('') || '<span class="hint">No cities yet.</span>'}</div>
      ${p.jail ? '<p>🛂 In Customs.</p>' : ''}${p.cards.length ? `<p>🎫 ${p.cards.length} Customs pass${p.cards.length > 1 ? 'es' : ''}.</p>` : ''}`);
    sh.body.onclick = e => { const b = e.target.closest('[data-prop]'); if (b) { sh.close(); this.propertySheet(Number(b.dataset.prop)); } };
  }

  helpSheet() {
    this.kit.sheet(`<h2>How to play</h2><div class="help">
      <p><b>Goal:</b> be the richest. Depending on the table settings you win by being the last one not bankrupt, by reaching the target net worth, or by being richest when the last round ends.</p>
      <p><b>Your turn:</b> roll, move, and deal with where you land. Doubles let you roll again; three doubles in a row send you to Customs.</p>
      <p><b>Cities, airports, utilities:</b> buy them when you land on them. Skip and (if auctions are on) everyone can bid. Others pay you rent when they land on yours.</p>
      <p><b>Colour sets:</b> own every city of one colour to double the rent and to build houses (build evenly), then a hotel.</p>
      <p><b>Short on cash?</b> Sell houses (half price back) or mortgage cities (half the price; they earn no rent until you pay it back plus 10%). Debts are paid automatically once you have enough. If you can’t pay, you go bankrupt.</p>
      <p><b>Trades:</b> offer cities, cash and Customs passes to anyone, any time. Cities with houses on their set can’t be traded until the houses are sold.</p>
      <p><b>Customs:</b> roll doubles to leave (3 tries), pay $50, or use a pass.</p>
      <p>Tap any space on the board to see its details. The game waits for whoever has to move — close the app and come back any time.</p></div>`);
  }
}
