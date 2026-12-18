// Hexland — board geometry and constants (pure data, shared by rules, server and UI).
// 19 pointy-top hexes (radius 2). Vertices (where settlements go) and edges (where roads go)
// are computed once here, so every module uses the same ids.

export const RES = ['wood', 'brick', 'wool', 'grain', 'ore'];
export const RES_ICON = { wood: '🌲', brick: '🧱', wool: '🐑', grain: '🌾', ore: '🪨' };
export const RES_NAME = { wood: 'Wood', brick: 'Brick', wool: 'Wool', grain: 'Grain', ore: 'Ore' };
export const TILE_COLOR = { wood: '#2F9E4F', brick: '#D7743B', wool: '#9BD35A', grain: '#F2C744', ore: '#8F98A8', desert: '#E8D6A0' };
export const TILE_ICON = { wood: '🌲', brick: '🧱', wool: '🐑', grain: '🌾', ore: '⛰️', desert: '🌵' };
export const TILE_BAG = ['wood', 'wood', 'wood', 'wood', 'wool', 'wool', 'wool', 'wool', 'grain', 'grain', 'grain', 'grain', 'brick', 'brick', 'brick', 'ore', 'ore', 'ore', 'desert'];
export const NUMBER_BAG = [2, 3, 3, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11, 11, 12];
export const PORT_BAG = ['any', 'any', 'any', 'any', 'wood', 'brick', 'wool', 'grain', 'ore'];
export const DEV_BAG = [...Array(14).fill('knight'), ...Array(5).fill('vp'), 'road', 'road', 'plenty', 'plenty', 'monopoly', 'monopoly'];
export const DEV_INFO = {
  knight: { icon: '⚔️', name: 'Knight', text: 'Move the robber and steal a card. Three knights or more can win you the Largest Army.' },
  vp: { icon: '⭐', name: 'Victory point', text: 'Worth 1 point. Kept secret until the end.' },
  road: { icon: '🛣️', name: 'Road building', text: 'Build 2 roads for free.' },
  plenty: { icon: '🎁', name: 'Year of plenty', text: 'Take any 2 resources from the bank.' },
  monopoly: { icon: '💰', name: 'Monopoly', text: 'Name a resource: everyone gives you all of theirs.' },
};
export const COST = {
  road: { brick: 1, wood: 1 },
  settlement: { brick: 1, wood: 1, wool: 1, grain: 1 },
  city: { ore: 3, grain: 2 },
  dev: { ore: 1, wool: 1, grain: 1 },
};
export const LIMITS = { road: 15, settlement: 5, city: 4 };
export const BANK_SIZE = 19;
export const pips = n => (n ? 6 - Math.abs(7 - n) : 0);

// ---------------------------------------------------------------- geometry (unit hex size 1)
const SQ3 = Math.sqrt(3);
export const HEXES = [];
for (let r = -2; r <= 2; r++) for (let q = -2; q <= 2; q++) {
  if (Math.abs(q) <= 2 && Math.abs(r) <= 2 && Math.abs(q + r) <= 2) HEXES.push({ q, r, x: SQ3 * (q + r / 2), y: 1.5 * r });
}
export const VERTS = [];
export const EDGES = [];
const vKey = new Map(), eKey = new Map();
const key = (x, y) => `${Math.round(x * 1000)},${Math.round(y * 1000)}`;
HEXES.forEach((h, hi) => {
  h.verts = []; h.edges = [];
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 180) * (60 * k - 30);
    const x = h.x + Math.cos(a), y = h.y + Math.sin(a);
    const kk = key(x, y);
    if (!vKey.has(kk)) { vKey.set(kk, VERTS.length); VERTS.push({ x, y, hexes: [], adj: [], edges: [] }); }
    const vi = vKey.get(kk);
    VERTS[vi].hexes.push(hi);
    h.verts.push(vi);
  }
  for (let k = 0; k < 6; k++) {
    const a = h.verts[k], b = h.verts[(k + 1) % 6];
    const kk = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (!eKey.has(kk)) {
      eKey.set(kk, EDGES.length);
      EDGES.push({ a: Math.min(a, b), b: Math.max(a, b), hexes: [] });
      VERTS[a].adj.push(b); VERTS[b].adj.push(a);
      VERTS[a].edges.push(EDGES.length - 1); VERTS[b].edges.push(EDGES.length - 1);
    }
    const ei = eKey.get(kk);
    EDGES[ei].hexes.push(hi);
    h.edges.push(ei);
  }
});
// neighbouring hexes (share an edge)
HEXES.forEach((h, hi) => { h.adj = [...new Set(h.edges.flatMap(e => EDGES[e].hexes).filter(x => x !== hi))]; });
export const edgeBetween = (a, b) => VERTS[a].edges.find(e => EDGES[e].a === Math.min(a, b) && EDGES[e].b === Math.max(a, b));

// 9 harbours spread evenly along the coast
const coast = EDGES.map((e, i) => ({ i, e })).filter(({ e }) => e.hexes.length === 1)
  .map(({ i, e }) => ({ i, ang: Math.atan2((VERTS[e.a].y + VERTS[e.b].y) / 2, (VERTS[e.a].x + VERTS[e.b].x) / 2) }))
  .sort((p, q) => p.ang - q.ang).map(p => p.i);
export const PORT_EDGES = [0, 3, 7, 10, 13, 17, 20, 23, 27].map(k => coast[k]);
