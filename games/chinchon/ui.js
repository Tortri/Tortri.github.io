// Chinchón — table UI (built on the shared CardTable). Your hand groups itself into combinations.
import { CardTable } from '../core/cardtable.js';
import { bestMelds, arrangeMeld, canCloseWith, cardPoints } from './rules.js';
import { rankOf, suitOf, isJoker } from '../shared/cards.js';

export function mount(root, ctx) { return new ChinchonUI(root, ctx); }
const SUITS = 'OCEB';
const sortLoose = h => h.slice().sort((a, b) => (isJoker(a) - isJoker(b)) || SUITS.indexOf(suitOf(a)) - SUITS.indexOf(suitOf(b)) || rankOf(a) - rankOf(b));

class ChinchonUI extends CardTable {
  constructor(root, ctx) { super(root, ctx, { name: 'Chinchón', tabs: ['Scores', 'Log'] }); this.groupStart = new Set(); this.inMeld = new Set(); }

  get myTurn() { const s = this.s; return s && !s.over && (s.phase === 'draw' || s.phase === 'discard') && s.turn === this.my; }

  handCards(s) {
    const hand = s.players[this.my]?.hand || [];
    this.groupStart = new Set(); this.inMeld = new Set();
    if (!hand.length) return [];
    const b = bestMelds(hand, s.settings.deck);
    const out = [];
    for (const m of b.melds) { const a = arrangeMeld(m, s.settings.deck); this.groupStart.add(a[0]); a.forEach(c => this.inMeld.add(c)); out.push(...a); }
    const loose = sortLoose(b.loose);
    if (loose.length && out.length) this.groupStart.add(loose[0]);
    const all = [...out, ...loose];
    this.firstCard = all[0];
    return all;
  }
  handClass(c) { return `${this.inMeld.has(c) ? 'meld' : ''} ${this.groupStart.has(c) && c !== this.firstCard ? 'gap' : ''}`; }
  oppBadge(p, i, s) { return p.out ? 'out' : `<b>${p.score}</b> / ${s.settings.limit}`; }
  meBadge(p, i, s) {
    if (p.out) return 'out';
    const pts = p.hand?.length ? bestMelds(p.hand, s.settings.deck).points : 0;
    return `loose <b>${pts}</b>&nbsp; score <b>${p.score}</b>`;
  }

  async update(snap, events) {
    const wasMine = this.myTurn;
    await super.update(snap, events);
    if (!wasMine && this.myTurn && events.length) { this.kit.sound.play('turn'); this.kit.fx.haptic(25); }
  }

  renderCenter(s) {
    const canDraw = this.myTurn && s.phase === 'draw';
    const top = s.discard[0];
    this.center.innerHTML = `
      <div class="pile"><button class="deck-stack ${canDraw ? 'pick' : ''}" data-deck aria-label="Draw from the deck">${this.card(null)}<span class="deck-count">${s.deck}</span></button><span class="pile-label">Deck</span></div>
      <div class="pile" data-pile>${top ? this.card(top, { cls: canDraw ? 'pick' : '', attrs: canDraw ? 'data-takepile role="button" tabindex="0"' : '' }).replace('class="pc', 'style="--cw:60px" class="pc') : '<div class="pc" style="--cw:60px;opacity:.3"></div>'}<span class="pile-label">Discard</span></div>`;
    const nm = i => s.players[i].name;
    this.statusEl.textContent = s.over ? `🏆 ${nm(s.over.winner)} wins!` : s.phase === 'reveal' ? 'Round over'
      : s.turn === this.my ? (s.phase === 'draw' ? 'Your turn: draw a card' : 'Your turn: throw one away') : `${nm(s.turn)}’s turn`;
  }

  renderDock(s) {
    const { esc } = this.kit;
    if (s.over) {
      const why = s.over.reason === 'chinchon' ? '<div class="hint">CHINCHÓN — seven in a row of one suit!</div>' : '';
      this.dock.innerHTML = this.winHTML(s, s.over.ranking.map(r => ({ seat: r.seat, text: r.out ? `out (${r.score})` : r.score }))).replace('</div>\n      <ol', `</div>${why}\n      <ol`);
      return;
    }
    if (s.phase === 'reveal') {
      const L = s.lastRound;
      const rows = s.players.map((p, i) => {
        if (!L.hands[i]?.length) return '';
        const melds = (L.melds[i] || []).map(m => `<span class="grp">${arrangeMeld(m, s.settings.deck).map(c => this.card(c)).join('')}</span>`).join('');
        const loose = sortLoose(L.loose[i] || []).map(c => this.card(c)).join('');
        const tag = i === L.closer ? `<span class="tagline">${L.delta[i] < 0 ? '−10!' : 'closed'}</span>` : '';
        return `<div class="reveal-row"><div class="rv-who">${esc(p.avatar)} ${this.name(i)} ${tag} ${p.out ? '<span class="tagline bad">out</span>' : ''}<span class="delta">${L.delta[i] > 0 ? '+' : ''}${L.delta[i]}</span></div><div class="cards">${melds}${loose}</div></div>`;
      }).join('');
      const canNext = this.my >= 0 && !s.players[this.my].out;
      this.dock.innerHTML = `<div class="card dock-card"><b>${this.name(L.closer)} closed the round</b><div class="reveal-list">${rows}</div>
        ${canNext ? '<button class="btn primary block" data-next>Next round</button>' : '<div class="hint">Waiting for the next round…</div>'}</div>`;
      return;
    }
    if (!this.myTurn) {
      const t = s.players[s.turn];
      this.dock.innerHTML = `<div class="card dock-card wait"><span style="font-size:26px">${esc(t.avatar)}</span><span><b>${this.name(s.turn)}</b> is ${s.phase === 'draw' ? 'drawing' : 'thinking'}…</span></div>`;
      return;
    }
    if (s.phase === 'draw') { this.dock.innerHTML = '<div class="dock-hint">Tap the deck or the discard pile to draw.</div>'; return; }
    const c = this.sel[0];
    let canClose = false;
    if (c) { const rest = this.myHand.slice(); rest.splice(rest.indexOf(c), 1); canClose = canCloseWith(rest, s.settings.closeWith, s.settings.deck); }
    this.dock.innerHTML = c
      ? `<div class="row"><button class="btn primary" data-discard>Throw away</button><button class="btn ${canClose ? 'go' : ''}" data-close ${canClose ? '' : 'disabled'}>🔒 Close</button></div>
         <div class="dock-hint">${canClose ? 'You can close the round with this card!' : 'Green-lined cards are in a combination.'}</div>`
      : '<div class="dock-hint">Pick one card to throw away. Cards with a green line are already in a combination.</div>';
  }

  onCenter(e) {
    if (!this.myTurn || this.s.phase !== 'draw' || this.busy) return;
    if (e.target.closest('[data-deck]')) return this.act({ type: 'draw', from: 'deck' });
    if (e.target.closest('[data-takepile]')) return this.act({ type: 'draw', from: 'pile' });
  }

  onDock(b) {
    if (this.commonDock(b)) return;
    if (b.hasAttribute('data-next')) return this.act({ type: 'next' }, b);
    const c = this.sel[0];
    if (!c) return;
    if (b.hasAttribute('data-discard')) return this.act({ type: 'discard', card: c }, b).then(ok => { if (ok) this.sel = []; });
    if (b.hasAttribute('data-close')) return this.act({ type: 'discard', card: c, close: true }, b).then(ok => { if (ok) this.sel = []; });
  }

  async playEvent(ev, s) {
    const { sound, fx } = this.kit;
    const deck = this.center.querySelector('[data-deck]'), pile = this.center.querySelector('[data-pile]');
    switch (ev.type) {
      case 'deal': {
        sound.play('card');
        const seats = s.players.map((p, i) => i).filter(i => !s.players[i].out);
        await Promise.all(seats.map((i, k) => this.fly(deck, this.oppEl(i), null, { duration: 380, delay: k * 90 })));
        break;
      }
      case 'draw':
        sound.play('tap');
        await this.fly(ev.from === 'deck' ? deck : pile, this.oppEl(ev.seat), ev.seat === this.my || ev.from === 'pile' ? ev.card : null, { duration: 360 });
        break;
      case 'discard':
        sound.play('card');
        await this.fly(this.oppEl(ev.seat), pile, ev.close ? null : ev.card, { duration: 360 });
        break;
      case 'close': fx.banner(ev.chinchon ? 'CHINCHÓN!' : ev.minus10 ? '−10!' : 'Closed!'); sound.play(ev.chinchon ? 'win' : 'gavel'); fx.haptic(50); await fx.sleep(700); break;
      case 'reveal': sound.play('coin'); break;
      case 'shuffle': fx.toast('Shuffling the discards into a new deck'); break;
      case 'out': fx.toast(`${s.players[ev.seat].name} is out`); break;
      case 'win': fx.confetti(); sound.play('win'); break;
    }
  }

  scoresHTML(s) {
    const { esc } = this.kit;
    const head = s.players.map(p => `<th>${esc(p.avatar)}<br>${esc(p.name.split(' ')[0])}</th>`).join('');
    const rows = s.history.map((d, r) => `<tr><td>${r + 1}</td>${d.map(x => `<td>${x > 0 ? `+${x}` : x}</td>`).join('')}</tr>`).join('');
    const tot = s.players.map(p => `<td class="${p.out ? 'out' : ''}">${p.score}</td>`).join('');
    return `<div class="card"><table class="score-table"><tr><th>#</th>${head}</tr>${rows}<tr class="total"><td></td>${tot}</tr></table>
      <div class="hint" style="margin-top:8px">Over ${s.settings.limit} and you’re out. Close with at most one loose card worth ${s.settings.closeWith} or less.</div></div>`;
  }

  helpHTML() {
    const st = this.s.settings;
    return `<p><b>Goal:</b> keep your score low. Go over ${st.limit} and you’re out; the last player in wins.</p>
      <p><b>Your turn:</b> draw one card (deck or discard pile), then throw one away.</p>
      <p><b>Combinations:</b> 3 or 4 cards of the same number, or 3+ in a row of the same suit (…6, 7, sota, caballo, rey). Jokers are wild. Your hand arranges itself; cards in a combination have a green line.</p>
      <p><b>Closing:</b> instead of a normal discard, close the round when your other 7 cards are all combined except at most one card worth ${st.closeWith} or less. Everyone scores the points of their loose cards (sota/caballo/rey = 10, joker = 25). Loose cards that fit the closer’s combinations don’t count.</p>
      <p><b>−10:</b> close with all 7 combined and you take 10 points off. <b>Chinchón:</b> 7 in a row of one suit without jokers wins the whole game.</p>`;
  }
}
