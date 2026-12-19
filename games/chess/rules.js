// Chess — rules and bots. Full rules: castling, en passant, promotion, check, checkmate, stalemate,
// 50-move rule, threefold repetition and dead positions. Draws can also be offered and accepted.
import * as E from './engine.js';
import { fail, GameError } from '../shared/cards.js';

const SETTINGS = [
  { key: 'white', label: 'Who plays White', type: 'choice', default: 'random', options: [{ value: 'random', label: 'Random' }, { value: 'host', label: 'Table host' }],
    hint: 'White moves first.' },
  { key: 'hints', label: 'Show possible moves', type: 'toggle', default: true, hint: 'Dots show where a piece can go when you tap it.' },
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

const START = 'rnbqkbnrpppppppp' + ' '.repeat(32) + 'PPPPPPPPRNBQKBNR';
const NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const log = (s, t) => { s.log.push(t); if (s.log.length > 80) s.log.splice(0, s.log.length - 80); };
export const colorOf = (s, seat) => (s.white === seat ? 'w' : 'b');
export const seatOf = (s, color) => (color === 'w' ? s.white : 1 - s.white);

export function setup(players, settings, rng) {
  const st = clean(settings);
  const white = st.white === 'host' ? 0 : rng() < 0.5 ? 0 : 1;
  const s = {
    settings: st,
    players: players.map(p => ({ name: p.name, avatar: p.avatar })),
    white,
    board: [...START].map(c => (c === ' ' ? '' : c)),
    turn: 'w', castling: 'KQkq', ep: -1, half: 0, full: 1,
    last: null, moves: [], captured: { w: [], b: [] }, reps: {}, drawOffer: null, check: false,
    log: [], over: null,
  };
  s.reps[E.posKey(E.fromState(s))] = 1;
  log(s, `${players[white].name} plays White and moves first.`);
  return s;
}

function finish(s, winner, reason, ev) {
  s.over = { winner, draw: winner === null, reason };
  s.drawOffer = null;
  ev.push({ type: 'over', winner, reason });
  const text = {
    mate: `♚ Checkmate! ${winner !== null ? s.players[winner].name : ''} wins.`,
    resign: `🏳️ ${winner !== null ? s.players[1 - winner].name : ''} resigned. ${winner !== null ? s.players[winner].name : ''} wins.`,
    stalemate: '🤝 Stalemate — it’s a draw.',
    fifty: '🤝 Draw: 50 moves without a capture or pawn move.',
    repetition: '🤝 Draw: the same position came up three times.',
    material: '🤝 Draw: nobody has enough pieces left to checkmate.',
    agreed: '🤝 Draw agreed.',
  }[reason];
  log(s, text);
}

const MOVES = {
  move(s, seat, mv, rng, ev) {
    if (colorOf(s, seat) !== s.turn) fail(`It’s ${s.players[seatOf(s, s.turn)].name}’s move`);
    const from = Number(mv.from), to = Number(mv.to);
    if (!(from >= 0 && from < 64 && to >= 0 && to < 64)) fail('Pick a square');
    const pos = E.fromState(s);
    const legal = E.legalMoves(pos);
    const want = { q: E.Q, r: E.R, b: E.B, n: E.N }[mv.promo] || E.Q;
    const matches = legal.filter(m => E.to64(E.mFrom(m)) === from && E.to64(E.mTo(m)) === to);
    if (!matches.length) {
      const piece = s.board[from];
      if (!piece) fail('There’s no piece there');
      fail(E.inCheck(pos) ? 'You’re in check — protect your king' : 'That piece can’t move there');
    }
    const m = matches.find(x => !E.mPromo(x) || E.mPromo(x) === want);
    const notation = E.san(pos, m, legal);
    const fl = E.mFlags(m);
    const moved = s.board[from];
    const captured = fl & 2 ? (s.turn === 'w' ? 'p' : 'P') : s.board[to] || null;
    const u = E.make(pos, m);
    E.writeState(pos, s);
    if (captured) s.captured[s.turn === 'w' ? 'b' : 'w'].push(captured.toLowerCase());   // s.turn already flipped: list by capturer
    const mover = seat;
    if (s.turn === 'w') s.full++;
    s.last = { from, to };
    s.moves.push(notation);
    s.check = E.inCheck(pos);
    if (s.drawOffer !== null && s.drawOffer !== mover) { s.drawOffer = null; ev.push({ type: 'drawDeclined', seat: mover }); }
    const key = E.posKey(pos);
    if (fl & 1 || moved.toLowerCase() === 'p') s.reps = {};                 // irreversible: older positions can't come back
    s.reps[key] = (s.reps[key] || 0) + 1;
    const castle = fl & 4 ? (to > from ? 'K' : 'Q') : null;
    ev.push({ type: 'move', seat: mover, from, to, piece: moved, captured, castle, ep: !!(fl & 2), promo: E.mPromo(m) ? 'pnbrqk'[E.mPromo(m) - 1] : null, check: s.check, san: notation });
    log(s, `${s.players[mover].name}: ${notation}${captured ? ` (took a ${NAMES[captured.toLowerCase()]})` : ''}`);
    void u;
    const replies = E.legalMoves(pos);
    if (!replies.length) return finish(s, s.check ? mover : null, s.check ? 'mate' : 'stalemate', ev);
    if (E.insufficient(pos)) return finish(s, null, 'material', ev);
    if (s.half >= 100) return finish(s, null, 'fifty', ev);
    if (s.reps[key] >= 3) return finish(s, null, 'repetition', ev);
    if (s.check) ev.push({ type: 'check', seat: seatOf(s, s.turn) });
  },
  offerDraw(s, seat, mv, rng, ev) {
    if (s.drawOffer === seat) fail('You already offered a draw');
    if (s.drawOffer !== null) return MOVES.acceptDraw(s, seat, mv, rng, ev);
    s.drawOffer = seat;
    ev.push({ type: 'drawOffer', seat });
    log(s, `🤝 ${s.players[seat].name} offers a draw.`);
  },
  acceptDraw(s, seat, mv, rng, ev) {
    if (s.drawOffer === null || s.drawOffer === seat) fail('There’s no draw offer to accept');
    finish(s, null, 'agreed', ev);
  },
  declineDraw(s, seat, mv, rng, ev) {
    if (s.drawOffer === null || s.drawOffer === seat) return;
    s.drawOffer = null;
    ev.push({ type: 'drawDeclined', seat });
    log(s, `${s.players[seat].name} wants to play on.`);
  },
  resign(s, seat, mv, rng, ev) { finish(s, 1 - seat, 'resign', ev); },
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

export function waitingFor(s) { return s.over ? [] : [seatOf(s, s.turn)]; }
export function botOptional(s) { return !s.over && s.drawOffer !== null ? [1 - s.drawOffer] : []; }
export function view(s) { return s; }
export function viewEvents(events) { return events; }
export function summary(s) {
  if (s.over) return s.over.draw ? 'Draw' : `${s.players[s.over.winner].name} won`;
  return `Move ${s.full}`;
}
export function animTime(events) {
  let t = 0;
  for (const e of events) t += e.type === 'move' ? 450 : e.type === 'over' ? 900 : 0;
  return t;
}
export function check(s) {
  const kings = s.board.filter(c => c === 'K').length + s.board.filter(c => c === 'k').length * 10;
  if (kings !== 11) throw new Error('kings ' + kings);
}

// ---------------------------------------------------------------- bots
const LEVELS = {
  easy: { depth: 1, budget: 1500, noise: 220, random: 0.12 },
  normal: { depth: 2, budget: 5000, noise: 40, random: 0 },
  hard: { depth: 4, budget: 12000, noise: 0, random: 0 },
};
export function bot(s, seat, level, rng) {
  const L = LEVELS[level] || LEVELS.normal;
  const pos = E.fromState(s);
  if (s.drawOffer !== null && s.drawOffer !== seat) {
    const side = colorOf(s, seat) === 'w' ? 1 : -1;
    const ev = E.evaluate(pos) * pos.side * side;                    // from the bot's side
    const take = level === 'easy' ? rng() < 0.3 : ev < -150;
    if (take) return { type: 'acceptDraw' };
    if (colorOf(s, seat) !== s.turn) return { type: 'declineDraw' };
  }
  const legal = E.legalMoves(pos);
  let m;
  if (L.random && rng() < L.random) m = legal[Math.floor(rng() * legal.length)];
  else {
    const seen = new Set(Object.keys(s.reps));
    m = E.search(pos, { depth: L.depth, budget: L.budget, noise: L.noise, rng, avoid: p => seen.has(E.posKey(p)) }).move;
  }
  const promo = E.mPromo(m) ? 'pnbrqk'[E.mPromo(m) - 1] : undefined;
  return { type: 'move', from: E.to64(E.mFrom(m)), to: E.to64(E.mTo(m)), promo };
}

export { GameError };
export default {
  id: 'chess', name: 'Chess', emoji: '♟️',
  blurb: 'The classic. Checkmate the other king — with castling, en passant and promotion.',
  minPlayers: 2, maxPlayers: 2, defaultPlayers: 2,
  settings: SETTINGS, defaultSettings,
  setup, move, waitingFor, botOptional, view, viewEvents, summary, animTime, bot, check,
  resignMove: { type: 'resign' },
  ui: './chess/ui.js',
};
