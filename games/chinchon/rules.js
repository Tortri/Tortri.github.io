// Chinchón — rules and bots. Pure JS (browser + server). Spanish deck.
// Each turn: draw (deck or discard pile), then discard one card — or close the round if your other 7
// cards are all in combinations except at most one low card. Combinations: 3–4 of the same number,
// or 3+ in a row of the same suit (jokers wild). Points left over count against you; over the limit, you're out.
import { spanishDeck, shuffle, rankOf, suitOf, isJoker, takeCards, fail, GameError, cardName } from '../shared/cards.js';

const opt = (vals, fmt = v => String(v)) => vals.map(v => ({ value: v, label: fmt(v) }));
const SETTINGS = [
  { key: 'limit', label: 'Out at', type: 'choice', default: 100, options: opt([50, 75, 100], v => `over ${v}`),
    hint: 'Go over this score and you’re out. Last one in wins.' },
  { key: 'closeWith', label: 'Close with a loose card up to', type: 'choice', default: 3, options: opt([0, 1, 3, 5]),
    hint: 'To close, all your cards but at most one must be in combinations, and that one may be worth this much.' },
  { key: 'deck', label: 'Deck', type: 'choice', default: 40, options: [{ value: 40, label: '40 cards' }, { value: 48, label: '48 (with 8s and 9s)' }] },
  { key: 'jokers', label: 'Jokers', type: 'choice', default: 2, options: opt([0, 2]) },
];
export function defaultSettings() { return Object.fromEntries(SETTINGS.map(s => [s.key, s.default])); }
function clean(input = {}) {
  const out = defaultSettings();
  for (const s of SETTINGS) if (s.options.some(o => o.value === input[s.key])) out[s.key] = input[s.key];
  return out;
}

const HAND = 7;
const JOKER_POINTS = 25;
const MAX_ROUNDS = 60; // safety net so a game always ends
export const cardPoints = c => (isJoker(c) ? JOKER_POINTS : Math.min(10, rankOf(c)));
const order = deck => (deck === 48 ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [1, 2, 3, 4, 5, 6, 7, 10, 11, 12]);
const log = (s, text) => { s.log.push(text); if (s.log.length > 60) s.log.splice(0, s.log.length - 60); };
const alive = s => s.players.map((p, i) => i).filter(i => !s.players[i].out);
const nextAlive = (s, i) => { const n = s.players.length; for (let k = 1; k <= n; k++) { const j = (i + k) % n; if (!s.players[j].out) return j; } return i; };

// ---------------------------------------------------------------- combinations
function isMeld(cards, deck) {
  if (cards.length < 3) return false;
  const nat = cards.filter(c => !isJoker(c)), jok = cards.length - nat.length;
  if (!nat.length) return false;
  if (cards.length <= 4 && nat.every(c => rankOf(c) === rankOf(nat[0]))) return true;   // set
  if (!nat.every(c => suitOf(c) === suitOf(nat[0]))) return false;                      // run
  const ord = order(deck);
  const idx = nat.map(c => ord.indexOf(rankOf(c))).sort((a, b) => a - b);
  for (let i = 1; i < idx.length; i++) if (idx[i] === idx[i - 1]) return false;
  const span = idx.at(-1) - idx[0] + 1;
  return span - nat.length <= jok && cards.length <= ord.length;
}

// Best split of a hand into combinations, minimising leftover points.
// Returns { melds: [[cards]], loose: [cards], points }.
export function bestMelds(hand, deck = 40) {
  const n = hand.length;
  const cands = [];
  for (let m = 1; m < 1 << n; m++) {
    let bits = 0;
    for (let x = m; x; x &= x - 1) bits++;
    if (bits < 3) continue;
    const cs = [];
    for (let i = 0; i < n; i++) if (m & (1 << i)) cs.push(hand[i]);
    if (isMeld(cs, deck)) cands.push(m);
  }
  const memo = new Map();
  const solve = mask => {
    if (!mask) return { points: 0, melds: [], loose: [] };
    if (memo.has(mask)) return memo.get(mask);
    const low = mask & -mask, i = 31 - Math.clz32(low);
    let r = solve(mask & ~low);
    let best = { points: r.points + cardPoints(hand[i]), melds: r.melds, loose: [...r.loose, hand[i]] };
    for (const c of cands) {
      if ((c & low) && (c & mask) === c) {
        r = solve(mask & ~c);
        if (r.points < best.points || (r.points === best.points && r.loose.length < best.loose.length)) {
          const cs = []; for (let k = 0; k < n; k++) if (c & (1 << k)) cs.push(hand[k]);
          best = { points: r.points, melds: [cs, ...r.melds], loose: r.loose };
        }
      }
    }
    memo.set(mask, best);
    return best;
  };
  return solve((1 << n) - 1);
}
export function isChinchon(hand, deck = 40) {
  if (hand.length !== HAND || hand.some(isJoker)) return false;
  if (!hand.every(c => suitOf(c) === suitOf(hand[0]))) return false;
  const ord = order(deck), idx = hand.map(c => ord.indexOf(rankOf(c))).sort((a, b) => a - b);
  return idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
}
export function canCloseWith(hand7, closeWith, deck) {
  const b = bestMelds(hand7, deck);
  return b.loose.length === 0 || (b.loose.length === 1 && cardPoints(b.loose[0]) <= closeWith);
}
// Sort a meld for display (runs in order, jokers in the gaps).
export function arrangeMeld(cards, deck = 40) {
  const nat = cards.filter(c => !isJoker(c)), jok = cards.filter(isJoker);
  if (nat.every(c => rankOf(c) === rankOf(nat[0]))) return [...nat, ...jok];
  const ord = order(deck);
  const sorted = nat.slice().sort((a, b) => ord.indexOf(rankOf(a)) - ord.indexOf(rankOf(b)));
  const out = [];
  for (let k = 0; k < sorted.length; k++) {
    if (k) for (let g = ord.indexOf(rankOf(sorted[k - 1])) + 1; g < ord.indexOf(rankOf(sorted[k])); g++) out.push(jok.pop());
    out.push(sorted[k]);
  }
  return [...out, ...jok];
}
// Cards another player can lay off onto the closer's combinations.
function layOff(loose, melds, deck) {
  const ms = melds.map(m => m.slice());
  const left = [];
  for (const c of loose.slice().sort((a, b) => cardPoints(b) - cardPoints(a))) {
    const k = ms.findIndex(m => isMeld([...m, c], deck));
    if (k >= 0) ms[k].push(c); else left.push(c);
  }
  return left;
}

// ---------------------------------------------------------------- flow
function deal(s, rng, starter) {
  const deck = shuffle(spanishDeck(s.settings.deck, s.settings.jokers), rng);
  for (const p of s.players) p.hand = p.out ? [] : deck.splice(0, HAND);
  s.discard = [deck.shift()];
  s.deck = deck;
  s.turn = starter; s.starter = starter; s.phase = 'draw';
  s.round++;
  log(s, `Round ${s.round} — ${s.players[starter].name} starts.`);
}

export function setup(players, settings, rng) {
  const s = {
    settings: clean(settings),
    players: players.map(p => ({ name: p.name, avatar: p.avatar, hand: [], score: 0, out: false })),
    deck: [], discard: [], turn: 0, starter: 0, round: 0, phase: 'draw',
    lastRound: null, history: [], log: [], over: null,
  };
  deal(s, rng, 0);
  s.startEvents = [{ type: 'deal' }];
  return s;
}

function finish(s, ev, winner, reason) {
  const ranking = s.players.map((p, i) => ({ seat: i, score: p.score, out: p.out })).sort((a, b) => (a.out - b.out) || (a.score - b.score));
  s.over = { winner, reason, ranking };
  s.phase = 'over';
  ev.push({ type: 'win', seat: winner, reason });
  log(s, reason === 'chinchon' ? `🏆 CHINCHÓN! ${s.players[winner].name} wins on the spot!` : `🏆 ${s.players[winner].name} wins the game!`);
}

function closeRound(s, seat, hand7, ev) {
  const deck = s.settings.deck;
  if (isChinchon(hand7, deck)) {
    s.lastRound = { closer: seat, chinchon: true, hands: s.players.map((p, i) => (i === seat ? hand7 : p.hand.slice())), melds: [], loose: [], delta: s.players.map(() => 0) };
    ev.push({ type: 'close', seat, chinchon: true });
    ev.push({ type: 'reveal' });
    return finish(s, ev, seat, 'chinchon');
  }
  const closer = bestMelds(hand7, deck);
  const delta = s.players.map(() => 0), melds = [], loose = [], hands = [];
  for (const i of s.players.keys()) {
    const p = s.players[i];
    hands[i] = i === seat ? hand7 : p.hand.slice();
    if (p.out) { melds[i] = []; loose[i] = []; continue; }
    if (i === seat) {
      melds[i] = closer.melds; loose[i] = closer.loose;
      delta[i] = closer.loose.length ? closer.points : -10;
    } else {
      const b = bestMelds(p.hand, deck);
      melds[i] = b.melds;
      loose[i] = layOff(b.loose, closer.melds, deck);
      delta[i] = loose[i].reduce((t, c) => t + cardPoints(c), 0);
    }
  }
  const outNow = [];
  for (const i of alive(s)) {
    s.players[i].score += delta[i];
    if (s.players[i].score > s.settings.limit) { s.players[i].out = true; outNow.push(i); }
  }
  s.lastRound = { closer: seat, chinchon: false, hands, melds, loose, delta, scores: s.players.map(p => p.score) };
  s.history.push(delta);
  ev.push({ type: 'close', seat, minus10: !closer.loose.length });
  ev.push({ type: 'reveal' });
  log(s, `🔒 ${s.players[seat].name} closed${closer.loose.length ? '' : ' with everything combined: −10'}!`);
  for (const i of outNow) { ev.push({ type: 'out', seat: i }); log(s, `❌ ${s.players[i].name} is out with ${s.players[i].score}.`); }
  const left = alive(s);
  if (left.length <= 1) {
    const w = left.length ? left[0] : s.players.map((p, i) => i).sort((a, b) => s.players[a].score - s.players[b].score)[0];
    return finish(s, ev, w, 'last');
  }
  if (s.round >= MAX_ROUNDS) {
    log(s, `That was round ${MAX_ROUNDS} — the lowest score wins.`);
    return finish(s, ev, left.sort((a, b) => s.players[a].score - s.players[b].score)[0], 'rounds');
  }
  s.starter = nextAlive(s, s.starter);
  s.phase = 'reveal';
}

const MOVES = {
  draw(s, seat, mv, rng, ev) {
    if (s.phase !== 'draw' || s.turn !== seat) fail(s.turn === seat ? 'Discard a card first' : `It’s ${s.players[s.turn].name}’s turn`);
    const p = s.players[seat];
    let card;
    if (mv.from === 'pile') {
      if (!s.discard.length) fail('The discard pile is empty');
      card = s.discard.pop();
    } else {
      if (!s.deck.length) {
        const top = s.discard.pop();
        s.deck = shuffle(s.discard, rng); s.discard = top ? [top] : [];
        ev.push({ type: 'shuffle' });
        if (!s.deck.length) fail('No cards left to draw');
      }
      card = s.deck.shift();
    }
    p.hand.push(card);
    s.phase = 'discard';
    ev.push({ type: 'draw', seat, from: mv.from === 'pile' ? 'pile' : 'deck', card });
    log(s, mv.from === 'pile' ? `${p.name} took ${cardName(card)} from the pile.` : `${p.name} drew from the deck.`);
  },
  discard(s, seat, mv, rng, ev) {
    if (s.phase !== 'discard' || s.turn !== seat) fail('Draw a card first');
    const p = s.players[seat];
    const card = String(mv.card);
    if (!takeCards(p.hand, [card])) fail('You don’t have that card');
    if (mv.close) {
      if (!canCloseWith(p.hand, s.settings.closeWith, s.settings.deck)) {
        p.hand.push(card);
        fail(s.settings.closeWith ? `To close, all cards but one must be combined, and that one worth ${s.settings.closeWith} or less` : 'To close, all your other cards must be combined');
      }
      s.discard.push(card);
      ev.push({ type: 'discard', seat, card, close: true });
      log(s, `${p.name} put down ${cardName(card)}.`);
      return closeRound(s, seat, p.hand.slice(), ev);
    }
    s.discard.push(card);
    ev.push({ type: 'discard', seat, card });
    log(s, `${p.name} threw ${cardName(card)}.`);
    s.turn = nextAlive(s, seat);
    s.phase = 'draw';
  },
  next(s, seat, mv, rng, ev) {
    if (s.phase !== 'reveal') fail('The round is still going');
    deal(s, rng, s.starter);
    ev.push({ type: 'deal' });
  },
  resign(s, seat, mv, rng, ev) {
    const p = s.players[seat];
    s.deck.push(...p.hand);
    p.out = true; p.hand = [];
    ev.push({ type: 'out', seat });
    log(s, `${p.name} left the game.`);
    const left = alive(s);
    if (left.length <= 1) return finish(s, ev, left[0] ?? seat, 'last');
    if (s.turn === seat) { s.turn = nextAlive(s, seat); if (s.phase === 'discard') s.phase = 'draw'; }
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
  return [s.turn];
}

export function view(s, seat) {
  return {
    ...s,
    deck: s.deck.length,
    discard: s.discard.slice(-1), discardCount: s.discard.length,
    players: s.players.map((p, i) => ({ ...p, hand: i === seat ? p.hand : null, count: p.hand.length })),
  };
}
export function viewEvents(events, seat) {
  return events.map(e => (e.type === 'draw' && e.from === 'deck' && e.seat !== seat ? { ...e, card: null } : e));
}
export function summary(s) { return s.over ? `${s.players[s.over.winner].name} won` : `Round ${s.round}`; }
export function animTime(events) {
  let t = 0;
  for (const e of events) {
    if (e.type === 'deal') t += 1400;
    else if (e.type === 'draw' || e.type === 'discard') t += 650;
    else if (e.type === 'reveal') t += 4500;
  }
  return t;
}

// ---------------------------------------------------------------- bots
export function bot(s, seat, level, rng) {
  if (s.phase === 'reveal') return { type: 'next' };
  const me = s.players[seat], deck = s.settings.deck;
  const top = s.discard[0];
  if (s.phase === 'draw') {
    if (!top) return { type: 'draw', from: 'deck' };
    if (level === 'easy') return { type: 'draw', from: rng() < 0.25 ? 'pile' : 'deck' };
    // take the discard if it makes the best 7-card hand clearly better
    const bestAfter = h => Math.min(...h.map((c, i) => bestMelds(h.filter((_, k) => k !== i), deck).points));
    const now = bestMelds(me.hand, deck).points;
    const withTop = bestAfter([...me.hand, top]);
    const gain = now - withTop;
    const closes = [...me.hand, top].some((c, i, h) => canCloseWith(h.filter((_, k) => k !== i), s.settings.closeWith, deck));
    return { type: 'draw', from: closes || gain >= (level === 'hard' ? 3 : 6) || isJoker(top) ? 'pile' : 'deck' };
  }
  // discard phase: 8 cards
  const options = me.hand.map(c => {
    const rest = me.hand.slice(); rest.splice(rest.indexOf(c), 1);
    const b = bestMelds(rest, deck);
    return { c, b, rest };
  });
  const closers = options.filter(o => canCloseWith(o.rest, s.settings.closeWith, deck) && !isJoker(o.c));
  if (closers.length && (level !== 'easy' || rng() < 0.6)) {
    closers.sort((a, b) => a.b.points - b.b.points);
    const best = closers[0];
    return { type: 'discard', card: best.c, close: true };
  }
  if (level === 'easy' && rng() < 0.4) {
    const nonJ = me.hand.filter(c => !isJoker(c));
    return { type: 'discard', card: nonJ[Math.floor(rng() * nonJ.length)] || me.hand[0] };
  }
  // keep cards that are close to a combination (pairs, same suit nearby); drop lonely ones
  const ord = order(deck);
  const lonely = c => !isJoker(c) && !me.hand.some(o => o !== c && !isJoker(o) &&
    (rankOf(o) === rankOf(c) || (suitOf(o) === suitOf(c) && Math.abs(ord.indexOf(rankOf(o)) - ord.indexOf(rankOf(c))) <= 2)));
  const score = o => o.b.points + (level === 'easy' ? 0 : o.b.loose.filter(x => x !== o.c && !lonely(x)).length * -2 + (lonely(o.c) ? -4 : 0));
  if (rng() < 0.08) options.sort(() => rng() - 0.5);
  else options.sort((a, b) => (score(a) - score(b)) || (cardPoints(b.c) - cardPoints(a.c)) || (isJoker(a.c) - isJoker(b.c)));
  const pick = options.find(o => !isJoker(o.c)) || options[0];
  return { type: 'discard', card: pick.c };
}
export function check(s) {
  if (s.over || s.phase === 'reveal') return;
  const n = s.deck.length + s.discard.length + s.players.reduce((t, p) => t + p.hand.length, 0);
  if (n !== s.settings.deck + s.settings.jokers) throw new Error('card count ' + n);
}

export { GameError };
export default {
  id: 'chinchon', name: 'Chinchón', emoji: '🂡', kind: 'cards',
  blurb: 'Spanish deck rummy: build combinations, close the round, and keep your points low.',
  minPlayers: 2, maxPlayers: 5, defaultPlayers: 4,
  settings: SETTINGS, defaultSettings,
  setup, move, waitingFor, view, viewEvents, summary, animTime, bot, check,
  resignMove: { type: 'resign' },
  ui: './chinchon/ui.js',
};
