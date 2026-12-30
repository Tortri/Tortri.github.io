// Battleships — rules and bots. Each player hides a fleet on their own grid, then you take turns
// firing at each other's waters. Sink every ship to win.
import { fail, GameError } from '../shared/cards.js';

export const FLEETS = {
  10: [['Carrier', 5], ['Battleship', 4], ['Cruiser', 3], ['Submarine', 3], ['Destroyer', 2]],
  8: [['Battleship', 4], ['Cruiser', 3], ['Submarine', 3], ['Destroyer', 2], ['Patrol boat', 2]],
};
const SETTINGS = [
  { key: 'size', label: 'Grid', type: 'choice', default: 10, options: [{ value: 10, label: '10 × 10' }, { value: 8, label: '8 × 8' }], hint: 'The smaller grid makes a quicker game.' },
  { key: 'touch', label: 'Ships may touch', type: 'toggle', default: false, hint: 'Off: ships need a free square around them, even diagonally.' },
  { key: 'streak', label: 'Shoot again after a hit', type: 'toggle', default: false },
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
const log = (s, t) => { s.log.push(t); if (s.log.length > 80) s.log.splice(0, s.log.length - 80); };
// shot marks: 0 not fired, 1 miss, 2 hit, 3 water known because a sunk ship sits next to it
export const MISS = 1, HIT = 2, WATER = 3;

// ---------------------------------------------------------------- fleet layout
export function shipCells(n, start, len, vertical) {
  const r = Math.floor(start / n), c = start % n, out = [];
  for (let k = 0; k < len; k++) {
    const rr = vertical ? r + k : r, cc = vertical ? c : c + k;
    if (rr >= n || cc >= n) return null;
    out.push(rr * n + cc);
  }
  return out;
}
const around = (n, i) => {
  const r = Math.floor(i / n), c = i % n, out = [];
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    const rr = r + dr, cc = c + dc;
    if ((dr || dc) && rr >= 0 && cc >= 0 && rr < n && cc < n) out.push(rr * n + cc);
  }
  return out;
};
// is this list of ships a legal fleet for these settings?
export function validFleet(n, fleet, ships, touch) {
  if (!Array.isArray(ships) || ships.length !== fleet.length) return 'Place every ship';
  const used = new Map();
  for (let k = 0; k < ships.length; k++) {
    const cells = ships[k]?.cells;
    if (!Array.isArray(cells) || cells.length !== fleet[k][1]) return 'A ship has the wrong size';
    const sorted = [...cells].map(Number).sort((a, b) => a - b);
    if (sorted.some(x => !Number.isInteger(x) || x < 0 || x >= n * n)) return 'A ship is off the grid';
    const row = sorted.every(x => Math.floor(x / n) === Math.floor(sorted[0] / n)) && sorted.every((x, i) => x === sorted[0] + i);
    const col = sorted.every((x, i) => x === sorted[0] + i * n);
    if (!row && !col) return 'Ships must be in a straight line';
    for (const x of sorted) if (used.has(x)) return 'Ships can’t overlap';
    for (const x of sorted) used.set(x, k);
  }
  if (!touch) for (const [x, k] of used) for (const y of around(n, x)) if (used.has(y) && used.get(y) !== k) return 'Ships can’t touch each other';
  return null;
}
export function randomFleet(n, fleet, touch, rng) {
  for (let attempt = 0; attempt < 400; attempt++) {
    const ships = [], used = new Set(), blocked = new Set();
    let ok = true;
    for (const [, len] of fleet) {
      let placed = false;
      for (let t = 0; t < 200 && !placed; t++) {
        const vertical = rng() < 0.5, start = Math.floor(rng() * n * n);
        const cells = shipCells(n, start, len, vertical);
        if (!cells || cells.some(x => used.has(x) || blocked.has(x))) continue;
        ships.push({ cells });
        for (const x of cells) { used.add(x); if (!touch) for (const y of around(n, x)) blocked.add(y); }
        placed = true;
      }
      if (!placed) { ok = false; break; }
    }
    if (ok) return ships;
  }
  throw new Error('could not place fleet');
}

// ---------------------------------------------------------------- setup and moves
export function setup(players, settings, rng) {
  const st = clean(settings), n = st.size, fleet = FLEETS[n];
  const s = {
    settings: st, size: n, fleet: fleet.map(([name, len]) => ({ name, len })),
    players: players.map(p => ({ name: p.name, avatar: p.avatar, ships: randomFleet(n, fleet, st.touch, rng).map(x => ({ ...x, sunk: false })), ready: false, shots: Array(n * n).fill(0) })),
    phase: 'place', turn: Math.floor(rng() * 2), last: null, log: [], over: null,
  };
  log(s, 'Hide your fleet, then press Ready.');
  return s;
}
const other = seat => 1 - seat;

const MOVES = {
  shuffle(s, seat, mv, rng) {
    if (s.phase !== 'place' || s.players[seat].ready) fail('Your fleet is already set');
    s.players[seat].ships = randomFleet(s.size, s.fleet.map(f => [f.name, f.len]), s.settings.touch, rng).map(x => ({ ...x, sunk: false }));
  },
  ready(s, seat, mv, rng, ev) {
    const p = s.players[seat];
    if (s.phase !== 'place') fail('The battle has started');
    if (p.ready) return;
    if (mv.ships) {
      const err = validFleet(s.size, s.fleet.map(f => [f.name, f.len]), mv.ships, s.settings.touch);
      if (err) fail(err);
      p.ships = mv.ships.map(x => ({ cells: x.cells.map(Number), sunk: false }));
    }
    p.ready = true;
    ev.push({ type: 'ready', seat });
    log(s, `⚓ ${p.name} has hidden their fleet.`);
    if (s.players.every(q => q.ready)) {
      s.phase = 'fire';
      ev.push({ type: 'battle', seat: s.turn });
      log(s, `💥 Battle stations! ${s.players[s.turn].name} fires first.`);
    }
  },
  fire(s, seat, mv, rng, ev) {
    if (s.phase !== 'fire') fail(s.phase === 'place' ? 'Wait until both fleets are hidden' : 'The game is over');
    if (s.turn !== seat) fail(`It’s ${s.players[s.turn].name}’s shot`);
    const i = Number(mv.cell), n = s.size, me = s.players[seat], them = s.players[other(seat)];
    if (!Number.isInteger(i) || i < 0 || i >= n * n) fail('Pick a square');
    if (me.shots[i]) fail('You already know what’s there');
    const ship = them.ships.find(x => x.cells.includes(i));
    const name = `${'ABCDEFGHIJ'[i % n]}${Math.floor(i / n) + 1}`;
    if (!ship) {
      me.shots[i] = MISS;
      s.last = { seat, cell: i, result: 'miss' };
      ev.push({ type: 'shot', seat, cell: i, result: 'miss' });
      log(s, `${me.name} fired at ${name}: splash.`);
      s.turn = other(seat);
      ev.push({ type: 'turn', seat: s.turn });
      return;
    }
    me.shots[i] = HIT;
    const sunk = ship.cells.every(x => me.shots[x] === HIT);
    const k = them.ships.indexOf(ship);
    s.last = { seat, cell: i, result: sunk ? 'sunk' : 'hit' };
    if (sunk) {
      ship.sunk = true;
      if (!s.settings.touch) for (const x of ship.cells) for (const y of around(n, x)) if (!me.shots[y]) me.shots[y] = WATER;
      ev.push({ type: 'shot', seat, cell: i, result: 'sunk', ship: k, cells: ship.cells, name: s.fleet[k].name });
      log(s, `💥 ${me.name} sank ${them.name}’s ${s.fleet[k].name.toLowerCase()}!`);
      if (them.ships.every(x => x.sunk)) {
        s.phase = 'over';
        s.over = { winner: seat, ranking: [{ seat }, { seat: other(seat) }] };
        ev.push({ type: 'win', seat });
        log(s, `🏆 ${me.name} sank the whole fleet!`);
        return;
      }
    } else {
      ev.push({ type: 'shot', seat, cell: i, result: 'hit' });
      log(s, `🔥 ${me.name} fired at ${name}: hit!`);
    }
    if (!s.settings.streak) { s.turn = other(seat); ev.push({ type: 'turn', seat: s.turn }); }
  },
  resign(s, seat, mv, rng, ev) {
    s.phase = 'over';
    s.over = { winner: other(seat), ranking: [{ seat: other(seat) }, { seat }] };
    ev.push({ type: 'win', seat: other(seat) });
    log(s, `🏳️ ${s.players[seat].name} gave up.`);
  },
};

export function move(state, seat, mv, rng) {
  if (state.over) fail('The game is over');
  if (seat !== 0 && seat !== 1) fail('You’re watching this game');
  const fn = mv && Object.hasOwn(MOVES, mv.type) ? MOVES[mv.type] : null;
  if (!fn) fail('Unknown move');
  const ev = [];
  fn(state, seat, mv, rng, ev);
  return { state, events: ev };
}

export function waitingFor(s) {
  if (s.over) return [];
  if (s.phase === 'place') return [0, 1].filter(i => !s.players[i].ready);
  return [s.turn];
}
// you see your own ships; of theirs only the sunk ones (everything once the game is over)
export function view(s, seat) {
  return {
    ...s,
    players: s.players.map((p, i) => ({
      ...p,
      ships: i === seat || s.over ? p.ships : p.ships.map(x => (x.sunk ? x : { sunk: false, len: x.cells.length })),
      afloat: p.ships.filter(x => !x.sunk).length,
    })),
  };
}
export function viewEvents(events) { return events; }
export function summary(s) {
  if (s.over) return `${s.players[s.over.winner].name} won`;
  if (s.phase === 'place') return 'Hiding fleets';
  const left = s.players.map(p => p.ships.filter(x => !x.sunk).length);
  return `${left[0]} vs ${left[1]} ships afloat`;
}
export function animTime(events) {
  let t = 0;
  for (const e of events) t += e.type === 'shot' ? (e.result === 'miss' ? 700 : 1000) : e.type === 'win' ? 1000 : 0;
  return t;
}
export function check(s) {
  for (const p of s.players) if (validFleet(s.size, s.fleet.map(f => [f.name, f.len]), p.ships, s.settings.touch)) throw new Error('bad fleet');
}

// ---------------------------------------------------------------- bots
// chance map: count every way the ships still afloat could lie, given what we know
function heat(s, seat) {
  const n = s.size, shots = s.players[seat].shots, them = s.players[other(seat)];
  const sunkCells = new Set(them.ships.filter(x => x.sunk).flatMap(x => x.cells));
  const open = [...shots.keys()].filter(i => shots[i] === HIT && !sunkCells.has(i));
  const lens = them.ships.filter(x => !x.sunk).map(x => x.len ?? x.cells.length);
  const h = Array(n * n).fill(0);
  for (const len of lens) {
    for (let start = 0; start < n * n; start++) for (const vertical of [false, true]) {
      const cells = shipCells(n, start, len, vertical);
      if (!cells || cells.some(x => shots[x] === MISS || shots[x] === WATER || sunkCells.has(x))) continue;
      const covers = cells.filter(x => open.includes(x)).length;
      const w = open.length ? (covers ? 1 + covers * 30 : 0.02) : 1;
      for (const x of cells) if (!shots[x]) h[x] += w;
    }
  }
  return h;
}
export function bot(s, seat, level, rng) {
  if (s.phase === 'place') return { type: 'ready' };
  const n = s.size, shots = s.players[seat].shots;
  const free = [...shots.keys()].filter(i => !shots[i]);
  const pick = arr => arr[Math.floor(rng() * arr.length)];
  if (level === 'easy') {
    // random, but finishes off a ship now and then
    const hits = [...shots.keys()].filter(i => shots[i] === HIT);
    const next = hits.flatMap(i => [i - n, i + n, i % n ? i - 1 : -1, i % n < n - 1 ? i + 1 : -1]).filter(x => x >= 0 && x < n * n && !shots[x]);
    return { type: 'fire', cell: next.length && rng() < 0.5 ? pick(next) : pick(free) };
  }
  const them = s.players[other(seat)], sunkCells = new Set(them.ships.filter(x => x.sunk).flatMap(x => x.cells));
  const hunting = !shots.some((v, i) => v === HIT && !sunkCells.has(i));
  if (level === 'normal' && hunting) {
    // normal: searches at random on a checkerboard, then works out the ship once it finds one
    const even = free.filter(i => (Math.floor(i / n) + i % n) % 2 === 0);
    return { type: 'fire', cell: pick(even.length ? even : free) };
  }
  const h = heat(s, seat);
  let best = -1, cells = [];
  for (const i of free) {
    let v = h[i];
    if (level === 'hard' && (Math.floor(i / n) + i % n) % 2 === 0) v *= 1.05;                       // hard: favour a checkerboard while hunting
    if (v > best + 1e-9) { best = v; cells = [i]; } else if (Math.abs(v - best) < 1e-9) cells.push(i);
  }
  return { type: 'fire', cell: pick(cells.length ? cells : free) };
}

export { GameError };
export default {
  id: 'battleships', name: 'Battleships', emoji: '🚢',
  blurb: 'Hide your fleet, then take turns firing into each other’s waters. Sink every ship to win.',
  minPlayers: 2, maxPlayers: 2, defaultPlayers: 2,
  settings: SETTINGS, defaultSettings,
  setup, move, waitingFor, view, viewEvents, summary, animTime, bot, check,
  resignMove: { type: 'resign' },
  ui: './battleships/ui.js',
};
