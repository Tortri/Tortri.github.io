// Card helpers shared by every card game (pure JS: runs in the browser and on the server).
// A card is a short string:
//   French deck: rank 1–13 + suit s h d c          e.g. '1s' (ace of spades), '12h' (queen of hearts)
//   Spanish deck: rank 1–7, 8, 9, 10–12 + suit O C E B   e.g. '1O' (as de oros), '12B' (rey de bastos)
//   Jokers: 'X1', 'X2', …
export const FRENCH_SUITS = ['s', 'h', 'd', 'c'];
export const SPANISH_SUITS = ['O', 'C', 'E', 'B'];

export const isJoker = c => c[0] === 'X';
export const rankOf = c => (isJoker(c) ? 0 : parseInt(c, 10));
export const suitOf = c => (isJoker(c) ? 'X' : c[c.length - 1]);

export function frenchDeck(jokers = 0) {
  const d = [];
  for (const s of FRENCH_SUITS) for (let r = 1; r <= 13; r++) d.push(`${r}${s}`);
  for (let i = 1; i <= jokers; i++) d.push(`X${i}`);
  return d;
}

export function spanishDeck(size = 40, jokers = 0) {
  const ranks = size === 48 ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [1, 2, 3, 4, 5, 6, 7, 10, 11, 12];
  const d = [];
  for (const s of SPANISH_SUITS) for (const r of ranks) d.push(`${r}${s}`);
  for (let i = 1; i <= jokers; i++) d.push(`X${i}`);
  return d;
}

export function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Removes the given cards from a hand (each once). Returns false if any is missing.
export function takeCards(hand, cards) {
  const h = hand.slice();
  for (const c of cards) {
    const i = h.indexOf(c);
    if (i < 0) return false;
    h.splice(i, 1);
  }
  hand.length = 0; hand.push(...h);
  return true;
}

// short readable names for logs: "7♥", "Q♠", "joker", "rey de copas"
const FR_SYM = { s: '♠', h: '♥', d: '♦', c: '♣' };
const ES_NAME = { O: 'oros', C: 'copas', E: 'espadas', B: 'bastos' };
export function cardName(c) {
  if (isJoker(c)) return 'a joker';
  const s = suitOf(c), r = rankOf(c);
  if (FR_SYM[s]) return `${({ 1: 'A', 11: 'J', 12: 'Q', 13: 'K' })[r] || r}${FR_SYM[s]}`;
  return `${({ 1: 'as', 10: 'sota', 11: 'caballo', 12: 'rey' })[r] || r} de ${ES_NAME[s]}`;
}

export class GameError extends Error { constructor(msg) { super(msg); this.user = true; } }
export const fail = msg => { throw new GameError(msg); };

// Every subset of a small array (hands are ≤ 8 cards).
export function subsets(arr, min = 1) {
  const out = [];
  for (let m = 1; m < 1 << arr.length; m++) {
    const s = [];
    for (let i = 0; i < arr.length; i++) if (m & (1 << i)) s.push(arr[i]);
    if (s.length >= min) out.push(s);
  }
  return out;
}
