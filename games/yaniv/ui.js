// Yaniv — table UI (built on the shared CardTable).
import { CardTable } from '../core/cardtable.js';
import { arrangeGroup, takeable, handValue } from './rules.js';
import { rankOf, suitOf, isJoker } from '../shared/cards.js';

export function mount(root, ctx) { return new YanivUI(root, ctx); }

const sortHand = h => h.slice().sort((a, b) => (isJoker(a) - isJoker(b)) || rankOf(a) - rankOf(b) || suitOf(a).localeCompare(suitOf(b)));

class YanivUI extends CardTable {
  constructor(root, ctx) { super(root, ctx, { name: 'Yaniv', tabs: ['Scores', 'Log'], multiSelect: true }); }

  get myTurn() { return this.s && !this.s.over && this.s.phase === 'play' && this.s.turn === this.my; }
  get group() { return this.sel.length ? arrangeGroup(this.sel) : null; }

  handCards(s) { return sortHand(s.players[this.my]?.hand || []); }
  get mySlap() { const s = this.s; return s && s.phase === 'slap' && s.slap?.seat === this.my ? s.slap.card : null; }
  handClass(c) { return c === this.mySlap ? 'pick' : ''; }
  toggleSelect(c) {
    if (this.mySlap) { if (c === this.mySlap) this.act({ type: 'slap' }); return; }
    super.toggleSelect(c);
  }
  oppBadge(p, i, s) { return p.out ? 'out' : `<b>${p.score}</b> / ${s.settings.limit}`; }
  meBadge(p, i, s) { return p.out ? 'out' : `hand <b>${handValue(p.hand || [])}</b>&nbsp; score <b>${p.score}</b>`; }

  async update(snap, events) {
    const wasMine = this.myTurn, hadSlap = !!this.mySlap;
    await super.update(snap, events);
    if (!wasMine && this.myTurn && events.length) { this.kit.sound.play('turn'); this.kit.fx.haptic(25); }
    if (!hadSlap && this.mySlap) { this.kit.sound.play('gavel'); this.kit.fx.haptic([40, 40, 40]); }
  }

  renderCenter(s) {
    const can = this.myTurn && !!this.group;
    const takes = can ? takeable(s.top) : [];
    this.center.innerHTML = `
      <div class="pile"><button class="deck-stack ${can ? 'pick' : ''}" data-deck aria-label="Draw from the deck">${this.card(null)}<span class="deck-count">${s.deck}</span></button><span class="pile-label">Deck</span></div>
      <div class="pile" data-pile><div class="fan">${s.top.map(c => this.card(c, { cls: takes.includes(c) ? 'pick' : '', attrs: takes.includes(c) ? `data-take="${c}" role="button" tabindex="0"` : '' })).join('')}</div><span class="pile-label">Last discard</span></div>`;
    const nm = i => s.players[i].name;
    this.statusEl.textContent = s.over ? `🏆 ${nm(s.over.winner)} wins!` : s.phase === 'reveal' ? 'Round over'
      : s.phase === 'slap' ? (s.slap.seat === this.my ? '💥 Smackdown chance!' : `${nm(s.slap.seat)} might smack one down…`)
      : s.turn === this.my ? 'Your turn' : `${nm(s.turn)}’s turn`;
  }

  renderDock(s) {
    const st = s.settings, { esc } = this.kit;
    if (s.over) {
      this.dock.innerHTML = this.winHTML(s, s.over.ranking.map(r => ({ seat: r.seat, text: r.out ? `out (${r.score})` : r.score })));
      return;
    }
    if (s.phase === 'reveal') {
      const L = s.lastCall;
      const rows = s.players.map((p, i) => {
        if (L.totals[i] === null) return '';
        const tags = [i === L.caller ? '<span class="tagline">Yaniv!</span>' : '', L.asaf.includes(i) ? '<span class="tagline good">Asaf!</span>' : '',
          L.lucky.includes(i) ? '<span class="tagline good">−50 lucky</span>' : '', L.out.includes(i) ? '<span class="tagline bad">out</span>' : ''].join(' ');
        return `<div class="reveal-row"><div class="rv-who">${esc(p.avatar)} ${this.name(i)} ${tags}<span class="delta">+${L.delta[i]}</span></div>
          <div class="cards">${sortHand(L.hands[i]).map(c => this.card(c)).join('')}<span class="hint" style="align-self:center;margin-left:6px">= ${L.totals[i]}</span></div></div>`;
      }).join('');
      const canNext = this.my >= 0 && !s.players[this.my].out;
      this.dock.innerHTML = `<div class="card dock-card"><b>${L.asaf.length ? 'Asaf!' : 'Yaniv!'}</b><div class="reveal-list">${rows}</div>
        ${canNext ? '<button class="btn primary block" data-next>Next round</button>' : `<div class="hint">Waiting for the next round…</div>`}</div>`;
      return;
    }
    if (s.phase === 'slap') {
      if (this.mySlap) {
        this.dock.innerHTML = `<div class="card dock-card"><div class="smack-row">${this.card(this.mySlap)}<div>
          <button class="btn big block smack" data-slap>SMACKDOWN! 💥</button>
          <button class="btn block" data-keep style="margin-top:8px">Keep it</button></div></div>
          <div class="hint" style="margin-top:8px">You drew a card that matches what you just threw. Smack it down to get rid of it too — or tap it in your hand.</div></div>`;
      } else {
        this.dock.innerHTML = `<div class="card dock-card wait"><span style="font-size:26px">💥</span><span><b>${this.name(s.slap.seat)}</b> drew a match and might smack it down…</span></div>`;
      }
      return;
    }
    if (!this.myTurn) {
      const t = s.players[s.turn];
      this.dock.innerHTML = `<div class="card dock-card wait"><span style="font-size:26px">${esc(t.avatar)}</span><span><b>${this.name(s.turn)}</b> is playing…</span></div>`;
      return;
    }
    const total = handValue(this.myHand);
    const g = this.group;
    const hint = !this.sel.length ? 'Pick cards to throw away: one card, a set, or a run of 3+ in one suit.'
      : !g ? 'That’s not a valid discard.' : 'Now tap the deck or a glowing card on the pile.';
    this.dock.innerHTML = `<button class="btn ${total <= st.yanivAt ? 'primary' : ''} big block" data-yaniv ${total <= st.yanivAt ? '' : 'disabled'}>Yaniv!${total <= st.yanivAt ? '' : ` (${st.yanivAt} or less)`}</button>
      <div class="dock-hint">${hint}</div>`;
  }

  onCenter(e) {
    if (!this.myTurn || this.busy) return;
    const deck = e.target.closest('[data-deck]'), take = e.target.closest('[data-take]');
    if (!deck && !take) return;
    if (!this.group) { this.kit.fx.toast(this.sel.length ? 'That’s not a valid discard' : 'First pick the cards to throw away'); this.kit.sound.play('bad'); return; }
    const cards = this.sel.slice();
    this.act({ type: 'play', cards, take: deck ? 'deck' : take.dataset.take }).then(ok => { if (ok) this.sel = []; });
  }

  onDock(b) {
    if (this.commonDock(b)) return;
    if (b.hasAttribute('data-yaniv')) return this.act({ type: 'yaniv' }, b);
    if (b.hasAttribute('data-next')) return this.act({ type: 'next' }, b);
    if (b.hasAttribute('data-slap')) return this.act({ type: 'slap' }, b);
    if (b.hasAttribute('data-keep')) return this.act({ type: 'keep' }, b);
  }

  async playEvent(ev, s) {
    const { sound, fx } = this.kit;
    const deck = this.center.querySelector('[data-deck]'), pile = this.center.querySelector('[data-pile]');
    switch (ev.type) {
      case 'deal': {
        sound.play('card');
        const seats = s.players.map((p, i) => i).filter(i => !s.players[i].out);
        const flights = [];
        seats.forEach((i, k) => flights.push(this.fly(deck, this.oppEl(i), null, { duration: 380, delay: k * 90 })));
        await Promise.all(flights);
        break;
      }
      case 'play': {
        const from = this.oppEl(ev.seat);
        sound.play('card');
        await Promise.all(ev.cards.map((c, k) => this.fly(from, pile, c, { delay: k * 70, duration: 360, rotate: (k - 1) * 6 })));
        const src = ev.take === 'deck' ? deck : pile;
        await this.fly(src, from, ev.seat === this.my ? ev.drew : (ev.take === 'deck' ? null : ev.take), { duration: 340 });
        break;
      }
      case 'slap':
        sound.play('gavel'); fx.haptic(50);
        await this.fly(this.oppEl(ev.seat), pile, ev.card, { duration: 320, rotate: -12 });
        fx.banner('Smackdown!', { color: '#FF5A4E' });
        await fx.sleep(400);
        break;
      case 'yaniv': fx.banner('Yaniv!'); sound.play('win'); fx.haptic(50); await fx.sleep(700); break;
      case 'asaf': fx.banner('Asaf!', { color: '#FF5A4E' }); sound.play('bankrupt'); await fx.sleep(800); break;
      case 'reveal': sound.play('coin'); break;
      case 'shuffle': fx.toast('Shuffling the pile into a new deck'); break;
      case 'out': fx.toast(`${s.players[ev.seat].name} is out`); break;
      case 'win': fx.confetti(); sound.play('win'); break;
    }
  }

  scoresHTML(s) {
    const { esc } = this.kit;
    const head = s.players.map(p => `<th>${esc(p.avatar)}<br>${esc(p.name.split(' ')[0])}</th>`).join('');
    const rows = s.history.map((d, r) => `<tr><td>${r + 1}</td>${d.map(x => `<td>${x ? `+${x}` : '0'}</td>`).join('')}</tr>`).join('');
    const tot = s.players.map(p => `<td class="${p.out ? 'out' : ''}">${p.score}</td>`).join('');
    return `<div class="card"><table class="score-table"><tr><th>#</th>${head}</tr>${rows}<tr class="total"><td></td>${tot}</tr></table>
      <div class="hint" style="margin-top:8px">Over ${s.settings.limit} and you’re out. Call Yaniv at ${s.settings.yanivAt} or less. Asaf +${s.settings.asaf}.${s.settings.lucky ? ` Landing exactly on a multiple of ${s.settings.lucky} takes 50 off.` : ''}</div></div>`;
  }

  helpHTML() {
    const st = this.s.settings;
    return `<p><b>Goal:</b> keep your score low. Go over ${st.limit} and you’re out; the last player in wins.</p>
      <p><b>Your turn:</b> throw away one card, a set of the same rank (any size), or a run of 3+ in one suit. Then draw: from the deck, or take an end card of the last player’s discard.</p>
      <p><b>Card values:</b> A = 1, 2–10 as shown, J/Q/K = 10, joker = 0 (jokers are wild in sets and runs).</p>
      <p><b>Yaniv!</b> At the start of your turn, if your hand is worth ${st.yanivAt} or less you can call Yaniv. Everyone reveals and adds their hand to their score; you add nothing.</p>
      <p><b>Asaf!</b> If someone has as little as you or less, they win the round instead and you get your hand +${st.asaf}.</p>
      ${st.slap ? '<p><b>Smackdown:</b> if the card you draw from the deck matches what you just threw (same rank, or it continues your run), a red SMACKDOWN button appears. Tap it to throw that card down too.</p>' : ''}
      ${st.lucky ? `<p><b>Lucky landing:</b> land exactly on a multiple of ${st.lucky} and your score drops by 50.</p>` : ''}`;
  }
}
