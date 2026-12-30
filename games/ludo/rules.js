// Ludo — rules and bots. 2–4 players, four tokens each. Roll to leave your base, race once around
// the board and up your home column. Land on someone to send them back. A 6 rolls again.
import { fail, GameError } from '../shared/cards.js';

export const COLORS = ['red', 'green', 'yellow', 'blue'];
export const START = { red: 0, green: 13, yellow: 26, blue: 39 };
export const SAFE = [0, 8, 13, 21, 26, 34, 39, 47];
export const TRACK_LEN = 52, HOME_IN = 51, FINISH = 56;        // progress: -1 base, 0–50 track, 51–55 home column, 56 home

const SETTINGS = [
  { key: 'tokens', label: 'Tokens per player', type: 'choice', default: 4, options: [2, 3, 4].map(v => ({ value: v, label: String(v) })), hint: 'Fewer tokens make a quicker game.' },
  { key: 'enter', label: 'Leave your base with', type: 'choice', default: 'six', options: [{ value: 'six', label: 'A 6' }, { value: 'fivesix', label: 'A 5 or a 6' }] },
  { key: 'bonus', label: 'Extra roll for a capture or reaching home', type: 'toggle', default: true },
  { key: 'safe', label: 'Star and start squares are safe', type: 'toggle', default: true },
  { key: 'threeSixes', label: 'Three 6s in a row end your turn', type: 'toggle', default: true },
  { key: 'exact', label: 'Exact roll needed to get home', type: 'toggle', default: true },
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
export const absOf = (color, p) => (p >= 0 && p < HOME_IN ? (START[color] + p) % TRACK_LEN : -1);

export function setup(players, settings, rng) {
  const st = clean(settings);
  const colors = players.length === 2 ? ['red', 'yellow'] : players.length === 3 ? ['red', 'green', 'yellow'] : COLORS;
  const s = {
    settings: st,
    players: players.map((p, i) => ({ name: p.name, avatar: p.avatar, color: colors[i], tokens: Array(st.tokens).fill(-1), done: 0 })),
    turn: Math.floor(rng() * players.length), phase: 'roll', die: null, sixes: 0, tries: 0, movable: [], round: 1, log: [], over: null,
  };
  log(s, `${s.players[s.turn].name} rolls first.`);
  return s;
}

// where token t of this player would land with roll d, or null if it can't move
export const canEnter = (s, d) => (s.settings.enter === 'fivesix' ? d >= 5 : d === 6);
export function target(s, seat, t, d) {
  const p = s.players[seat], at = p.tokens[t];
  if (at === FINISH) return null;
  if (at < 0) return canEnter(s, d) ? 0 : null;
  let to = at + d;
  if (to > FINISH) { if (s.settings.exact) return null; to = FINISH; }
  // in your home lane you can't jump over or land on your own tokens
  for (let q = Math.max(at + 1, HOME_IN); q <= Math.min(to, FINISH - 1); q++) if (p.tokens.some((x, k) => k !== t && x === q)) return null;
  return to;
}
export function options(s, seat, d) {
  const out = [];
  s.players[seat].tokens.forEach((_, t) => { const to = target(s, seat, t, d); if (to !== null) out.push({ t, to }); });
  // a roll that can bring a token out has to: while tokens wait in the base, one comes out
  const leave = out.filter(o => s.players[seat].tokens[o.t] < 0);
  return leave.length ? leave : out;
}
// nothing on the board yet (everything still in the base, or already home)
export const allInBase = (s, seat) => { const tk = s.players[seat].tokens; return tk.some(x => x < 0) && tk.every(x => x < 0 || x === FINISH); };
const isSafe = (s, abs) => s.settings.safe && SAFE.includes(abs);

function nextTurn(s, ev) {
  const n = s.players.length;
  let k = s.turn;
  for (let i = 0; i < n; i++) { k = (k + 1) % n; if (k === 0) s.round++; if (!s.players[k].out) break; }
  s.turn = k; s.phase = 'roll'; s.sixes = 0; s.tries = 0; s.movable = []; s.die = null;
  ev.push({ type: 'turn', seat: k });
}

function doMove(s, seat, t, ev) {
  const p = s.players[seat], from = p.tokens[t], to = target(s, seat, t, s.die);
  s.tries = 0;
  p.tokens[t] = to;
  ev.push({ type: 'move', seat, token: t, from, to });
  let bonus = false;
  const abs = absOf(p.color, to);
  if (abs >= 0 && !isSafe(s, abs)) {
    s.players.forEach((q, j) => {
      if (j === seat || q.out) return;
      q.tokens.forEach((qp, k) => {
        if (absOf(q.color, qp) === abs) {
          q.tokens[k] = -1;
          ev.push({ type: 'capture', seat, victim: j, token: k, at: qp });
          log(s, `💥 ${p.name} sent one of ${q.name}’s tokens home!`);
          bonus = true;
        }
      });
    });
  }
  if (to === FINISH) {
    p.done++;
    ev.push({ type: 'home', seat, token: t });
    log(s, `🏠 ${p.name} got a token home (${p.done}/${p.tokens.length}).`);
    bonus = true;
    if (p.done === p.tokens.length) {
      const ranking = s.players.map((q, i) => ({ seat: i, home: q.done, progress: q.tokens.reduce((a, x) => a + Math.max(0, x), 0) }))
        .sort((a, b) => b.home - a.home || b.progress - a.progress);
      s.over = { winner: seat, ranking };
      s.phase = 'over';
      ev.push({ type: 'win', seat });
      log(s, `🏆 ${p.name} wins!`);
      return;
    }
  } else if (from < 0) log(s, `${p.name} brought a token out.`);
  const again = s.die === 6 || (bonus && s.settings.bonus);
  if (again) { s.phase = 'roll'; s.movable = []; ev.push({ type: 'again', seat }); }
  else nextTurn(s, ev);
}

const MOVES = {
  roll(s, seat, mv, rng, ev) {
    if (s.turn !== seat) fail(`It’s ${s.players[s.turn].name}’s turn`);
    if (s.phase !== 'roll') fail('Move a token first');
    const d = 1 + Math.floor(rng() * 6);
    s.die = d;
    ev.push({ type: 'roll', seat, die: d });
    if (d === 6) s.sixes++; else s.sixes = 0;
    if (d === 6 && s.sixes >= 3 && s.settings.threeSixes) {
      log(s, `${s.players[seat].name} rolled three 6s in a row — turn over.`);
      ev.push({ type: 'forfeit', seat });
      return nextTurn(s, ev);
    }
    const opts = options(s, seat, d);
    if (!opts.length) {
      if (d === 6) { log(s, `${s.players[seat].name} rolled a 6 — no move.`); ev.push({ type: 'nomove', seat }); ev.push({ type: 'again', seat }); return; }
      // with everything in the base you get three tries to roll your way out
      s.tries = (s.tries || 0) + 1;
      if (allInBase(s, seat) && s.tries < 3) {
        log(s, `${s.players[seat].name} rolled a ${d} — try ${s.tries + 1} of 3.`);
        ev.push({ type: 'retry', seat, left: 3 - s.tries });
        return;
      }
      log(s, `${s.players[seat].name} rolled a ${d} — no move.`);
      ev.push({ type: 'nomove', seat });
      return nextTurn(s, ev);
    }
    log(s, `${s.players[seat].name} rolled a ${d}.`);
    // only one real choice (e.g. any token from the base): move it straight away
    const distinct = new Set(opts.map(o => `${s.players[seat].tokens[o.t]}>${o.to}`));
    if (distinct.size === 1) return doMove(s, seat, opts[0].t, ev);
    s.phase = 'move';
    s.movable = opts.map(o => o.t);
  },
  move(s, seat, mv, rng, ev) {
    if (s.turn !== seat) fail(`It’s ${s.players[s.turn].name}’s turn`);
    if (s.phase !== 'move') fail('Roll first');
    const t = Number(mv.token);
    if (!s.movable.includes(t)) fail('That token can’t move');
    doMove(s, seat, t, ev);
  },
  resign(s, seat, mv, rng, ev) {
    const p = s.players[seat];
    if (p.out) return;
    p.out = true;
    log(s, `${p.name} left the game.`);
    const left = s.players.map((_, i) => i).filter(i => !s.players[i].out);
    if (left.length === 1) {
      s.over = { winner: left[0], ranking: [] }; s.phase = 'over';
      ev.push({ type: 'win', seat: left[0] });
      return;
    }
    if (s.turn === seat) nextTurn(s, ev);
  },
};

export function move(state, seat, mv, rng) {
  if (state.over) fail('The game is over');
  const p = state.players[seat];
  if (!p) fail('You’re watching this game');
  if (p.out) fail('You left this game');
  const fn = mv && Object.hasOwn(MOVES, mv.type) ? MOVES[mv.type] : null;
  if (!fn) fail('Unknown move');
  const ev = [];
  fn(state, seat, mv, rng, ev);
  return { state, events: ev };
}

export function waitingFor(s) { return s.over ? [] : [s.turn]; }
export function view(s) { return s; }
export function summary(s) {
  if (s.over) return `${s.players[s.over.winner].name} won`;
  return `Round ${s.round}`;
}
export function animTime(events) {
  let t = 0;
  for (const e of events) {
    if (e.type === 'roll') t += 850;
    else if (e.type === 'move') t += 160 * Math.max(1, e.from < 0 ? 1 : e.to - e.from) + 200;
    else if (e.type === 'capture') t += 500;
    else if (e.type === 'win') t += 1000;
  }
  return t;
}
export function check(s) {
  for (const p of s.players) {
    if (p.tokens.some(x => x < -1 || x > FINISH)) throw new Error('bad token');
    if (p.tokens.filter(x => x === FINISH).length !== p.done) throw new Error('done count');
  }
}

// ---------------------------------------------------------------- bots
// how many opponent tokens could reach this track square with one roll
function danger(s, seat, abs) {
  if (abs < 0 || isSafe(s, abs)) return 0;
  let n = 0;
  s.players.forEach((q, j) => {
    if (j === seat || q.out) return;
    for (const qp of q.tokens) {
      const qa = absOf(q.color, qp);
      if (qa < 0) { if (qp === -1 && START[q.color] === abs) n += 0.5; continue; }
      const gap = (abs - qa + TRACK_LEN) % TRACK_LEN;
      if (gap >= 1 && gap <= 6) n++;
    }
  });
  return n;
}
export function bot(s, seat, level, rng) {
  if (s.phase === 'roll') return { type: 'roll' };
  const me = s.players[seat];
  const opts = s.movable.map(t => ({ t, from: me.tokens[t], to: target(s, seat, t, s.die) }));
  if (level === 'easy' && rng() < 0.55) return { type: 'move', token: opts[Math.floor(rng() * opts.length)].t };
  const hard = level === 'hard';
  const score = o => {
    let v = 0;
    const abs = absOf(me.color, o.to), fromAbs = absOf(me.color, o.from);
    if (o.to === FINISH) v += hard ? 120 : 100;
    if (o.from < 0) v += 60;
    if (o.from < HOME_IN && o.to >= HOME_IN) v += 45;
    if (abs >= 0 && !isSafe(s, abs)) {
      for (const [j, q] of s.players.entries()) {
        if (j === seat || q.out) continue;
        for (const qp of q.tokens) if (absOf(q.color, qp) === abs) v += 80 + (hard ? qp : qp / 2);
      }
    }
    if (abs >= 0 && isSafe(s, abs)) v += 22;
    v -= danger(s, seat, abs) * (hard ? 38 : 25);
    if (hard) v += danger(s, seat, fromAbs) * 30 * (o.from >= 0 ? 1 + o.from / 50 : 0);   // rescue a token under threat
    v += (o.to - Math.max(0, o.from)) * 0.4 + o.to * (hard ? 0.25 : 0.15);
    return v + rng() * 3;
  };
  opts.sort((a, b) => score(b) - score(a));
  return { type: 'move', token: opts[0].t };
}

export { GameError };
export default {
  id: 'ludo', name: 'Ludo', emoji: '🎯',
  blurb: 'Roll, race your four tokens round the board and home — and knock the others back to start.',
  minPlayers: 2, maxPlayers: 4, defaultPlayers: 4,
  settings: SETTINGS, defaultSettings,
  setup, move, waitingFor, view, summary, animTime, bot, check,
  resignMove: { type: 'resign' },
  ui: './ludo/ui.js',
};
