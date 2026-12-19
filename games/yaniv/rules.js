// Yaniv — rules and bots. Pure JS (browser + server).
// Each turn: call "Yaniv!" if your hand is low enough, or discard (one card, a set of equal ranks, or a
// run of 3+ in one suit) and then draw from the deck or take an end card of the previous discard.
import { frenchDeck, shuffle, rankOf, suitOf, isJoker, takeCards, subsets, fail, GameError, cardName } from '../shared/cards.js';

const opt = (vals, fmt = v => String(v)) => vals.map(v => ({ value: v, label: fmt(v) }));
const SETTINGS = [
  { key: 'yanivAt', label: 'Call Yaniv at', type: 'choice', default: 7, options: opt([3, 5, 7, 9, 12], v => `${v} or less`),
    hint: 'Your hand must be worth this much or less to call.' },
  { key: 'handSize', label: 'Cards dealt', type: 'choice', default: 5, options: opt([5, 7]) },
  { key: 'limit', label: 'Out at', type: 'choice', default: 200, options: opt([100, 150, 200], v => `over ${v}`),
    hint: 'Go over this score and you’re out. Last one in wins.' },
  { key: 'asaf', label: 'Asaf penalty', type: 'choice', default: 30, options: opt([20, 30, 50], v => `+${v}`),
    hint: 'Added to the caller when someone else has as little or less.' },
  { key: 'lucky', label: 'Lucky landing', type: 'choice', default: 100,
    options: [{ value: 0, label: 'Off' }, { value: 50, label: 'On 50s' }, { value: 100, label: 'On 100s' }],
    hint: 'Land exactly on a multiple and your score drops by 50.' },
  { key: 'jokers', label: 'Jokers', type: 'choice', default: 2, options: opt([0, 2, 4]) },
  { key: 'slap', label: 'Smackdown', type: 'toggle', default: true,
    hint: 'Draw a card from the deck that matches what you just threw? Smack it down on the pile too.' },
];
export function defaultSettings() { return Object.fromEntries(SETTINGS.map(s => [s.key, s.default])); }
function clean(input = {}) {
  const out = defaultSettings();
  for (const s of SETTINGS) {
    const v = input[s.key];
    if (s.type === 'toggle' ? typeof v === 'boolean' : s.options.some(o => o.value === v)) out[s.key] = v;
  }
  return out;
}

export const cardValue = c => (isJoker(c) ? 0 : Math.min(10, rankOf(c)));
export const handValue = h => h.reduce((t, c) => t + cardValue(c), 0);
const log = (s, text) => { s.log.push(text); if (s.log.length > 60) s.log.splice(0, s.log.length - 60); };
const alive = s => s.players.map((p, i) => i).filter(i => !s.players[i].out);
const nextAlive = (s, i) => { const n = s.players.length; for (let k = 1; k <= n; k++) { const j = (i + k) % n; if (!s.players[j].out) return j; } return i; };

// A valid discard: one card, a set (same rank, jokers wild), or a run of 3+ in one suit (jokers fill gaps).
// Returns the cards in table order (runs sorted, jokers placed) or null.
export function arrangeGroup(cards) {
  if (!cards.length) return null;
  if (cards.length === 1) return cards.slice();
  const nat = cards.filter(c => !isJoker(c)), jok = cards.filter(isJoker);
  if (nat.every(c => rankOf(c) === rankOf(nat[0] || 'X'))) return [...nat, ...jok];   // set (or only jokers)
  if (cards.length < 3) return null;
  if (!nat.every(c => suitOf(c) === suitOf(nat[0]))) return null;
  const ranks = nat.map(rankOf).sort((a, b) => a - b);
  for (let i = 1; i < ranks.length; i++) if (ranks[i] === ranks[i - 1]) return null;
  const gaps = ranks.at(-1) - ranks[0] + 1 - ranks.length;
  if (gaps > jok.length) return null;
  const out = [], sorted = nat.slice().sort((a, b) => rankOf(a) - rankOf(b)), j = jok.slice();
  for (let r = ranks[0], k = 0; r <= ranks.at(-1); r++) out.push(rankOf(sorted[k]) === r ? sorted[k++] : j.pop());
  // leftover jokers extend the run upwards while possible, then downwards
  let hi = ranks.at(-1), lo = ranks[0];
  while (j.length) { if (hi < 13) { out.push(j.pop()); hi++; } else if (lo > 1) { out.unshift(j.pop()); lo--; } else return null; }
  return out;
}
const isRun = g => g.length >= 3 && !g.every(c => isJoker(c) || rankOf(c) === rankOf(g.find(x => !isJoker(x)) || 'X'));
// Smackdown: a card drawn from the deck that matches the group just thrown (same rank, or extends the run).
export function canSlap(group, card) {
  if (!card || isJoker(card) || !group?.length) return false;
  const nat = group.filter(c => !isJoker(c));
  if (!nat.length) return false;
  if (!isRun(group)) return rankOf(card) === rankOf(nat[0]);
  if (suitOf(card) !== suitOf(nat[0])) return false;
  const i0 = group.findIndex(c => !isJoker(c));
  const low = rankOf(group[i0]) - i0, high = low + group.length - 1;
  return rankOf(card) === low - 1 || rankOf(card) === high + 1;
}

// Cards that may be taken from the previous discard: any card of a set, the ends of a run.
export function takeable(top) {
  if (!top.length) return [];
  if (!isRun(top)) return [...new Set(top)];
  return top.length > 1 ? [top[0], top.at(-1)] : [top[0]];
}

function deal(s, rng, starter) {
  const deck = shuffle(frenchDeck(s.settings.jokers), rng);
  for (const p of s.players) p.hand = p.out ? [] : deck.splice(0, s.settings.handSize);
  s.top = [deck.shift()];
  s.deck = deck; s.pile = [];
  s.turn = starter; s.starter = starter; s.phase = 'play';
  s.round++;
  log(s, `Round ${s.round} — ${s.players[starter].name} starts.`);
}

export function setup(players, settings, rng) {
  const s = {
    settings: clean(settings),
    players: players.map(p => ({ name: p.name, avatar: p.avatar, hand: [], score: 0, out: false })),
    deck: [], pile: [], top: [], turn: 0, starter: 0, round: 0, phase: 'play',
    lastCall: null, history: [], log: [], over: null,
  };
  deal(s, rng, 0);
  s.startEvents = [{ type: 'deal' }];
  return s;
}

function finishIfDone(s, ev) {
  const left = alive(s);
  if (left.length > 1) return false;
  const ranking = s.players.map((p, i) => ({ seat: i, score: p.score, out: p.out })).sort((a, b) => (a.out - b.out) || (a.score - b.score));
  const winner = left.length ? left[0] : ranking[0].seat;
  s.over = { winner, ranking };
  s.phase = 'over';
  ev.push({ type: 'win', seat: winner });
  log(s, `🏆 ${s.players[winner].name} wins the game!`);
  return true;
}

function callYaniv(s, seat, ev) {
  const st = s.settings;
  const totals = s.players.map(p => (p.out ? null : handValue(p.hand)));
  const mine = totals[seat];
  const others = alive(s).filter(i => i !== seat);
  const low = Math.min(...others.map(i => totals[i]));
  const asaf = low <= mine ? others.filter(i => totals[i] === low) : [];
  const delta = s.players.map(() => 0);
  for (const i of alive(s)) delta[i] = totals[i];
  if (asaf.length) { delta[seat] = mine + st.asaf; for (const i of asaf) delta[i] = 0; }
  else delta[seat] = 0;
  const lucky = [], outNow = [];
  for (const i of alive(s)) {
    const p = s.players[i];
    p.score += delta[i];
    if (delta[i] > 0 && st.lucky && p.score % st.lucky === 0) { p.score -= 50; lucky.push(i); }
    if (p.score > st.limit) { p.out = true; outNow.push(i); }
  }
  const hands = s.players.map(p => p.hand.slice());
  s.lastCall = { caller: seat, totals, asaf, delta, lucky, out: outNow, hands, scores: s.players.map(p => p.score) };
  s.history.push(delta);
  ev.push({ type: 'yaniv', seat, total: mine });
  if (asaf.length) ev.push({ type: 'asaf', seats: asaf });
  ev.push({ type: 'reveal' });
  log(s, `📣 ${s.players[seat].name} called Yaniv with ${mine}.`);
  if (asaf.length) log(s, `💥 Asaf! ${asaf.map(i => s.players[i].name).join(' & ')} had ${low}. ${s.players[seat].name} gets +${mine + st.asaf}.`);
  for (const i of lucky) log(s, `🍀 ${s.players[i].name} landed exactly on ${s.players[i].score + 50} and drops to ${s.players[i].score}.`);
  for (const i of outNow) { ev.push({ type: 'out', seat: i }); log(s, `❌ ${s.players[i].name} is out with ${s.players[i].score}.`); }
  const roundWinner = asaf.length ? asaf[0] : seat;
  s.starter = s.players[roundWinner].out ? nextAlive(s, roundWinner) : roundWinner;
  s.phase = 'reveal';
  finishIfDone(s, ev);
}

const MOVES = {
  yaniv(s, seat, mv, rng, ev) {
    if (s.phase !== 'play') fail('Not now');
    if (s.turn !== seat) fail(`It’s ${s.players[s.turn].name}’s turn`);
    const t = handValue(s.players[seat].hand);
    if (t > s.settings.yanivAt) fail(`You need ${s.settings.yanivAt} or less to call Yaniv (you have ${t})`);
    callYaniv(s, seat, ev);
  },
  play(s, seat, mv, rng, ev) {
    if (s.phase !== 'play') fail('Not now');
    if (s.turn !== seat) fail(`It’s ${s.players[s.turn].name}’s turn`);
    const p = s.players[seat];
    const cards = Array.isArray(mv.cards) ? mv.cards.map(String) : [];
    const group = arrangeGroup(cards);
    if (!group) fail('Discard one card, a set of the same rank, or a run of 3+ in one suit');
    const hand = p.hand.slice();
    if (!takeCards(hand, cards)) fail('You don’t have those cards');
    let drew;
    if (mv.take === 'deck') {
      if (!s.deck.length) {
        if (!s.pile.length) fail('The deck is empty — take from the discard');
        s.deck = shuffle(s.pile, rng); s.pile = [];
        ev.push({ type: 'shuffle' });
      }
      drew = s.deck.shift();
    } else {
      if (!takeable(s.top).includes(mv.take)) fail('You can only take an end card of the last discard');
      drew = mv.take;
    }
    const rest = s.top.slice();
    if (mv.take !== 'deck') rest.splice(rest.indexOf(drew), 1);
    s.pile.push(...rest);
    s.top = group;
    hand.push(drew);
    p.hand = hand;
    ev.push({ type: 'play', seat, cards: group, take: mv.take === 'deck' ? 'deck' : drew, drew });
    log(s, `${p.name} threw ${group.map(cardName).join(' ')} and ${mv.take === 'deck' ? 'drew from the deck' : `took ${cardName(drew)}`}.`);
    if (s.settings.slap && mv.take === 'deck' && canSlap(group, drew)) {
      s.phase = 'slap'; s.slap = { seat, card: drew };       // they may smack it down before the next player goes
      return;
    }
    s.turn = nextAlive(s, seat);
  },
  slap(s, seat, mv, rng, ev) {
    if (s.phase !== 'slap' || s.slap?.seat !== seat) fail('Nothing to smack down');
    const p = s.players[seat], card = s.slap.card;
    if (!takeCards(p.hand, [card])) fail('You don’t have that card any more');
    s.top = arrangeGroup([...s.top, card]) || [...s.top, card];
    ev.push({ type: 'slap', seat, card });
    log(s, `💥 ${p.name} smacked down ${cardName(card)}!`);
    s.phase = 'play'; s.slap = null;
    s.turn = nextAlive(s, seat);
  },
  keep(s, seat) {
    if (s.phase !== 'slap' || s.slap?.seat !== seat) fail('Nothing to keep');
    s.phase = 'play'; s.slap = null;
    s.turn = nextAlive(s, seat);
  },
  next(s, seat, mv, rng, ev) {
    if (s.phase !== 'reveal') fail('The round is still going');
    deal(s, rng, s.starter);
    ev.push({ type: 'deal' });
  },
  resign(s, seat, mv, rng, ev) {
    const p = s.players[seat];
    s.pile.push(...p.hand);
    p.out = true; p.hand = [];
    ev.push({ type: 'out', seat });
    log(s, `${p.name} left the game.`);
    if (finishIfDone(s, ev)) return;
    if (s.phase === 'slap' && s.slap?.seat === seat) { s.phase = 'play'; s.slap = null; }
    if (s.turn === seat) s.turn = nextAlive(s, seat);
    if (s.starter === seat) s.starter = nextAlive(s, seat);
  },
};

export function move(state, seat, mv, rng) {
  if (state.over) fail('The game is over');
  const p = state.players[seat];
  if (!p) fail('You’re watching this game');
  if (p.out) fail('You’re out of this game');
  const fn = mv && Object.hasOwn(MOVES, mv.type) ? MOVES[mv.type] : null;
  if (!fn) fail('Unknown move');
  const ev = [];
  fn(state, seat, mv, rng, ev);
  return { state, events: ev };
}

export function waitingFor(s) {
  if (s.over) return [];
  if (s.phase === 'reveal') return [s.starter];
  if (s.phase === 'slap') return [s.slap.seat];
  return [s.turn];
}

export function view(s, seat) {
  return {
    ...s,
    deck: s.deck.length, pile: s.pile.length,
    slap: s.slap ? { seat: s.slap.seat, card: s.slap.seat === seat ? s.slap.card : null } : null,
    players: s.players.map((p, i) => ({ ...p, hand: i === seat ? p.hand : null, count: p.hand.length })),
  };
}

// The card someone drew from the deck is only shown to them.
export function viewEvents(events, seat) {
  return events.map(e => (e.type === 'play' && e.take === 'deck' && e.seat !== seat ? { ...e, drew: null } : e));
}

export function summary(s) {
  if (s.over) return `${s.players[s.over.winner].name} won`;
  return `Round ${s.round}`;
}

export function animTime(events) {
  let t = 0;
  for (const e of events) {
    if (e.type === 'deal') t += 1400;
    else if (e.type === 'play') t += 900;
    else if (e.type === 'slap') t += 700;
    else if (e.type === 'reveal') t += 4200;
    else if (e.type === 'win') t += 1000;
  }
  return t;
}

// ---------------------------------------------------------------- bots
function potential(hand) {
  // reward pairs/sets and near-runs that can be dumped together later
  let bonus = 0;
  const byRank = {};
  for (const c of hand) if (!isJoker(c)) (byRank[rankOf(c)] ||= []).push(c);
  for (const cs of Object.values(byRank)) if (cs.length > 1) bonus += cardValue(cs[0]) * (cs.length - 1) * 0.6;
  return bonus;
}
function legalGroups(hand) {
  const seen = new Set(), out = [];
  for (const sub of subsets(hand)) {
    const g = arrangeGroup(sub);
    if (!g) continue;
    const key = sub.slice().sort().join(',');
    if (seen.has(key)) continue;
    seen.add(key); out.push(sub);
  }
  return out;
}
export function bot(s, seat, level, rng) {
  if (s.phase === 'reveal') return { type: 'next' };
  if (s.phase === 'slap') return { type: level === 'easy' && rng() < 0.3 ? 'keep' : 'slap' };
  const me = s.players[seat], hand = me.hand, total = handValue(hand);
  if (!hand.length) return { type: 'yaniv' };
  const opp = alive(s).filter(i => i !== seat);
  const minOpp = Math.min(...opp.map(i => s.players[i].count));
  if (total <= s.settings.yanivAt) {
    if (level === 'easy' && rng() < 0.65) return { type: 'yaniv' };
    if (level === 'normal') return { type: 'yaniv' };
    if (level === 'hard' && (total <= 2 || minOpp >= 3 || total <= minOpp || rng() < 0.3)) return { type: 'yaniv' };
  }
  const groups = legalGroups(hand);
  const takes = takeable(s.top);
  if (level === 'easy' && rng() < 0.5) {
    const g = rng() < 0.5 ? groups[Math.floor(rng() * groups.length)] : groups.sort((a, b) => handValue(b) - handValue(a))[0];
    const low = takes.find(c => cardValue(c) <= 2);
    return { type: 'play', cards: g, take: low && rng() < 0.5 ? low : 'deck' };
  }
  const deckEV = level === 'hard' ? 6.2 : 6.5;
  let best = null;
  for (const g of groups) {
    const rest = hand.slice(); takeCards(rest, g);
    const options = [['deck', deckEV], ...takes.map(c => [c, cardValue(c)])];
    for (const [take, val] of options) {
      const after = take === 'deck' ? rest : [...rest, take];
      let score = handValue(after) + (take === 'deck' ? val : 0) - (level === 'hard' ? potential(after) : 0);
      if (level !== 'hard' && take !== 'deck' && val > 3) score += 2;   // normal bots rarely take high cards
      if (take !== 'deck' && handValue(after) >= total) score += 6;        // swapping like for like gets nowhere: draw instead
      if (!best || score < best.score - 1e-9) best = { score, g, take };
    }
  }
  return { type: 'play', cards: best.g, take: best.take };
}
export function check(s) {
  const n = s.deck.length + s.pile.length + s.top.length + s.players.reduce((t, p) => t + p.hand.length, 0);
  if (!s.over && (s.phase === 'play' || s.phase === 'slap') && n !== 52 + s.settings.jokers) throw new Error('card count ' + n);
}

export { GameError };
export default {
  id: 'yaniv', name: 'Yaniv', emoji: '🃏', kind: 'cards',
  blurb: 'Get your hand as low as you can, then shout Yaniv — unless someone Asafs you.',
  minPlayers: 2, maxPlayers: 6, defaultPlayers: 4,
  settings: SETTINGS, defaultSettings,
  setup, move, waitingFor, view, viewEvents, summary, animTime, bot, check,
  resignMove: { type: 'resign' },
  ui: './yaniv/ui.js',
};
