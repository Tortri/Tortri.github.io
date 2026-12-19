// Chess engine: legal moves (0x88 board), notation and a small alpha-beta search for the bots.
// Pure JS, used by the rules (server + browser) and by the UI to show possible moves.
// Squares in the game state are 0–63 with 0 = a8 (top left from White's side) and 63 = h1.

export const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
const CH = ' pnbrqk';
const N_OFF = [-33, -31, -18, -14, 14, 18, 31, 33], K_OFF = [-17, -16, -15, -1, 1, 15, 16, 17];
const B_OFF = [-17, -15, 15, 17], R_OFF = [-16, -1, 1, 16];
const VAL = [0, 100, 320, 330, 500, 900, 0];
const MATE = 100000;

export const to88 = i => (i >> 3) * 16 + (i & 7);
export const to64 = s => (s >> 4) * 8 + (s & 7);
export const sqName = i => 'abcdefgh'[i & 7] + (8 - (i >> 3));

// castling rights lost when a piece leaves or lands on these squares (bits: K=1 Q=2 k=4 q=8)
const CR = new Int8Array(128).fill(15);
CR[0x74] = 12; CR[0x77] = 14; CR[0x70] = 13; CR[0x04] = 3; CR[0x07] = 11; CR[0x00] = 7;

// ---------------------------------------------------------------- positions
export function fromState(st) {
  const b = new Int8Array(128), kings = [0, 0];
  for (let i = 0; i < 64; i++) {
    const c = st.board[i];
    if (!c) continue;
    const t = CH.indexOf(c.toLowerCase()), v = c === c.toUpperCase() ? t : -t;
    b[to88(i)] = v;
    if (t === K) kings[v > 0 ? 0 : 1] = to88(i);
  }
  let castle = 0;
  for (const [ch, bit] of [['K', 1], ['Q', 2], ['k', 4], ['q', 8]]) if (st.castling.includes(ch)) castle |= bit;
  return { b, side: st.turn === 'w' ? 1 : -1, castle, ep: st.ep >= 0 ? to88(st.ep) : -1, half: st.half, kings };
}
export function writeState(pos, st) {
  for (let i = 0; i < 64; i++) {
    const v = pos.b[to88(i)];
    st.board[i] = v ? (v > 0 ? CH[v].toUpperCase() : CH[-v]) : '';
  }
  st.turn = pos.side === 1 ? 'w' : 'b';
  st.castling = (pos.castle & 1 ? 'K' : '') + (pos.castle & 2 ? 'Q' : '') + (pos.castle & 4 ? 'k' : '') + (pos.castle & 8 ? 'q' : '');
  st.ep = pos.ep >= 0 ? to64(pos.ep) : -1;
  st.half = pos.half;
}
export const posKey = pos => {
  let k = '';
  for (let s = 0; s < 128; s++) if (!(s & 0x88)) k += pos.b[s] ? String.fromCharCode(80 + pos.b[s]) : '.';
  return k + pos.side + pos.castle + pos.ep;
};

// ---------------------------------------------------------------- attacks and moves
export function attacked(pos, sq, by) {
  const b = pos.b;
  // pawns
  if (by === 1) { if (!((sq + 15) & 0x88) && b[sq + 15] === P) return true; if (!((sq + 17) & 0x88) && b[sq + 17] === P) return true; }
  else { if (!((sq - 15) & 0x88) && b[sq - 15] === -P) return true; if (!((sq - 17) & 0x88) && b[sq - 17] === -P) return true; }
  for (const o of N_OFF) { const t = sq + o; if (!(t & 0x88) && b[t] === by * N) return true; }
  for (const o of K_OFF) { const t = sq + o; if (!(t & 0x88) && b[t] === by * K) return true; }
  for (const o of B_OFF) for (let t = sq + o; !(t & 0x88); t += o) { const v = b[t]; if (v) { if (v === by * B || v === by * Q) return true; break; } }
  for (const o of R_OFF) for (let t = sq + o; !(t & 0x88); t += o) { const v = b[t]; if (v) { if (v === by * R || v === by * Q) return true; break; } }
  return false;
}
export const inCheck = pos => attacked(pos, pos.kings[pos.side === 1 ? 0 : 1], -pos.side);

// move = from | to << 7 | promo << 14 | flags << 17   (flags: 1 capture, 2 en passant, 4 castle, 8 double step)
const mv = (f, t, pr, fl) => f | (t << 7) | (pr << 14) | (fl << 17);
export const mFrom = m => m & 127, mTo = m => (m >> 7) & 127, mPromo = m => (m >> 14) & 7, mFlags = m => m >> 17;

export function genMoves(pos, capsOnly = false) {
  const b = pos.b, side = pos.side, out = [];
  for (let f = 0; f < 128; f++) {
    if (f & 0x88) { f += 7; continue; }
    const v = b[f];
    if (!v || (v > 0) !== (side > 0)) continue;
    const t = v * side;
    if (t === P) {
      const dir = -16 * side, row = f >> 4, start = side === 1 ? 6 : 1, last = side === 1 ? 1 : 6;
      const one = f + dir;
      if (!b[one]) {
        if (row === last) for (const pr of capsOnly ? [Q] : [Q, R, B, N]) out.push(mv(f, one, pr, 0));
        else if (!capsOnly) {
          out.push(mv(f, one, 0, 0));
          if (row === start && !b[one + dir]) out.push(mv(f, one + dir, 0, 8));
        }
      }
      for (const c of [dir - 1, dir + 1]) {
        const to = f + c;
        if (to & 0x88) continue;
        if (b[to] && (b[to] > 0) !== (side > 0)) {
          if (row === last) for (const pr of capsOnly ? [Q] : [Q, R, B, N]) out.push(mv(f, to, pr, 1));
          else out.push(mv(f, to, 0, 1));
        } else if (to === pos.ep) out.push(mv(f, to, 0, 3));
      }
      continue;
    }
    const offs = t === N ? N_OFF : t === K ? K_OFF : t === B ? B_OFF : t === R ? R_OFF : K_OFF;
    const slide = t === B || t === R || t === Q;
    for (const o of offs) {
      for (let to = f + o; !(to & 0x88); to += o) {
        const w = b[to];
        if (w) { if ((w > 0) !== (side > 0)) out.push(mv(f, to, 0, 1)); break; }
        if (!capsOnly) out.push(mv(f, to, 0, 0));
        if (!slide) break;
      }
    }
    if (t === K && !capsOnly) {
      const home = side === 1 ? 0x74 : 0x04, ks = side === 1 ? 1 : 4, qs = side === 1 ? 2 : 8;
      if (f === home && !attacked(pos, f, -side)) {
        if ((pos.castle & ks) && !b[f + 1] && !b[f + 2] && b[f + 3] === R * side && !attacked(pos, f + 1, -side) && !attacked(pos, f + 2, -side)) out.push(mv(f, f + 2, 0, 4));
        if ((pos.castle & qs) && !b[f - 1] && !b[f - 2] && !b[f - 3] && b[f - 4] === R * side && !attacked(pos, f - 1, -side) && !attacked(pos, f - 2, -side)) out.push(mv(f, f - 2, 0, 4));
      }
    }
  }
  return out;
}

export function make(pos, m) {
  const f = m & 127, t = (m >> 7) & 127, pr = (m >> 14) & 7, fl = m >> 17;
  const b = pos.b, side = pos.side, piece = b[f];
  const u = { m, cap: b[t], castle: pos.castle, ep: pos.ep, half: pos.half, epSq: -1 };
  b[t] = pr ? pr * side : piece; b[f] = 0;
  if (fl & 2) { const cs = t + 16 * side; u.cap = b[cs]; b[cs] = 0; u.epSq = cs; }
  if (fl & 4) { if (t === f + 2) { b[f + 1] = b[f + 3]; b[f + 3] = 0; } else { b[f - 1] = b[f - 4]; b[f - 4] = 0; } }
  if (piece * side === K) pos.kings[side === 1 ? 0 : 1] = t;
  pos.ep = fl & 8 ? f - 16 * side : -1;
  pos.castle &= CR[f] & CR[t];
  pos.half = piece * side === P || u.cap ? 0 : pos.half + 1;
  pos.side = -side;
  return u;
}
export function unmake(pos, u) {
  const m = u.m, f = m & 127, t = (m >> 7) & 127, pr = (m >> 14) & 7, fl = m >> 17;
  pos.side = -pos.side;
  const side = pos.side, b = pos.b, piece = pr ? P * side : b[t];
  b[f] = piece;
  if (fl & 2) { b[t] = 0; b[u.epSq] = u.cap; } else b[t] = u.cap;
  if (fl & 4) { if (t === f + 2) { b[f + 3] = b[f + 1]; b[f + 1] = 0; } else { b[f - 4] = b[f - 1]; b[f - 1] = 0; } }
  if (piece * side === K) pos.kings[side === 1 ? 0 : 1] = f;
  pos.castle = u.castle; pos.ep = u.ep; pos.half = u.half;
}
const leavesCheck = pos => attacked(pos, pos.kings[pos.side === 1 ? 1 : 0], pos.side);   // after make: is the mover's king attacked?
export function legalMoves(pos) {
  const out = [];
  for (const m of genMoves(pos)) { const u = make(pos, m); if (!leavesCheck(pos)) out.push(m); unmake(pos, u); }
  return out;
}

export function insufficient(pos) {
  const minors = [];
  for (let s = 0; s < 128; s++) {
    if (s & 0x88) { s += 7; continue; }
    const t = Math.abs(pos.b[s]);
    if (!t || t === K) continue;
    if (t === P || t === R || t === Q) return false;
    minors.push({ t, light: ((s >> 4) + (s & 7)) % 2 });
  }
  if (minors.length <= 1) return true;
  return minors.every(x => x.t === B) && minors.every(x => x.light === minors[0].light);
}

// standard notation, e.g. Nf3, exd5, O-O, e8=Q#
export function san(pos, m, legal = legalMoves(pos)) {
  const f = mFrom(m), t = mTo(m), fl = mFlags(m), pr = mPromo(m), piece = Math.abs(pos.b[f]);
  let s;
  if (fl & 4) s = t > f ? 'O-O' : 'O-O-O';
  else {
    const dest = sqName(to64(t));
    if (piece === P) s = (fl & 1 ? sqName(to64(f))[0] + 'x' : '') + dest + (pr ? '=' + 'PNBRQK'[pr - 1] : '');
    else {
      const rivals = legal.filter(o => o !== m && mTo(o) === t && Math.abs(pos.b[mFrom(o)]) === piece);
      let dis = '';
      if (rivals.length) {
        const fn = sqName(to64(f));
        if (!rivals.some(o => (mFrom(o) & 7) === (f & 7))) dis = fn[0];
        else if (!rivals.some(o => (mFrom(o) >> 4) === (f >> 4))) dis = fn[1];
        else dis = fn;
      }
      s = 'PNBRQK'[piece - 1] + dis + (fl & 1 ? 'x' : '') + dest;
    }
  }
  const u = make(pos, m);
  if (inCheck(pos)) s += legalMoves(pos).length ? '+' : '#';
  unmake(pos, u);
  return s;
}

// ---------------------------------------------------------------- evaluation
const PST = {
  [P]: [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
  [N]: [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
  [B]: [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
  [R]: [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
  [Q]: [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
  [K]: [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
};
const K_END = [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50];

// score from the side to move's point of view, in centipawns
export function evaluate(pos) {
  const b = pos.b;
  let score = 0, heavy = 0;
  for (let s = 0; s < 128; s++) {
    if (s & 0x88) { s += 7; continue; }
    const v = b[s];
    if (v && Math.abs(v) !== P && Math.abs(v) !== K) heavy += VAL[Math.abs(v)];
  }
  const endgame = heavy <= 1300;
  for (let s = 0; s < 128; s++) {
    if (s & 0x88) { s += 7; continue; }
    const v = b[s];
    if (!v) continue;
    const t = Math.abs(v), i = (s >> 4) * 8 + (s & 7), wi = v > 0 ? i : (7 - (s >> 4)) * 8 + (s & 7);
    const pst = t === K && endgame ? K_END[wi] : PST[t][wi];
    score += (v > 0 ? 1 : -1) * (VAL[t] + pst);
  }
  return score * pos.side;
}

// ---------------------------------------------------------------- search
function order(pos, moves, first) {
  const b = pos.b;
  const key = m => {
    if (m === first) return 1e6;
    let k = 0;
    if (mFlags(m) & 1) k += 10 * VAL[Math.abs(b[mTo(m)]) || P] - VAL[Math.abs(b[mFrom(m)])] + 1000;
    if (mPromo(m)) k += VAL[mPromo(m)];
    return k;
  };
  return moves.map(m => [key(m), m]).sort((a, c) => c[0] - a[0]).map(x => x[1]);
}

// Iterative deepening alpha-beta with a node budget (Workers have no running clock, so time can't be used).
export function search(pos, { depth = 3, budget = 20000, noise = 0, rng = Math.random, avoid = null } = {}) {
  let nodes = 0, stop = false;
  const qs = (alpha, beta, d) => {
    if (++nodes > budget) { stop = true; return 0; }
    const stand = evaluate(pos);
    if (stand >= beta) return stand;
    if (stand > alpha) alpha = stand;
    if (d <= 0) return stand;
    for (const m of order(pos, genMoves(pos, true))) {
      const u = make(pos, m);
      if (leavesCheck(pos)) { unmake(pos, u); continue; }
      const sc = -qs(-beta, -alpha, d - 1);
      unmake(pos, u);
      if (stop) return 0;
      if (sc >= beta) return sc;
      if (sc > alpha) alpha = sc;
    }
    return alpha;
  };
  const nega = (d, alpha, beta, ply) => {
    if (pos.half >= 100) return 0;
    if (d <= 0) return qs(alpha, beta, 4);
    if (++nodes > budget) { stop = true; return 0; }
    let legal = 0, best = -MATE;
    for (const m of order(pos, genMoves(pos))) {
      const u = make(pos, m);
      if (leavesCheck(pos)) { unmake(pos, u); continue; }
      legal++;
      const sc = -nega(d - 1, -beta, -alpha, ply + 1);
      unmake(pos, u);
      if (stop) return 0;
      if (sc > best) best = sc;
      if (sc > alpha) alpha = sc;
      if (alpha >= beta) break;
    }
    if (!legal) return inCheck(pos) ? -MATE + ply : 0;
    return best;
  };
  const root = legalMoves(pos);
  if (!root.length) return null;
  let best = root[0], bestScore = -Infinity;
  for (let d = 1; d <= depth; d++) {
    let iterBest = null, iterScore = -Infinity, alpha = -MATE - 1;
    for (const m of order(pos, root, best)) {
      const u = make(pos, m);
      let sc = -nega(d - 1, -MATE - 1, -alpha, 1);
      if (avoid && sc > 0 && avoid(pos)) sc -= 60;               // don't walk into a repetition when ahead
      unmake(pos, u);
      if (stop) break;
      sc += noise ? (rng() - 0.5) * noise : 0;
      if (sc > iterScore) { iterScore = sc; iterBest = m; }
      if (sc > alpha && !noise) alpha = sc;          // with noise every move needs an exact score, not a bound
    }
    if (stop && d > 1) {
      // keep a partial result only when it already beat the last full answer
      if (iterBest !== null && iterScore > bestScore && iterBest === best) bestScore = iterScore;
      break;
    }
    if (iterBest !== null) { best = iterBest; bestScore = iterScore; }
    if (stop || Math.abs(bestScore) > MATE - 100) break;
  }
  return { move: best, score: bestScore, nodes };
}
