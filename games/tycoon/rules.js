// World Tycoon — rules. Pure JavaScript, no DOM: the same file runs in the browser and on the server
// (games-backend), which is the only one allowed to apply moves. Every move goes through move().
import { BOARD, GROUPS, CARDS, AIRPORT_RENT, JAIL_POS, JAIL_FINE } from './data.js';

const N_SPACES = BOARD.length;
const OWNABLE = new Set(['city', 'airport', 'utility']);
const AIRPORTS = BOARD.map((s, i) => (s.type === 'airport' ? i : -1)).filter(i => i >= 0);
const UTILITIES = BOARD.map((s, i) => (s.type === 'utility' ? i : -1)).filter(i => i >= 0);
const GROUP_POS = {};
BOARD.forEach((s, i) => { if (s.group) (GROUP_POS[s.group] ||= []).push(i); });

const money = n => '$' + Math.round(n).toLocaleString('en-US');
class GameError extends Error { constructor(msg) { super(msg); this.user = true; } }
const fail = msg => { throw new GameError(msg); };

// ---------------------------------------------------------------- settings
const SETTINGS = [
  { key: 'targetWorth', label: 'Net worth to win', type: 'choice', default: 5000,
    options: [{ value: 0, label: 'Off' }, { value: 3000, label: '$3,000' }, { value: 5000, label: '$5,000' }, { value: 8000, label: '$8,000' }, { value: 12000, label: '$12,000' }],
    hint: 'First to reach it at the end of a turn wins.' },
  { key: 'maxRounds', label: 'Rounds', type: 'choice', default: 40,
    options: [{ value: 0, label: 'No limit' }, { value: 15, label: '15' }, { value: 25, label: '25' }, { value: 40, label: '40' }, { value: 60, label: '60' }],
    hint: 'When the last round ends, the richest player wins.' },
  { key: 'startCash', label: 'Starting cash', type: 'choice', default: 1500,
    options: [1000, 1500, 2000, 3000].map(v => ({ value: v, label: money(v) })) },
  { key: 'goSalary', label: 'Salary for passing GO', type: 'choice', default: 200,
    options: [100, 200, 300, 400].map(v => ({ value: v, label: money(v) })) },
  { key: 'auctions', label: 'Auctions', type: 'toggle', default: true,
    hint: 'If someone skips buying a city, everyone can bid on it.' },
  { key: 'jackpot', label: 'Beach Break jackpot', type: 'toggle', default: false,
    hint: 'Taxes and fees pile up; whoever lands on Beach Break takes them.' },
];

export function defaultSettings() {
  return Object.fromEntries(SETTINGS.map(s => [s.key, s.default]));
}
function cleanSettings(input = {}) {
  const out = defaultSettings();
  for (const s of SETTINGS) {
    const v = input[s.key];
    if (s.type === 'toggle' && typeof v === 'boolean') out[s.key] = v;
    if (s.type === 'choice' && s.options.some(o => o.value === v)) out[s.key] = v;
  }
  return out;
}

// ---------------------------------------------------------------- helpers
const isOwnable = pos => OWNABLE.has(BOARD[pos]?.type);
const active = s => s.players.map((p, i) => i).filter(i => !s.players[i].bankrupt);
const nm = (s, seat) => s.players[seat]?.name ?? 'Bank';
function die(rng) { return 1 + Math.floor(rng() * 6); }
function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function log(C, text) { C.s.log.push(text); if (C.s.log.length > 80) C.s.log.splice(0, C.s.log.length - 80); }

export function ownsGroup(s, seat, group) {
  return GROUP_POS[group].every(p => s.props[p].owner === seat);
}
function groupHasBuildings(s, group) { return GROUP_POS[group].some(p => s.props[p].houses > 0); }
export function groupOf(pos) { return GROUP_POS[BOARD[pos].group] || []; }

export function rentFor(s, pos, { double = false, utilMult = 0, diceTotal = 0 } = {}) {
  const sp = BOARD[pos], pr = s.props[pos];
  if (pr.owner === null || pr.mortgaged) return 0;
  let rent = 0;
  if (sp.type === 'city') {
    rent = pr.houses > 0 ? sp.rent[pr.houses] : sp.rent[0] * (ownsGroup(s, pr.owner, sp.group) ? 2 : 1);
  } else if (sp.type === 'airport') {
    rent = AIRPORT_RENT[AIRPORTS.filter(p => s.props[p].owner === pr.owner).length];
  } else if (sp.type === 'utility') {
    const both = UTILITIES.every(p => s.props[p].owner === pr.owner);
    rent = diceTotal * (utilMult || (both ? 10 : 4));
  }
  return double ? rent * 2 : rent;
}

export function worth(s, seat) {
  const p = s.players[seat];
  if (p.bankrupt) return 0;
  let w = p.cash;
  for (const [pos, pr] of Object.entries(s.props)) {
    if (pr.owner !== seat) continue;
    const sp = BOARD[pos];
    w += pr.mortgaged ? sp.price / 2 : sp.price;
    if (pr.houses) w += pr.houses * GROUPS[sp.group].house;
  }
  return w;
}

export const unmortgageCost = pos => Math.ceil(BOARD[pos].price / 2 * 1.1);

// Checks return an error message, or null when allowed. Used by move() and by the UI to grey out buttons.
export function canBuild(s, seat, pos) {
  const sp = BOARD[pos], pr = s.props[pos];
  if (!sp || sp.type !== 'city') return 'Only cities can have houses';
  if (pr.owner !== seat) return 'You don’t own it';
  if (!ownsGroup(s, seat, sp.group)) return 'Own the whole colour set first';
  if (groupOf(pos).some(p => s.props[p].mortgaged)) return 'Pay off the mortgages in this set first';
  if (pr.houses >= 5) return 'It already has a hotel';
  if (pr.houses > Math.min(...groupOf(pos).map(p => s.props[p].houses))) return 'Build evenly across the set';
  if (s.players[seat].cash < GROUPS[sp.group].house) return 'Not enough cash';
  return null;
}
export function canSell(s, seat, pos) {
  const sp = BOARD[pos], pr = s.props[pos];
  if (!sp || sp.type !== 'city' || pr.owner !== seat) return 'You don’t own it';
  if (pr.houses === 0) return 'Nothing to sell';
  if (pr.houses < Math.max(...groupOf(pos).map(p => s.props[p].houses))) return 'Sell evenly across the set';
  return null;
}
export function canMortgage(s, seat, pos) {
  const pr = s.props[pos];
  if (!isOwnable(pos) || pr.owner !== seat) return 'You don’t own it';
  if (pr.mortgaged) return 'Already mortgaged';
  if (BOARD[pos].type === 'city' && groupHasBuildings(s, BOARD[pos].group)) return 'Sell the houses in this set first';
  return null;
}
export function canUnmortgage(s, seat, pos) {
  const pr = s.props[pos];
  if (!isOwnable(pos) || pr.owner !== seat) return 'You don’t own it';
  if (!pr.mortgaged) return 'Not mortgaged';
  if (s.players[seat].cash < unmortgageCost(pos)) return 'Not enough cash';
  return null;
}
function tradeable(s, seat, pos) {
  if (!isOwnable(pos)) return 'That can’t be traded';
  if (s.props[pos].owner !== seat) return `${BOARD[pos].name} isn’t theirs any more`;
  if (BOARD[pos].type === 'city' && groupHasBuildings(s, BOARD[pos].group)) return `Sell the houses on the ${BOARD[pos].name} set first`;
  return null;
}

// ---------------------------------------------------------------- money
function feeDest(s) { return s.settings.jackpot ? 'pot' : 'bank'; }
function gain(C, seat, amount) {
  C.s.players[seat].cash += amount;
  C.ev.push({ type: 'cash', seat, amount });
}
function transfer(C, from, to, amount, why) {
  const s = C.s;
  s.players[from].cash -= amount;
  if (to === 'pot') s.pot += amount;
  else if (to !== 'bank') s.players[to].cash += amount;
  C.ev.push({ type: 'pay', from, to, amount });
  const dest = to === 'bank' ? 'the bank' : to === 'pot' ? 'the jackpot' : nm(s, to);
  log(C, `${nm(s, from)} paid ${money(amount)} to ${dest}${why ? ` (${why})` : ''}.`);
}
function charge(C, from, to, amount, why) {
  if (amount <= 0) return;
  const s = C.s;
  if (typeof to === 'number' && s.players[to].bankrupt) return;
  if (s.players[from].cash >= amount && !s.debts.some(d => d.from === from)) return transfer(C, from, to, amount, why);
  s.debts.push({ from, to, amount, why });
  C.ev.push({ type: 'debt', seat: from, amount });
  log(C, `${nm(s, from)} owes ${money(amount)} but is short on cash.`);
}
function settleDebts(C) {
  const s = C.s;
  for (let i = 0; i < s.debts.length;) {
    const d = s.debts[i];
    const earlier = s.debts.slice(0, i).some(e => e.from === d.from);
    if (!earlier && s.players[d.from].cash >= d.amount) { s.debts.splice(i, 1); transfer(C, d.from, d.to, d.amount, d.why); }
    else i++;
  }
}

// ---------------------------------------------------------------- movement
function moveTo(C, seat, to, { steps = null, salary = true, fly = false } = {}) {
  const s = C.s, p = s.players[seat], from = p.pos;
  const fwd = steps ?? ((to - from + N_SPACES) % N_SPACES);
  const passGo = salary && fwd > 0 && from + fwd >= N_SPACES && !(fly && to === JAIL_POS);
  p.pos = to;
  C.ev.push({ type: 'move', seat, from, to, steps: fwd, fly });
  if (passGo) {
    gain(C, seat, s.settings.goSalary);
    C.ev.push({ type: 'go', seat, amount: s.settings.goSalary });
    log(C, `${p.name} passed GO and collected ${money(s.settings.goSalary)}.`);
  }
}
function moveBack(C, seat, n) {
  const p = C.s.players[seat], from = p.pos;
  p.pos = (from - n + N_SPACES) % N_SPACES;
  C.ev.push({ type: 'move', seat, from, to: p.pos, steps: -n });
}
function sendToJail(C, seat) {
  const s = C.s, p = s.players[seat];
  const from = p.pos;
  p.pos = JAIL_POS; p.jail = true; p.jailTurns = 0;
  if (s.turn === seat) { s.again = false; s.doubles = 0; }
  C.ev.push({ type: 'move', seat, from, to: JAIL_POS, steps: 0, fly: true });
  C.ev.push({ type: 'jail', seat });
  log(C, `${p.name} was sent to Customs.`);
}

function land(C, seat, opts = {}) {
  const s = C.s, p = s.players[seat], pos = p.pos, sp = BOARD[pos];
  if (OWNABLE.has(sp.type)) {
    const pr = s.props[pos];
    if (pr.owner === null) {
      s.phase = 'buy'; s.pending = pos;
      return;
    }
    if (pr.owner === seat || pr.mortgaged) return;
    const diceTotal = s.dice ? s.dice[0] + s.dice[1] : 7;
    const rent = rentFor(s, pos, { ...opts, diceTotal });
    C.ev.push({ type: 'rent', seat, owner: pr.owner, pos, amount: rent });
    charge(C, seat, pr.owner, rent, `rent for ${sp.name}`);
    return;
  }
  switch (sp.type) {
    case 'tax': charge(C, seat, feeDest(s), sp.amount, sp.name); break;
    case 'trip': case 'post': drawCard(C, seat, sp.type); break;
    case 'gotojail': sendToJail(C, seat); break;
    case 'beach':
      if (s.pot > 0) {
        const pot = s.pot; s.pot = 0; gain(C, seat, pot);
        C.ev.push({ type: 'jackpot', seat, amount: pot });
        log(C, `${p.name} hit the Beach Break jackpot: ${money(pot)}!`);
      }
      break;
  }
}

function drawCard(C, seat, deck) {
  const s = C.s, p = s.players[seat];
  if (!s.decks[deck].length) return;
  const id = s.decks[deck].shift();
  const card = CARDS[id];
  if (card.a[0] !== 'pass') s.decks[deck].push(id);
  C.ev.push({ type: 'card', seat, deck, text: card.text });
  log(C, `${p.name} drew a ${deck === 'trip' ? 'Lucky Trip' : 'Postcard'}: “${card.text}”`);
  const [kind, x, y] = card.a;
  const others = active(s).filter(i => i !== seat);
  switch (kind) {
    case 'goto': moveTo(C, seat, x); land(C, seat); break;
    case 'airport': {
      const to = AIRPORTS.find(a => a > p.pos) ?? AIRPORTS[0];
      moveTo(C, seat, to); land(C, seat, { double: true }); break;
    }
    case 'utility': {
      const to = UTILITIES.find(u => u > p.pos) ?? UTILITIES[0];
      moveTo(C, seat, to); land(C, seat, { utilMult: 10 }); break;
    }
    case 'gain': gain(C, seat, x); break;
    case 'pay': charge(C, seat, feeDest(s), x, 'card'); break;
    case 'pass': p.cards.push(deck); break;
    case 'back': moveBack(C, seat, x); land(C, seat); break;
    case 'jail': sendToJail(C, seat); break;
    case 'repairs': {
      let total = 0;
      for (const pr of Object.values(s.props)) if (pr.owner === seat && pr.houses) total += pr.houses === 5 ? y : pr.houses * x;
      charge(C, seat, feeDest(s), total, 'repairs');
      break;
    }
    case 'payEach': for (const o of others) charge(C, seat, o, x, 'card'); break;
    case 'collectEach': for (const o of others) charge(C, o, seat, x, 'birthday'); break;
  }
}

// After a landing (or a buy/auction), decide what the current player does next.
function after(C) {
  const s = C.s;
  if (s.phase === 'buy' || s.phase === 'auction' || s.over) return;
  const p = s.players[s.turn];
  s.phase = s.again && !p.jail ? 'roll' : 'end';
}

function advanceTurn(C) {
  const s = C.s, n = s.players.length;
  let next = s.turn;
  do { next = (next + 1) % n; } while (s.players[next].bankrupt && next !== s.turn);
  if (next <= s.turn) {
    s.round++;
    if (s.settings.maxRounds && s.round > s.settings.maxRounds) return finishRichest(C, 'rounds');
  }
  s.turn = next; s.phase = 'roll'; s.again = false; s.doubles = 0; s.pending = null;
  C.ev.push({ type: 'turn', seat: next });
}

function finish(C, winner, reason) {
  const s = C.s;
  const ranking = s.players.map((p, i) => ({ seat: i, worth: worth(s, i), bankrupt: p.bankrupt }))
    .sort((a, b) => (a.bankrupt - b.bankrupt) || (b.worth - a.worth));
  s.over = { winner, reason, ranking };
  s.phase = 'over'; s.auction = null; s.pending = null; s.debts = []; s.offers = [];
  C.ev.push({ type: 'win', seat: winner, reason });
  const why = { last: 'is the last tycoon standing', target: `reached ${money(s.settings.targetWorth)}`, rounds: 'is the richest after the final round' }[reason];
  log(C, `🏆 ${nm(s, winner)} ${why}!`);
}
function finishRichest(C, reason) {
  const s = C.s;
  const best = active(s).sort((a, b) => worth(s, b) - worth(s, a))[0];
  finish(C, best, reason);
}

function bankrupt(C, seat, creditor) {
  const s = C.s, p = s.players[seat];
  let refund = 0;
  for (const [pos, pr] of Object.entries(s.props)) {
    if (pr.owner !== seat || !pr.houses) continue;
    refund += pr.houses * GROUPS[BOARD[pos].group].house / 2;
    pr.houses = 0;
  }
  p.cash += refund;
  const toPlayer = typeof creditor === 'number' && !s.players[creditor].bankrupt;
  for (const pr of Object.values(s.props)) {
    if (pr.owner !== seat) continue;
    if (toPlayer) pr.owner = creditor;
    else { pr.owner = null; pr.mortgaged = false; }
  }
  if (toPlayer) {
    s.players[creditor].cash += Math.max(0, p.cash);
    s.players[creditor].cards.push(...p.cards);
  } else {
    for (const d of p.cards) s.decks[d].push(d === 'trip' ? 't9' : 'p5');
  }
  p.cash = 0; p.cards = []; p.bankrupt = true; p.jail = false;
  s.debts = s.debts.filter(d => d.from !== seat && d.to !== seat);
  s.offers = s.offers.filter(o => o.from !== seat && o.to !== seat);
  C.ev.push({ type: 'bankrupt', seat, to: toPlayer ? creditor : 'bank' });
  log(C, `💥 ${p.name} is bankrupt${toPlayer ? ` — everything goes to ${nm(s, creditor)}` : ''}.`);

  const left = active(s);
  if (left.length <= 1) return finish(C, left[0] ?? seat, 'last');
  if (s.auction) {
    if (s.auction.bidder === seat) { s.auction.bidder = null; s.auction.bid = 0; }
    if (s.turn === seat) { s.auction = null; s.pending = null; }
    else checkAuction(C);
  }
  if (s.turn === seat) advanceTurn(C);
}

function checkAuction(C) {
  const s = C.s, a = s.auction;
  const waiting = active(s).filter(i => !a.passed.includes(i) && i !== a.bidder);
  if (waiting.length) return;
  const sp = BOARD[a.pos];
  if (a.bidder !== null) {
    s.props[a.pos].owner = a.bidder;
    C.ev.push({ type: 'buy', seat: a.bidder, pos: a.pos, price: a.bid, auction: true });
    log(C, `🔨 ${nm(s, a.bidder)} won ${sp.name} at auction.`);
    charge(C, a.bidder, 'bank', a.bid, 'auction');
  } else {
    log(C, `Nobody bid on ${sp.name}.`);
  }
  s.auction = null; s.pending = null; s.phase = 'end';
  after(C);
}

// ---------------------------------------------------------------- moves
function needTurn(C, seat, phase) {
  const s = C.s;
  if (s.turn !== seat) fail(`It’s ${nm(s, s.turn)}’s turn`);
  if (phase && s.phase !== phase) fail('You can’t do that right now');
  if (s.debts.length) fail('Waiting for debts to be paid');
}
function ownedPos(C, pos) {
  pos = Number(pos);
  if (!Number.isInteger(pos) || !isOwnable(pos)) fail('Unknown city');
  return pos;
}

const MOVES = {
  roll(C, seat) {
    needTurn(C, seat, 'roll');
    const s = C.s, p = s.players[seat];
    const d = [die(C.rng), die(C.rng)], total = d[0] + d[1], dbl = d[0] === d[1];
    s.dice = d;
    C.ev.push({ type: 'roll', seat, dice: d });
    if (p.jail) {
      s.again = false;
      if (dbl) {
        p.jail = false; p.jailTurns = 0;
        log(C, `${p.name} rolled doubles and left Customs.`);
      } else if (++p.jailTurns >= 3) {
        p.jail = false; p.jailTurns = 0;
        log(C, `${p.name} paid the fine after three tries.`);
        charge(C, seat, feeDest(s), JAIL_FINE, 'Customs fine');
      } else {
        log(C, `${p.name} rolled ${d[0]}+${d[1]} and stays in Customs.`);
        s.phase = 'end';
        return;
      }
    } else if (dbl) {
      if (++s.doubles >= 3) {
        log(C, `${p.name} rolled three doubles in a row. Suspicious!`);
        sendToJail(C, seat); s.phase = 'end';
        return;
      }
      s.again = true;
    } else s.again = false;
    log(C, `${p.name} rolled ${d[0]}+${d[1]}.`);
    moveTo(C, seat, (p.pos + total) % N_SPACES, { steps: total });
    land(C, seat);
    after(C);
  },
  payJail(C, seat) {
    needTurn(C, seat, 'roll');
    const s = C.s, p = s.players[seat];
    if (!p.jail) fail('You’re not in Customs');
    if (p.cash < JAIL_FINE) fail('Not enough cash for the fine');
    transfer(C, seat, feeDest(s), JAIL_FINE, 'Customs fine');
    p.jail = false; p.jailTurns = 0;
    C.ev.push({ type: 'free', seat });
  },
  useCard(C, seat) {
    needTurn(C, seat, 'roll');
    const s = C.s, p = s.players[seat];
    if (!p.jail) fail('You’re not in Customs');
    if (!p.cards.length) fail('You have no Customs pass');
    const deck = p.cards.pop();
    s.decks[deck].push(deck === 'trip' ? 't9' : 'p5');
    p.jail = false; p.jailTurns = 0;
    C.ev.push({ type: 'free', seat });
    log(C, `${p.name} used a Customs pass.`);
  },
  buy(C, seat) {
    needTurn(C, seat, 'buy');
    const s = C.s, p = s.players[seat], pos = s.pending, sp = BOARD[pos];
    if (p.cash < sp.price) fail('Not enough cash — mortgage something first, or skip');
    p.cash -= sp.price;
    s.props[pos].owner = seat;
    C.ev.push({ type: 'buy', seat, pos, price: sp.price });
    log(C, `${p.name} bought ${sp.name} for ${money(sp.price)}.`);
    s.pending = null; s.phase = 'end';
    after(C);
  },
  decline(C, seat) {
    needTurn(C, seat, 'buy');
    const s = C.s, pos = s.pending;
    if (s.settings.auctions && active(s).length > 1) {
      s.auction = { pos, bid: 0, bidder: null, passed: [] };
      s.phase = 'auction';
      C.ev.push({ type: 'auction', pos });
      log(C, `🔨 ${BOARD[pos].name} is up for auction.`);
    } else {
      s.pending = null; s.phase = 'end';
      after(C);
    }
  },
  bid(C, seat, mv) {
    const s = C.s, a = s.auction;
    if (s.phase !== 'auction' || !a) fail('No auction right now');
    if (s.debts.length) fail('Waiting for debts to be paid');
    if (a.passed.includes(seat)) fail('You already dropped out');
    const amount = Math.floor(Number(mv.amount));
    if (!(amount > a.bid)) fail(`Bid more than ${money(a.bid)}`);
    if (amount > s.players[seat].cash) fail('You don’t have that much cash');
    a.bid = amount; a.bidder = seat;
    C.ev.push({ type: 'bid', seat, amount });
    log(C, `${nm(s, seat)} bids ${money(amount)}.`);
    checkAuction(C);
  },
  passBid(C, seat) {
    const s = C.s, a = s.auction;
    if (s.phase !== 'auction' || !a) fail('No auction right now');
    if (a.passed.includes(seat)) fail('You already dropped out');
    if (a.bidder === seat) fail('You’re the highest bidder');
    a.passed.push(seat);
    C.ev.push({ type: 'passBid', seat });
    log(C, `${nm(s, seat)} drops out.`);
    checkAuction(C);
  },
  endTurn(C, seat) {
    needTurn(C, seat, 'end');
    const s = C.s;
    if (s.settings.targetWorth) {
      const rich = active(s).filter(i => worth(s, i) >= s.settings.targetWorth);
      if (rich.length) return finish(C, rich.sort((a, b) => worth(s, b) - worth(s, a))[0], 'target');
    }
    advanceTurn(C);
  },
  build(C, seat, mv) {
    const s = C.s, pos = ownedPos(C, mv.pos), err = canBuild(s, seat, pos);
    if (err) fail(err);
    const cost = GROUPS[BOARD[pos].group].house;
    s.players[seat].cash -= cost;
    const h = ++s.props[pos].houses;
    C.ev.push({ type: 'build', seat, pos, houses: h, amount: cost });
    log(C, `${nm(s, seat)} built ${h === 5 ? 'a hotel' : 'a house'} in ${BOARD[pos].name}.`);
  },
  sell(C, seat, mv) {
    const s = C.s, pos = ownedPos(C, mv.pos), err = canSell(s, seat, pos);
    if (err) fail(err);
    const back = GROUPS[BOARD[pos].group].house / 2;
    const h = s.props[pos].houses--;
    gain(C, seat, back);
    C.ev.push({ type: 'sell', seat, pos, houses: h - 1 });
    log(C, `${nm(s, seat)} sold ${h === 5 ? 'a hotel' : 'a house'} in ${BOARD[pos].name}.`);
  },
  mortgage(C, seat, mv) {
    const s = C.s, pos = ownedPos(C, mv.pos), err = canMortgage(s, seat, pos);
    if (err) fail(err);
    s.props[pos].mortgaged = true;
    gain(C, seat, BOARD[pos].price / 2);
    C.ev.push({ type: 'mortgage', seat, pos });
    log(C, `${nm(s, seat)} mortgaged ${BOARD[pos].name} for ${money(BOARD[pos].price / 2)}.`);
  },
  unmortgage(C, seat, mv) {
    const s = C.s, pos = ownedPos(C, mv.pos), err = canUnmortgage(s, seat, pos);
    if (err) fail(err);
    s.players[seat].cash -= unmortgageCost(pos);
    s.props[pos].mortgaged = false;
    C.ev.push({ type: 'unmortgage', seat, pos });
    log(C, `${nm(s, seat)} paid off the mortgage on ${BOARD[pos].name}.`);
  },
  payDebt() { /* debts settle automatically after every move; this just triggers a check */ },
  bankrupt(C, seat) {
    const s = C.s, d = s.debts.find(x => x.from === seat);
    bankrupt(C, seat, d ? d.to : 'bank');
  },
  offer(C, seat, mv) {
    const s = C.s, to = Number(mv.to);
    if (!s.players[to] || to === seat || s.players[to].bankrupt) fail('Pick another player');
    if (s.offers.filter(o => o.from === seat).length >= 3) fail('You already have 3 open offers');
    const side = (x = {}, owner) => {
      const props = [...new Set((x.props || []).map(Number))];
      for (const p of props) { const e = tradeable(s, owner, p); if (e) fail(e); }
      const cash = Math.max(0, Math.floor(Number(x.cash) || 0));
      const cards = Math.max(0, Math.floor(Number(x.cards) || 0));
      if (cards > s.players[owner].cards.length) fail('Not enough Customs passes');
      return { cash, props, cards };
    };
    const give = side(mv.give, seat), get = side(mv.get, to);
    if (!give.cash && !give.props.length && !give.cards && !get.cash && !get.props.length && !get.cards) fail('The offer is empty');
    if (give.cash > s.players[seat].cash) fail('You don’t have that much cash');
    const offer = { id: s.nextOfferId++, from: seat, to, give, get };
    s.offers.push(offer);
    C.ev.push({ type: 'offer', from: seat, to, id: offer.id });
    log(C, `🤝 ${nm(s, seat)} sent ${nm(s, to)} a trade offer.`);
  },
  acceptOffer(C, seat, mv) {
    const s = C.s, o = s.offers.find(x => x.id === Number(mv.id));
    if (!o) fail('That offer is gone');
    if (o.to !== seat) fail('That offer isn’t for you');
    const check = (x, owner) => {
      for (const p of x.props) { const e = tradeable(s, owner, p); if (e) fail(e); }
      if (x.cash > s.players[owner].cash) fail(`${nm(s, owner)} doesn’t have ${money(x.cash)} right now`);
      if (x.cards > s.players[owner].cards.length) fail('Customs pass no longer available');
    };
    check(o.give, o.from); check(o.get, o.to);
    const move = (x, from, to) => {
      for (const p of x.props) s.props[p].owner = to;
      s.players[from].cash -= x.cash; s.players[to].cash += x.cash;
      for (let i = 0; i < x.cards; i++) s.players[to].cards.push(s.players[from].cards.pop());
    };
    move(o.give, o.from, o.to); move(o.get, o.to, o.from);
    s.offers = s.offers.filter(x => x !== o);
    C.ev.push({ type: 'trade', from: o.from, to: o.to, give: o.give, get: o.get });
    log(C, `🤝 ${nm(s, o.to)} accepted ${nm(s, o.from)}’s trade.`);
  },
  rejectOffer(C, seat, mv) {
    const s = C.s, o = s.offers.find(x => x.id === Number(mv.id));
    if (!o) fail('That offer is gone');
    if (o.to !== seat) fail('That offer isn’t for you');
    s.offers = s.offers.filter(x => x !== o);
    C.ev.push({ type: 'reject', from: o.from, to: o.to });
    log(C, `${nm(s, seat)} turned down ${nm(s, o.from)}’s trade.`);
  },
  cancelOffer(C, seat, mv) {
    const s = C.s, o = s.offers.find(x => x.id === Number(mv.id));
    if (!o || o.from !== seat) fail('That offer is gone');
    s.offers = s.offers.filter(x => x !== o);
  },
};

function pruneOffers(s) {
  s.offers = s.offers.filter(o =>
    o.give.props.every(p => !tradeable(s, o.from, p)) && o.get.props.every(p => !tradeable(s, o.to, p)));
}


// ---------------------------------------------------------------- bots
// level: 'easy' (careless, random-ish), 'normal' (sensible), 'hard' (keeps reserves, chases sets, trades shrewdly).
const groupValue = (s, seat, pos) => {
  const g = BOARD[pos].group, mates = GROUP_POS[g];
  const mine = mates.filter(p => s.props[p].owner === seat).length;
  return mine; // how many of this set the seat already owns
};
function propValue(s, seat, pos, level) {
  const sp = BOARD[pos];
  let v = sp.price;
  const owned = groupValue(s, seat, pos), size = GROUP_POS[sp.group].length;
  if (level !== 'easy') {
    if (owned + 1 === size) v *= level === 'hard' ? 2.2 : 1.6;      // completes a set
    else if (owned > 0) v *= 1.25;
    if (GROUP_POS[sp.group].some(p => s.props[p].owner !== null && s.props[p].owner !== seat)) v *= 0.9;
  }
  return v;
}
export function bot(s, seat, level, rng) {
  const me = s.players[seat];
  const mine = Object.keys(s.props).map(Number).filter(p => s.props[p].owner === seat);
  const reserve = level === 'hard' ? 160 : level === 'normal' ? 100 : 20;
  const debt = s.debts.find(d => d.from === seat);
  if (debt) {
    if (me.cash >= debt.amount) return { type: 'payDebt' };
    const byPrice = mine.slice().sort((a, b) => BOARD[a].price - BOARD[b].price);
    for (const p of byPrice.slice().reverse()) if (!canSell(s, seat, p)) return { type: 'sell', pos: p };
    for (const p of byPrice) if (!canMortgage(s, seat, p)) return { type: 'mortgage', pos: p };
    return { type: 'bankrupt' };
  }
  const offer = s.offers.find(o => o.to === seat);
  if (offer) {
    const val = (x, owner, receiver) => x.cash + x.cards * 50 + x.props.reduce((t, p) => t + propValue(s, receiver, p, level), 0);
    const gain = val(offer.give, offer.from, seat), loss = val(offer.get, seat, offer.from) + offer.get.props.reduce((t, p) => t + (ownsGroup(s, seat, BOARD[p].group) ? 400 : 0), 0);
    const bar = level === 'hard' ? 1.3 : level === 'normal' ? 1.1 : 0.6 + rng() * 0.8;
    const ok = gain >= loss * bar && offer.get.cash <= me.cash;
    return { type: ok ? 'acceptOffer' : 'rejectOffer', id: offer.id };
  }
  if (s.phase === 'auction' && s.auction) {
    const a = s.auction;
    if (a.passed.includes(seat) || a.bidder === seat) return { type: 'payDebt' };
    const worthIt = propValue(s, seat, a.pos, level) * (level === 'easy' ? 0.5 + rng() * 0.7 : level === 'normal' ? 0.85 : 1);
    const step = a.bid < 100 ? 10 : 25;
    const next = a.bid + step;
    if (next <= worthIt && next <= me.cash - reserve) return { type: 'bid', amount: next };
    return { type: 'passBid' };
  }
  if (s.turn !== seat) return { type: 'payDebt' };
  if (s.phase === 'roll') {
    if (me.jail) {
      if (me.cards.length) return { type: 'useCard' };
      const early = s.round < 12;
      if (me.cash >= JAIL_FINE + reserve && (level !== 'hard' || early)) return { type: 'payJail' };
    }
    return { type: 'roll' };
  }
  if (s.phase === 'buy') {
    const sp = BOARD[s.pending];
    const completes = groupValue(s, seat, s.pending) + 1 === GROUP_POS[sp.group].length;
    const keep = level === 'easy' ? (rng() < 0.3 ? 400 : 0) : completes ? 0 : reserve;
    return { type: me.cash - sp.price >= keep ? 'buy' : 'decline' };
  }
  if (s.phase === 'end') {
    if (level !== 'easy' || rng() < 0.4) {
      const buildReserve = level === 'hard' ? 150 : 250;
      const builds = mine.filter(p => !canBuild(s, seat, p)).sort((a, b) => BOARD[b].price - BOARD[a].price);
      for (const p of builds) if (me.cash - GROUPS[BOARD[p].group].house >= buildReserve) return { type: 'build', pos: p };
      const back = mine.filter(p => !canUnmortgage(s, seat, p));
      for (const p of back) if (me.cash - unmortgageCost(p) >= 500) return { type: 'unmortgage', pos: p };
    }
    return { type: 'endTurn' };
  }
  return { type: 'endTurn' };
}

// Seats that may act outside their turn: bots answer trade offers addressed to them.
export function botOptional(s) { return s.over ? [] : s.offers.map(o => o.to); }

// How long the clients need to animate these events (so bots don't rush ahead of the dice).
export function animTime(events) {
  let t = 0;
  for (const e of events) {
    if (e.type === 'roll') t += 800;
    else if (e.type === 'move') t += e.fly || !e.steps ? 600 : Math.abs(e.steps) * (Math.abs(e.steps) > 8 ? 95 : 120) + 200;
    else if (e.type === 'card') t += Math.min(3600, 1500 + e.text.length * 22);
    else if (e.type === 'pay' || e.type === 'buy') t += 350;
    else if (['jail', 'bankrupt', 'auction', 'turn', 'win'].includes(e.type)) t += 500;
  }
  return t;
}

// ---------------------------------------------------------------- game interface
export function setup(players, settings, rng) {
  const st = cleanSettings(settings);
  const props = {};
  BOARD.forEach((_, i) => { if (isOwnable(i)) props[i] = { owner: null, houses: 0, mortgaged: false }; });
  const ids = d => Object.keys(CARDS).filter(k => CARDS[k].deck === d);
  return {
    settings: st,
    players: players.map(p => ({ name: p.name, avatar: p.avatar, cash: st.startCash, pos: 0, jail: false, jailTurns: 0, cards: [], bankrupt: false })),
    props, turn: 0, phase: 'roll', again: false, doubles: 0, dice: null, pending: null,
    auction: null, debts: [], offers: [], nextOfferId: 1,
    decks: { trip: shuffle(ids('trip'), rng), post: shuffle(ids('post'), rng) },
    round: 1, pot: 0, log: [`Round 1 — ${players[0].name} starts.`], over: null,
  };
}

export function move(state, seat, mv, rng) {
  const C = { s: state, ev: [], rng };
  if (state.over) fail('The game is over');
  const p = state.players[seat];
  if (!p) fail('You’re watching this game');
  if (p.bankrupt) fail('You’re out of this game');
  const fn = MOVES[mv && mv.type];
  if (!fn || !Object.hasOwn(MOVES, mv.type)) fail('Unknown move');
  fn(C, seat, mv);
  if (!state.over) { settleDebts(C); pruneOffers(state); }
  return { state, events: C.ev };
}

export function waitingFor(s) {
  if (s.over) return [];
  if (s.debts.length) return [...new Set(s.debts.map(d => d.from))];
  if (s.phase === 'auction' && s.auction) return active(s).filter(i => !s.auction.passed.includes(i) && i !== s.auction.bidder);
  return [s.turn];
}

// What clients see: everything except the order of the card decks.
export function view(s, seat) { // eslint-disable-line no-unused-vars
  return { ...s, decks: { trip: s.decks.trip.length, post: s.decks.post.length } };
}

export function summary(s) {
  if (s.over) return `${s.players[s.over.winner].name} won`;
  return `Round ${s.round}${s.settings.maxRounds ? ` of ${s.settings.maxRounds}` : ''}`;
}

export { GameError };

export default {
  id: 'tycoon',
  name: 'World Tycoon',
  emoji: '🌍',
  blurb: 'Buy cities around the world, build hotels, and squeeze rent out of your family.',
  minPlayers: 2,
  maxPlayers: 4,
  defaultPlayers: 4,
  settings: SETTINGS,
  defaultSettings,
  setup, move, waitingFor, view, summary, bot, botOptional, animTime,
  resignMove: { type: 'bankrupt' }, // used when the admin takes a player out of a running game
  ui: './tycoon/ui.js',
};
