// Texas Hold'em — table UI (built on the shared CardTable).
import { CardTable } from '../core/cardtable.js';
import { bestHand, CATEGORY } from './rules.js';

export function mount(root, ctx) { return new PokerUI(root, ctx); }
const STREET = { preflop: 'Pre-flop', flop: 'Flop', turn: 'Turn', river: 'River' };

class PokerUI extends CardTable {
  constructor(root, ctx) { super(root, ctx, { name: 'Texas Hold’em', tabs: ['Chips', 'Log'] }); this.acts = {}; this.raiseOpen = false; }

  get myTurn() { const s = this.s; return s && !s.over && s.phase === 'bet' && s.turn === this.my; }
  turnSeats(s) { return s.phase === 'bet' && !s.over ? [s.turn] : []; }
  handCards(s) { const p = s.players[this.my]; return p && !p.out ? p.hole.filter(Boolean) : []; }
  handClass() { return this.s.players[this.my]?.folded ? 'dim' : ''; }

  oppBadge(p, i, s) {
    if (p.out) return 'out';
    const d = i === s.dealer ? '<span class="dealer">D</span> ' : '';
    return `${d}<b>${p.chips}</b>${this.acts[i] ? ` <span class="act">${this.kit.esc(this.acts[i])}</span>` : ''}`;
  }
  oppCards(p, i, s) {
    if (p.out || (p.folded && !p.shown)) return p.bet ? `<span class="bet-chip">${p.bet}</span>` : '';
    const cards = p.hole.length ? p.hole.map(c => this.card(c)).join('') : '';
    const bet = p.bet ? `<span class="bet-chip">${p.bet}</span>` : '';
    return cards + bet;
  }
  meBadge(p, i, s) {
    if (p.out) return 'out of chips';
    const hand = p.hole.length && s.board.length >= 3 && !p.folded ? `${CATEGORY[bestHand([...p.hole, ...s.board]).cat]}&nbsp; ` : '';
    const d = i === s.dealer ? '<span class="dealer">D</span> ' : '';
    return `${d}${hand}chips <b>${p.chips}</b>${p.bet ? `&nbsp; bet <b>${p.bet}</b>` : ''}`;
  }

  async update(snap, events) {
    const wasMine = this.myTurn;
    if (events.some(e => e.type === 'deal' || e.type === 'board')) this.acts = {};
    await super.update(snap, events);
    if (!wasMine && this.myTurn && events.length) { this.kit.sound.play('turn'); this.kit.fx.haptic(25); }
    if (!this.myTurn) this.raiseOpen = false;
  }

  renderCenter(s) {
    const slots = Array.from({ length: 5 }, (_, k) => s.board[k] ? this.card(s.board[k]) : '<div class="pc slot"></div>').join('');
    const best = new Set(s.lastHand && s.phase !== 'bet' ? this.winningCards(s) : []);
    this.center.innerHTML = `<div class="board">${slots}</div><div class="pot" data-pot>🪙 Pot <b>${s.pot}</b></div>`;
    if (best.size) this.center.querySelectorAll('.board .pc[data-c]').forEach(el => el.classList.toggle('meld', best.has(el.dataset.c)));
    const nm = i => s.players[i].name;
    this.statusEl.textContent = s.over ? `🏆 ${nm(s.over.winner)} wins!` : s.phase === 'handEnd' ? `Hand ${s.handNo} done`
      : `${STREET[s.street]}, blinds ${s.bb / 2}/${s.bb}`;
  }
  winningCards(s) {
    const r = s.lastHand.results[0];
    if (!r || r.cat === undefined) return [];
    const w = s.players[r.winners[0]];
    return w.hole[0] ? bestHand([...w.hole, ...s.board]).cards : [];
  }

  renderDock(s) {
    const { esc } = this.kit;
    if (s.over) { this.dock.innerHTML = this.winHTML(s, s.over.ranking.map(r => ({ seat: r.seat, text: r.out ? 'out' : `${r.chips} chips` }))); return; }
    if (s.phase === 'handEnd') {
      const res = s.lastHand.results.map(r => `<div class="reveal-row"><div class="rv-who">${r.winners.map(i => `${esc(s.players[i].avatar)} ${this.name(i)}`).join(' & ')}
        <span class="delta">+${r.amount}</span></div><div class="hint">${r.cat === undefined ? 'everyone else folded' : CATEGORY[r.cat]}${s.lastHand.results.length > 1 ? (r.main ? ', main pot' : ', side pot') : ''}</div></div>`).join('');
      const shown = s.players.map((p, i) => p.shown && i !== this.my ? `<div class="reveal-row"><div class="rv-who">${esc(p.avatar)} ${this.name(i)}<span class="hint" style="margin-left:auto">${CATEGORY[p.shown.cat]}</span></div><div class="cards">${p.shown.cards.map(c => this.card(c)).join('')}</div></div>` : '').join('');
      const canNext = this.my >= 0 && !s.players[this.my].out;
      this.dock.innerHTML = `<div class="card dock-card"><div class="reveal-list">${res}${shown}</div>${canNext ? '<button class="btn primary block" data-next>Next hand</button>' : '<div class="hint">Waiting for the next hand…</div>'}</div>`;
      return;
    }
    if (!this.myTurn) {
      const t = s.players[s.turn];
      const mine = this.my >= 0 && s.players[this.my].folded && !s.players[this.my].out ? '<div class="dock-hint">You folded this hand.</div>' : '';
      this.dock.innerHTML = `<div class="card dock-card wait"><span style="font-size:26px">${esc(t?.avatar || '')}</span><span><b>${this.name(s.turn)}</b> is thinking…</span></div>${mine}`;
      return;
    }
    const me = s.players[this.my];
    const toCall = s.currentBet - me.bet, max = me.bet + me.chips;
    const minTo = Math.min(max, s.currentBet + s.minRaise);
    const canRaise = max > s.currentBet;
    if (this.raiseOpen && canRaise) {
      const v = Math.min(max, Math.max(minTo, this.raiseTo || minTo));
      const pot = s.pot + toCall;
      const preset = (label, to) => `<button class="btn small" data-preset="${Math.min(max, Math.max(minTo, Math.round(to)))}">${label}</button>`;
      this.dock.innerHTML = `<div class="card dock-card raise">
        <div class="raise-head"><span>${toCall ? 'Raise' : 'Bet'} to</span><b data-raiseval>${v}</b></div>
        <input type="range" class="raise-slider" min="${minTo}" max="${max}" step="${Math.max(1, Math.floor(s.bb / 2))}" value="${v}" aria-label="Amount">
        <div class="bid-row">${preset('Min', minTo)}${preset('½ pot', s.currentBet + pot / 2)}${preset('Pot', s.currentBet + pot)}${preset('All in', max)}</div>
        <div class="row" style="margin-top:10px"><button class="btn" data-cancel>Back</button><button class="btn primary" data-raise>${v === max ? 'All in' : `${toCall ? 'Raise' : 'Bet'} ${v}`}</button></div></div>`;
      const slider = this.dock.querySelector('.raise-slider');
      slider.oninput = () => { this.raiseTo = Number(slider.value); this.dock.querySelector('[data-raiseval]').textContent = slider.value; this.dock.querySelector('[data-raise]').textContent = Number(slider.value) === max ? 'All in' : `${toCall ? 'Raise' : 'Bet'} ${slider.value}`; };
      return;
    }
    this.dock.innerHTML = `<div class="poker-actions">
      <button class="btn danger" data-fold>Fold</button>
      ${toCall ? `<button class="btn go" data-call>${toCall >= me.chips ? `All in ${me.chips}` : `Call ${toCall}`}</button>` : '<button class="btn go" data-check>Check</button>'}
      ${canRaise ? `<button class="btn primary" data-openraise>${toCall ? 'Raise' : 'Bet'}</button>` : ''}</div>`;
  }

  onDock(b) {
    if (this.commonDock(b)) return;
    const d = b.dataset;
    if (b.hasAttribute('data-next')) return this.act({ type: 'next' }, b);
    if (b.hasAttribute('data-fold')) return this.act({ type: 'fold' }, b);
    if (b.hasAttribute('data-check')) return this.act({ type: 'check' }, b);
    if (b.hasAttribute('data-call')) return this.act({ type: 'call' }, b);
    if (b.hasAttribute('data-openraise')) { this.raiseOpen = true; this.raiseTo = 0; this.kit.sound.play('tap'); return this.renderDock(this.s); }
    if (b.hasAttribute('data-cancel')) { this.raiseOpen = false; return this.renderDock(this.s); }
    if (d.preset) { this.raiseTo = Number(d.preset); this.kit.sound.play('tap'); return this.renderDock(this.s); }
    if (b.hasAttribute('data-raise')) {
      const v = Number(this.dock.querySelector('.raise-slider').value);
      this.raiseOpen = false;
      return this.act({ type: 'raise', to: v }, b);
    }
  }

  async playEvent(ev, s) {
    const { sound, fx } = this.kit;
    const pot = this.center.querySelector('[data-pot]');
    switch (ev.type) {
      case 'deal': {
        sound.play('card');
        const seats = s.players.map((p, i) => i).filter(i => !s.players[i].out);
        await Promise.all(seats.map((i, k) => this.fly(pot, this.oppEl(i), null, { duration: 360, delay: k * 80 })));
        break;
      }
      case 'board': {
        sound.play('card');
        const slots = this.center.querySelectorAll('.board .slot');
        await Promise.all(ev.cards.map((c, k) => this.fly(pot, slots[k] || pot, c, { duration: 380, delay: k * 120 })));
        break;
      }
      case 'act': {
        const label = { fold: 'Fold', check: 'Check', call: `Call ${ev.amount}`, raise: `Raise ${ev.amount}`, bet: `Bet ${ev.amount}`, allin: 'All in!' }[ev.act];
        this.acts[ev.seat] = label;
        fx.floatAt(this.oppEl(ev.seat), label, ev.act === 'fold' ? 'minus' : 'plus');
        sound.play(ev.act === 'fold' ? 'tap' : ev.act === 'check' ? 'pop' : 'coin');
        if (ev.act === 'allin') { fx.banner('All in!'); await fx.sleep(400); }
        break;
      }
      case 'showdown': sound.play('card'); fx.banner('Showdown!'); await fx.sleep(600); break;
      case 'win':
        for (const w of ev.seats) fx.floatAt(this.oppEl(w), `+${ev.amount}`, 'plus');
        sound.play(ev.seats.includes(this.my) ? 'buy' : 'coin');
        if (ev.seats.includes(this.my)) fx.haptic(40);
        await fx.sleep(500);
        break;
      case 'bust': fx.toast(`${s.players[ev.seat].name} is out of chips`); sound.play('bankrupt'); break;
      case 'blindsUp': fx.toast(`Blinds go up: ${ev.bb / 2} / ${ev.bb}`); break;
      case 'gameover': fx.confetti(); sound.play('win'); fx.banner(`${s.players[ev.seat].name} wins!`); break;
    }
  }

  scoresHTML(s) {
    const { esc } = this.kit;
    const rows = s.players.map((p, i) => ({ p, i })).sort((a, b) => b.p.chips - a.p.chips)
      .map(({ p, i }) => `<tr><td style="text-align:left">${esc(p.avatar)} ${this.name(i)}</td><td class="${p.out ? 'out' : ''}">${p.chips}</td></tr>`).join('');
    return `<div class="card"><table class="score-table"><tr><th style="text-align:left">Player</th><th>Chips</th></tr>${rows}</table>
      <div class="hint" style="margin-top:8px">Hand ${s.handNo}${s.settings.maxHands ? ` of ${s.settings.maxHands}` : ''}. Blinds ${s.bb / 2}/${s.bb}${s.settings.blindUp ? `, doubling every ${s.settings.blindUp} hands` : ''}.</div></div>`;
  }

  helpHTML() {
    return `<p><b>Goal:</b> win everyone’s chips. Each player gets 2 private cards; 5 shared cards come out in three steps (flop, turn, river).</p>
      <p><b>On your turn:</b> fold (give up the hand), check (if nobody bet), call (match the bet), or bet/raise.</p>
      <p><b>Best hand wins</b> using any 5 of your 2 + the 5 shared cards. From best to worst: straight flush, four of a kind, full house, flush, straight, three of a kind, two pair, pair, high card.</p>
      <p><b>Blinds:</b> the two players after the dealer (D) put in small forced bets so there’s always something to play for.</p>
      <p>If someone goes all in, they can only win what they matched; the rest goes to side pots.</p>`;
  }
}
