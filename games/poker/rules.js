// Texas Hold'em — rules and bots. Pure JS (browser + server). Chips only, no money.
import { frenchDeck, shuffle, rankOf, suitOf, fail, GameError } from '../shared/cards.js';

const opt = (vals, fmt = v => String(v)) => vals.map(v => ({ value: v, label: fmt(v) }));
const SETTINGS = [
  { key: 'chips', label: 'Starting chips', type: 'choice', default: 1000, options: opt([500, 1000, 2000, 5000]) },
  { key: 'blinds', label: 'Blinds', type: 'choice', default: 20, options: opt([10, 20, 50], v => `${v / 2} / ${v}`) },
  { key: 'blindUp', label: 'Blinds double every', type: 'choice', default: 10,
    options: [{ value: 0, label: 'Never' }, { value: 5, label: '5 hands' }, { value: 10, label: '10 hands' }, { value: 20, label: '20 hands' }] },
  { key: 'maxHands', label: 'Hands', type: 'choice', default: 0,
    options: [{ value: 0, label: 'Until one is left' }, { value: 20, label: '20' }, { value: 40, label: '40' }, { value: 80, label: '80' }],
    hint: 'With a limit, the most chips after the last hand wins.' },
];
export function defaultSettings() { return Object.fromEntries(SETTINGS.map(s => [s.key, s.default])); }
function clean(input = {}) {
  const out = defaultSettings();
  for (const s of SETTINGS) if (s.options.some(o => o.value === input[s.key])) out[s.key] = input[s.key];
  return out;
}

// ---------------------------------------------------------------- hand ranking
export const CATEGORY = ['High card', 'Pair', 'Two pair', 'Three of a kind', 'Straight', 'Flush', 'Full house', 'Four of a kind', 'Straight flush'];
const hi = c => (rankOf(c) === 1 ? 14 : rankOf(c));
function eval5(cs) {
  const r = cs.map(hi).sort((a, b) => b - a);
  const flush = cs.every(c => suitOf(c) === suitOf(cs[0]));
  let straightTop = 0;
  const u = [...new Set(r)];
  if (u.length === 5) {
    if (u[0] - u[4] === 4) straightTop = u[0];
    else if (u[0] === 14 && u[1] === 5) straightTop = 5;   // wheel A-2-3-4-5
  }
  const counts = {};
  for (const x of r) counts[x] = (counts[x] || 0) + 1;
  const groups = Object.entries(counts).map(([k, v]) => [v, +k]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  let cat, keys;
  if (straightTop && flush) { cat = 8; keys = [straightTop]; }
  else if (groups[0][0] === 4) { cat = 7; keys = [groups[0][1], groups[1][1]]; }
  else if (groups[0][0] === 3 && groups[1][0] === 2) { cat = 6; keys = [groups[0][1], groups[1][1]]; }
  else if (flush) { cat = 5; keys = r; }
  else if (straightTop) { cat = 4; keys = [straightTop]; }
  else if (groups[0][0] === 3) { cat = 3; keys = groups.map(g => g[1]); }
  else if (groups[0][0] === 2 && groups[1][0] === 2) { cat = 2; keys = groups.map(g => g[1]); }
  else if (groups[0][0] === 2) { cat = 1; keys = groups.map(g => g[1]); }
  else { cat = 0; keys = r; }
  let v = cat;
  for (let i = 0; i < 5; i++) v = v * 15 + (keys[i] || 0);
  return v;
}
const COMBOS = [];
for (let a = 0; a < 7; a++) for (let b = a + 1; b < 7; b++) COMBOS.push([a, b]);
// Best 5 of up to 7 cards → { value, cat, cards }
export function bestHand(cards) {
  if (cards.length <= 5) { const v = eval5(cards); return { value: v, cat: Math.floor(v / 15 ** 5), cards }; }
  let best = null;
  const n = cards.length;
  for (const [a, b] of COMBOS) {
    if (a >= n || b >= n) continue;
    const five = cards.filter((_, i) => i !== a && i !== b);
    if (five.length !== 5) continue;
    const v = eval5(five);
    if (!best || v > best.value) best = { value: v, cards: five };
  }
  if (n === 6) for (let a = 0; a < 6; a++) {
    const five = cards.filter((_, i) => i !== a);
    const v = eval5(five);
    if (!best || v > best.value) best = { value: v, cards: five };
  }
  best.cat = Math.floor(best.value / 15 ** 5);
  return best;
}

// ---------------------------------------------------------------- flow
const log = (s, text) => { s.log.push(text); if (s.log.length > 70) s.log.splice(0, s.log.length - 70); };
const live = s => s.players.map((p, i) => i).filter(i => !s.players[i].out);
const nextFrom = (s, i, ok) => { const n = s.players.length; for (let k = 1; k <= n; k++) { const j = (i + k) % n; if (ok(s.players[j], j)) return j; } return -1; };
const canAct = p => !p.out && !p.folded && !p.allIn;
const inHand = p => !p.out && !p.folded;
const potTotal = s => s.players.reduce((t, p) => t + p.total + p.bet, 0);

function put(s, i, amount) {
  const p = s.players[i];
  const a = Math.min(amount, p.chips);
  p.chips -= a; p.bet += a;
  if (p.chips === 0) p.allIn = true;
  return a;
}

function startHand(s, rng, ev) {
  for (const p of s.players) Object.assign(p, { hole: [], bet: 0, total: 0, folded: p.out, allIn: false, acted: false, shown: null });
  s.handNo++;
  const st = s.settings;
  if (st.blindUp && s.handNo > 1 && (s.handNo - 1) % st.blindUp === 0) { s.bb *= 2; ev.push({ type: 'blindsUp', bb: s.bb }); log(s, `⬆️ Blinds are now ${s.bb / 2} / ${s.bb}.`); }
  s.dealer = nextFrom(s, s.dealer, p => !p.out);
  const heads = live(s).length === 2;
  const sbSeat = heads ? s.dealer : nextFrom(s, s.dealer, p => !p.out);
  const bbSeat = nextFrom(s, sbSeat, p => !p.out);
  s.deck = shuffle(frenchDeck(0), rng);
  s.board = [];
  for (let r = 0; r < 2; r++) for (const i of live(s)) s.players[i].hole.push(s.deck.shift());
  put(s, sbSeat, s.bb / 2); put(s, bbSeat, s.bb);
  s.sbSeat = sbSeat; s.bbSeat = bbSeat;
  s.street = 'preflop'; s.phase = 'bet';
  s.currentBet = s.bb; s.minRaise = s.bb;
  s.turn = nextFrom(s, bbSeat, canAct);
  s.lastHand = null;
  ev.push({ type: 'deal', dealer: s.dealer, sb: sbSeat, bb: bbSeat });
  log(s, `Hand ${s.handNo} — ${s.players[s.dealer].name} deals.`);
  if (s.turn < 0 || bettingDone(s)) advance(s, ev);
}

function bettingDone(s) {
  const actors = s.players.filter(canAct);
  if (s.players.filter(inHand).length <= 1) return true;
  if (actors.length === 0) return true;
  if (actors.length === 1 && actors[0].bet >= s.currentBet) return true;
  return actors.every(p => p.acted && p.bet === s.currentBet);
}

function collect(s) { for (const p of s.players) { p.total += p.bet; p.bet = 0; p.acted = false; } }

function advance(s, ev) {
  // called when a betting round is finished
  if (s.players.filter(inHand).length <= 1) return award(s, ev);
  collect(s);
  const order = ['preflop', 'flop', 'turn', 'river'];
  const k = order.indexOf(s.street);
  if (k === 3) return award(s, ev);
  const add = k === 0 ? 3 : 1;
  const cards = s.deck.splice(0, add);
  s.board.push(...cards);
  s.street = order[k + 1];
  s.currentBet = 0; s.minRaise = s.bb;
  ev.push({ type: 'board', street: s.street, cards });
  s.turn = nextFrom(s, s.dealer, canAct);
  if (s.turn < 0 || bettingDone(s)) return advance(s, ev);
}

function award(s, ev) {
  collect(s);
  const contenders = s.players.map((p, i) => i).filter(i => inHand(s.players[i]));
  const results = [];
  if (contenders.length === 1) {
    const w = contenders[0], amt = potTotal(s);
    s.players[w].chips += amt;
    results.push({ amount: amt, winners: [w] });
    ev.push({ type: 'win', seats: [w], amount: amt, uncontested: true });
    log(s, `${s.players[w].name} wins ${amt}.`);
  } else {
    while (s.board.length < 5) s.board.push(s.deck.shift());
    const best = {};
    for (const i of contenders) { best[i] = bestHand([...s.players[i].hole, ...s.board]); s.players[i].shown = { cards: s.players[i].hole, cat: best[i].cat }; }
    const rem = s.players.map(p => p.total);
    let firstPot = true;
    while (rem.some(x => x > 0)) {
      const elig = contenders.filter(i => rem[i] > 0);
      if (!elig.length) { // leftover from folded players: goes to the last pot's winners
        const extra = rem.reduce((a, b) => a + b, 0); rem.fill(0);
        const last = results.at(-1);
        if (last) { split(s, last.winners, extra); last.amount += extra; }
        break;
      }
      const level = Math.min(...elig.map(i => rem[i]));
      let amount = 0;
      for (let i = 0; i < rem.length; i++) { const t = Math.min(rem[i], level); amount += t; rem[i] -= t; }
      const top = Math.max(...elig.map(i => best[i].value));
      const winners = elig.filter(i => best[i].value === top);
      split(s, winners, amount);
      results.push({ amount, winners, cat: best[winners[0]].cat, main: firstPot });
      firstPot = false;
    }
    ev.push({ type: 'showdown' });
    for (const r of results) {
      ev.push({ type: 'win', seats: r.winners, amount: r.amount, cat: r.cat });
      log(s, `${r.winners.map(i => s.players[i].name).join(' & ')} win${r.winners.length > 1 ? '' : 's'} ${r.amount} with ${CATEGORY[r.cat].toLowerCase()}.`);
    }
  }
  for (const p of s.players) p.total = 0;
  s.lastHand = { results, board: s.board.slice(), shown: s.players.map(p => p.shown) };
  s.phase = 'handEnd';
  s.turn = -1;
  for (const [i, p] of s.players.entries()) if (!p.out && p.chips === 0) { p.out = true; ev.push({ type: 'bust', seat: i }); log(s, `💥 ${p.name} is out of chips.`); }
  const left = live(s);
  if (left.length <= 1 || (s.settings.maxHands && s.handNo >= s.settings.maxHands)) {
    const winner = left.sort((a, b) => s.players[b].chips - s.players[a].chips)[0];
    const ranking = s.players.map((p, i) => ({ seat: i, chips: p.chips, out: p.out })).sort((a, b) => b.chips - a.chips);
    s.over = { winner, ranking };
    s.phase = 'over';
    ev.push({ type: 'gameover', seat: winner });
    log(s, `🏆 ${s.players[winner].name} wins the game!`);
  }
}
function split(s, winners, amount) {
  const share = Math.floor(amount / winners.length);
  let odd = amount - share * winners.length;
  const ordered = winners.slice().sort((a, b) => ((a - s.dealer + s.players.length) % s.players.length) - ((b - s.dealer + s.players.length) % s.players.length));
  for (const w of ordered) { s.players[w].chips += share + (odd > 0 ? 1 : 0); odd--; }
}

export function setup(players, settings, rng) {
  const st = clean(settings);
  const s = {
    settings: st,
    players: players.map(p => ({ name: p.name, avatar: p.avatar, chips: st.chips, hole: [], bet: 0, total: 0, folded: false, allIn: false, acted: false, out: false, shown: null })),
    deck: [], board: [], dealer: players.length - 1, sbSeat: 0, bbSeat: 0, bb: st.blinds,
    street: 'preflop', phase: 'bet', turn: 0, currentBet: 0, minRaise: st.blinds, handNo: 0,
    lastHand: null, log: [], over: null,
  };
  const ev = [];
  startHand(s, rng, ev);
  s.startEvents = ev;
  return s;
}

function afterAction(s, seat, ev) {
  s.players[seat].acted = true;
  if (bettingDone(s)) return advance(s, ev);
  s.turn = nextFrom(s, seat, p => canAct(p) && (!p.acted || p.bet < s.currentBet));
}

const MOVES = {
  fold(s, seat, mv, rng, ev) {
    s.players[seat].folded = true;
    ev.push({ type: 'act', seat, act: 'fold' });
    log(s, `${s.players[seat].name} folds.`);
    afterAction(s, seat, ev);
  },
  check(s, seat, mv, rng, ev) {
    if (s.players[seat].bet < s.currentBet) fail(`You need to call ${s.currentBet - s.players[seat].bet} or fold`);
    ev.push({ type: 'act', seat, act: 'check' });
    log(s, `${s.players[seat].name} checks.`);
    afterAction(s, seat, ev);
  },
  call(s, seat, mv, rng, ev) {
    const p = s.players[seat];
    const need = s.currentBet - p.bet;
    if (need <= 0) fail('Nothing to call — check instead');
    const a = put(s, seat, need);
    ev.push({ type: 'act', seat, act: p.allIn ? 'allin' : 'call', amount: a });
    log(s, `${p.name} ${p.allIn ? 'is all in' : 'calls'} (${a}).`);
    afterAction(s, seat, ev);
  },
  raise(s, seat, mv, rng, ev) {
    const p = s.players[seat];
    const max = p.bet + p.chips;
    let to = Math.floor(Number(mv.to));
    if (!(to > s.currentBet)) fail('Raise above the current bet');
    if (to > max) fail('You don’t have that many chips');
    const full = to - s.currentBet >= s.minRaise;
    if (!full && to !== max) fail(`Raise to at least ${s.currentBet + s.minRaise}`);
    put(s, seat, to - p.bet);
    if (full) {
      s.minRaise = to - s.currentBet;
      for (const [i, q] of s.players.entries()) if (i !== seat && canAct(q)) q.acted = false;
    }
    s.currentBet = to;
    ev.push({ type: 'act', seat, act: p.allIn ? 'allin' : (s.street === 'preflop' || s.players.some(q => q !== p && q.bet > 0)) ? 'raise' : 'bet', amount: to });
    log(s, `${p.name} ${p.allIn ? 'goes all in' : 'raises'} to ${to}.`);
    afterAction(s, seat, ev);
  },
  allin(s, seat, mv, rng, ev) {
    const p = s.players[seat];
    const max = p.bet + p.chips;
    if (max > s.currentBet) return MOVES.raise(s, seat, { to: max }, rng, ev);
    return MOVES.call(s, seat, mv, rng, ev);
  },
  next(s, seat, mv, rng, ev) {
    if (s.phase !== 'handEnd') fail('The hand is still going');
    startHand(s, rng, ev);
  },
  resign(s, seat, mv, rng, ev) {
    const p = s.players[seat];
    const wasTurn = s.turn === seat && s.phase === 'bet';
    p.folded = true; p.out = true; s.burned = (s.burned || 0) + p.chips; p.chips = 0;
    ev.push({ type: 'bust', seat });
    log(s, `${p.name} left the table.`);
    if (live(s).length <= 1 && s.phase !== 'bet') {
      const w = live(s)[0] ?? seat;
      s.over = { winner: w, ranking: s.players.map((q, i) => ({ seat: i, chips: q.chips, out: q.out })).sort((a, b) => b.chips - a.chips) };
      s.phase = 'over'; ev.push({ type: 'gameover', seat: w });
      return;
    }
    if (s.phase === 'bet') {
      if (bettingDone(s)) return advance(s, ev);
      if (wasTurn) s.turn = nextFrom(s, seat, q => canAct(q) && (!q.acted || q.bet < s.currentBet));
    }
  },
};

export function move(state, seat, mv, rng) {
  if (state.over) fail('The game is over');
  const p = state.players[seat];
  if (!p) fail('You’re watching this game');
  if (p.out) fail('You’re out of chips');
  const fn = mv && Object.hasOwn(MOVES, mv.type) ? MOVES[mv.type] : null;
  if (!fn) fail('Unknown move');
  if (!['next', 'resign'].includes(mv.type)) {
    if (state.phase !== 'bet') fail('Wait for the next hand');
    if (state.turn !== seat) fail(`It’s ${state.players[state.turn]?.name}’s turn`);
  }
  const ev = [];
  fn(state, seat, mv, rng, ev);
  return { state, events: ev };
}

export function waitingFor(s) {
  if (s.over) return [];
  if (s.phase === 'handEnd') return [nextFrom(s, s.dealer, p => !p.out)];
  return s.turn >= 0 ? [s.turn] : [];
}

export function view(s, seat) {
  const reveal = s.phase !== 'bet';
  return {
    ...s,
    deck: s.deck.length,
    pot: potTotal(s),
    players: s.players.map((p, i) => ({ ...p, hole: i === seat || (reveal && p.shown) ? p.hole : p.hole.length ? [null, null] : [] })),
  };
}
export function viewEvents(events) { return events; }
export function summary(s) { return s.over ? `${s.players[s.over.winner].name} won` : `Hand ${s.handNo}, blinds ${s.bb / 2}/${s.bb}`; }
export function animTime(events) {
  let t = 0;
  for (const e of events) {
    if (e.type === 'deal') t += 1300;
    else if (e.type === 'board') t += 900;
    else if (e.type === 'showdown') t += 3800;
    else if (e.type === 'win') t += 600;
    else if (e.type === 'act') t += 350;
  }
  return t;
}

// ---------------------------------------------------------------- bots
// Monte Carlo: how often does this hand win against `opp` random hands, given the board?
function equity(hole, board, opp, sims, rng) {
  const known = new Set([...hole, ...board]);
  const deck = frenchDeck(0).filter(c => !known.has(c));
  let score = 0;
  for (let n = 0; n < sims; n++) {
    const d = deck.slice();
    const draw = () => d.splice(Math.floor(rng() * d.length), 1)[0];
    const b = board.slice();
    const opps = [];
    for (let k = 0; k < opp; k++) opps.push([draw(), draw()]);
    while (b.length < 5) b.push(draw());
    const me = bestHand([...hole, ...b]).value;
    let win = 1, ties = 1;
    for (const o of opps) {
      const v = bestHand([...o, ...b]).value;
      if (v > me) { win = 0; break; }
      if (v === me) ties++;
    }
    if (win) score += 1 / ties;
  }
  return score / sims;
}
function preflopStrength(hole) {
  const [a, b] = hole.map(hi).sort((x, y) => y - x);
  let v = (a + b) / 28;
  if (a === b) v += 0.35 + a / 40;
  if (suitOf(hole[0]) === suitOf(hole[1])) v += 0.06;
  if (a - b === 1) v += 0.04;
  return Math.min(1, v);
}
const eqQuick = (me, s) => preflopStrength(me.hole) + (s.board.length ? bestHand([...me.hole, ...s.board]).cat * 0.1 : 0);
export function bot(s, seat, level, rng) {
  if (s.phase === 'handEnd') return { type: 'next' };
  const me = s.players[seat];
  const toCall = s.currentBet - me.bet;
  const pot = s.pot ?? potTotal(s);
  const opp = s.players.filter((p, i) => i !== seat && !p.out && !p.folded).length;
  const maxTo = me.bet + me.chips;
  const raiseTo = frac => Math.min(maxTo, Math.max(s.currentBet + s.minRaise, Math.round((s.currentBet + pot * frac) / 5) * 5));
  const r = rng();
  if (toCall > 0 && maxTo <= s.currentBet) return { type: eqQuick(me, s) > 0.35 || r < 0.5 ? 'call' : 'fold' };
  if (level === 'easy') {
    const strong = preflopStrength(me.hole) + (s.board.length ? (bestHand([...me.hole, ...s.board]).cat * 0.12) : 0);
    if (toCall === 0) return strong > 0.75 && r < 0.4 ? { type: 'raise', to: raiseTo(0.5) } : { type: 'check' };
    if (strong > 0.8 && r < 0.3) return maxTo > s.currentBet ? { type: 'raise', to: raiseTo(0.6) } : { type: 'call' };
    return r < 0.65 || toCall <= s.bb ? { type: 'call' } : { type: 'fold' };
  }
  const sims = level === 'hard' ? 260 : 120;
  const eq = s.street === 'preflop' && level === 'normal'
    ? preflopStrength(me.hole) * (opp > 2 ? 0.75 : 0.9)
    : equity(me.hole, s.board, Math.max(1, opp), sims, rng);
  // opponents who keep betting usually have something: discount raw odds when facing big bets
  const pressure = toCall > 0 ? Math.min(0.25, toCall / Math.max(pot, 1) * 0.35) : 0;
  const eqAdj = level === 'hard' ? eq * (1 - pressure) : eq;
  const odds = toCall > 0 ? toCall / (pot + toCall) : 0;
  const fair = 1 / (opp + 1);
  const bluff = level === 'hard' && r < 0.04 && opp <= 2;
  if (toCall === 0) {
    if (eqAdj > fair + 0.25 || bluff) return { type: 'raise', to: raiseTo(eqAdj > 0.8 ? 0.9 : 0.6) };
    if (eqAdj > fair + 0.12 && r < 0.5) return { type: 'raise', to: raiseTo(0.45) };
    return { type: 'check' };
  }
  if (eqAdj > fair + 0.3 && maxTo > s.currentBet && r < 0.7) return { type: 'raise', to: raiseTo(0.8) };
  const margin = level === 'hard' ? 0.05 : 0.06;
  if (eqAdj > odds + margin || (toCall <= s.bb && eqAdj > fair * 0.6)) return { type: 'call' };
  return { type: 'fold' };
}
export function check(s) {
  const total = s.players.reduce((t, p) => t + p.chips + p.bet + p.total, 0);
  const want = s.settings.chips * s.players.length;
  if (s.players.some(p => p.chips < 0)) throw new Error('negative chips');
  if (total + (s.burned || 0) !== want) throw new Error(`chips ${total} != ${want}`);
}

export { GameError };
export default {
  id: 'poker', name: 'Texas Hold’em', emoji: '♠️', kind: 'cards',
  blurb: 'Bluff your family out of their chips. Last one with chips wins.',
  minPlayers: 2, maxPlayers: 8, defaultPlayers: 5,
  settings: SETTINGS, defaultSettings,
  setup, move, waitingFor, view, viewEvents, summary, animTime, bot, check,
  resignMove: { type: 'resign' },
  ui: './poker/ui.js',
};
