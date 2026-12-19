// Hexland — rules and bots (a Catan-style settlers game). Pure JS: browser + server.
// Setup: everyone places a settlement + road, then again in reverse order (the second settlement
// pays out its neighbouring tiles). Each turn: roll two dice, tiles with that number produce, then
// build, buy development cards and trade. A 7 moves the robber. First to the target points wins.
import { RES, HEXES, VERTS, EDGES, TILE_BAG, NUMBER_BAG, PORT_BAG, PORT_EDGES, DEV_BAG, DEV_INFO, COST, LIMITS, BANK_SIZE, RES_NAME, pips } from './data.js';
import { shuffle, fail, GameError } from '../shared/cards.js';

const SETTINGS = [
  { key: 'vp', label: 'Points to win', type: 'choice', default: 10, options: [8, 10, 12].map(v => ({ value: v, label: String(v) })) },
  { key: 'desertCenter', label: 'Desert in the middle', type: 'toggle', default: true, hint: 'The desert (where the robber starts) is always the centre tile. Everything else is shuffled.' },
  { key: 'moveTown', label: 'Move the settlement when building a city', type: 'toggle', default: true, hint: 'When a settlement becomes a city, you can put that settlement somewhere else along your roads, for free.' },
  { key: 'hiddenNumbers', label: 'Hide numbers during setup', type: 'toggle', default: true, hint: 'The numbers show up once everyone has placed their first settlements and roads.' },
  { key: 'friendly', label: 'Friendly robber', type: 'toggle', default: false, hint: 'The robber can’t be put next to players with 2 points or fewer.' },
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
const nm = (s, i) => s.players[i].name;
const empty = () => Object.fromEntries(RES.map(r => [r, 0]));
export const count = res => RES.reduce((t, r) => t + (res[r] || 0), 0);
export const canPay = (res, cost) => RES.every(r => (res[r] || 0) >= (cost[r] || 0));
const listRes = obj => RES.filter(r => obj[r]).map(r => `${obj[r]} ${RES_NAME[r].toLowerCase()}`).join(', ');

function pay(s, seat, cost) {
  const p = s.players[seat];
  for (const r of RES) { const n = cost[r] || 0; p.res[r] -= n; s.bank[r] += n; }
}
function give(s, seat, r, n) { const k = Math.min(n, s.bank[r]); s.players[seat].res[r] += k; s.bank[r] -= k; return k; }

// ---------------------------------------------------------------- board queries
export const buildingAt = (s, v) => s.buildings[v] || null;
const ownRoad = (s, e, seat) => s.roads[e] === seat;
export function settlementSpotOk(s, v, { setup = false, seat } = {}) {
  if (s.buildings[v]) return false;
  if (VERTS[v].adj.some(a => s.buildings[a])) return false;           // distance rule
  if (setup) return true;
  return VERTS[v].edges.some(e => ownRoad(s, e, seat));
}
export function roadSpotOk(s, e, seat, fromVertex = null) {
  if (s.roads[e] !== undefined) return false;
  const { a, b } = EDGES[e];
  if (fromVertex !== null) return a === fromVertex || b === fromVertex;
  const viaVertex = v => {
    const bld = s.buildings[v];
    if (bld && bld.owner === seat) return true;
    if (bld && bld.owner !== seat) return false;                       // can't build through someone else's town
    return VERTS[v].edges.some(x => x !== e && ownRoad(s, x, seat));
  };
  return viaVertex(a) || viaVertex(b);
}
export const legalSettlements = (s, seat, setup = false) => VERTS.map((_, v) => v).filter(v => settlementSpotOk(s, v, { setup, seat }));
export const legalRoads = (s, seat, fromVertex = null) => EDGES.map((_, e) => e).filter(e => roadSpotOk(s, e, seat, fromVertex));
export const pieces = (s, seat) => {
  const b = Object.values(s.buildings).filter(x => x.owner === seat);
  return { settlement: b.filter(x => !x.city).length, city: b.filter(x => x.city).length, road: Object.values(s.roads).filter(o => o === seat).length };
};
export function tradeRate(s, seat, r) {
  let rate = 4;
  for (const p of s.ports) {
    const { a, b } = EDGES[p.edge];
    if ([a, b].some(v => s.buildings[v]?.owner === seat)) {
      if (p.type === r) return 2;
      if (p.type === 'any') rate = 3;
    }
  }
  return rate;
}

export function roadLength(s, seat) {
  const mine = Object.keys(s.roads).map(Number).filter(e => s.roads[e] === seat);
  if (!mine.length) return 0;
  const blocked = v => s.buildings[v] && s.buildings[v].owner !== seat;
  let best = 0;
  const used = new Set();
  const dfs = (v, len) => {
    best = Math.max(best, len);
    if (blocked(v)) return;
    for (const e of VERTS[v].edges) {
      if (used.has(e) || s.roads[e] !== seat) continue;
      used.add(e);
      const { a, b } = EDGES[e];
      dfs(a === v ? b : a, len + 1);
      used.delete(e);
    }
  };
  for (const e of mine) {
    const { a, b } = EDGES[e];
    used.add(e); dfs(a, 1); dfs(b, 1); used.delete(e);
  }
  return best;
}
function updateLongest(s, ev) {
  const L = s.players.map((_, i) => roadLength(s, i));
  s.players.forEach((p, i) => { p.road = L[i]; });
  const h = s.longest;
  const top = Math.max(...L);
  if (h !== null && L[h] >= 5 && L[h] >= top) return;
  const cands = L.map((l, i) => i).filter(i => L[i] === top);
  const next = top >= 5 && cands.length === 1 ? cands[0] : (h !== null && L[h] >= 5 && cands.includes(h) ? h : null);
  if (next !== h) {
    s.longest = next;
    if (next !== null) { ev.push({ type: 'longest', seat: next }); log(s, `🛣️ ${nm(s, next)} has the Longest Road (${top}).`); }
    else log(s, '🛣️ Nobody holds the Longest Road now.');
  }
}
function updateArmy(s, seat, ev) {
  const k = s.players[seat].knights;
  if (k < 3) return;
  if (s.army === null || (s.army !== seat && k > s.players[s.army].knights)) {
    s.army = seat;
    ev.push({ type: 'army', seat });
    log(s, `⚔️ ${nm(s, seat)} has the Largest Army (${k} knights).`);
  }
}
export function points(s, seat, { hidden = true } = {}) {
  const p = s.players[seat];
  const b = pieces(s, seat);
  let v = b.settlement + 2 * b.city + (s.longest === seat ? 2 : 0) + (s.army === seat ? 2 : 0);
  if (hidden) v += p.dev.filter(d => d.type === 'vp').length;
  return v;
}

// ---------------------------------------------------------------- setup
const CENTER = HEXES.findIndex(h => Math.hypot(h.x, h.y) < 0.01);
function shuffleTiles(rng, desertCenter) {
  if (!desertCenter) return shuffle(TILE_BAG, rng);
  const rest = shuffle(TILE_BAG.filter(t => t !== 'desert'), rng);
  rest.splice(CENTER, 0, 'desert');
  return rest;
}
function makeBoard(rng, desertCenter) {
  for (let tries = 0; tries < 500; tries++) {
    const tiles = shuffleTiles(rng, desertCenter);
    const nums = shuffle(NUMBER_BAG, rng);
    let k = 0;
    const hexes = tiles.map(res => ({ res, num: res === 'desert' ? 0 : nums[k++] }));
    const hot = i => hexes[i].num === 6 || hexes[i].num === 8;
    if (HEXES.every((h, i) => !hot(i) || !h.adj.some(hot))) return hexes;
  }
  const tiles = shuffleTiles(rng, desertCenter), nums = shuffle(NUMBER_BAG, rng);
  let k = 0;
  return tiles.map(res => ({ res, num: res === 'desert' ? 0 : nums[k++] }));
}

export function setup(players, settings, rng) {
  const st = clean(settings);
  const hexes = makeBoard(rng, st.desertCenter);
  const n = players.length;
  const order = [...players.keys(), ...[...players.keys()].reverse()];
  const s = {
    settings: st,
    hexes, robber: hexes.findIndex(h => h.res === 'desert'),
    ports: shuffle(PORT_BAG, rng).map((type, k) => ({ edge: PORT_EDGES[k], type })),
    buildings: {}, roads: {},
    players: players.map(p => ({ name: p.name, avatar: p.avatar, res: empty(), dev: [], knights: 0, road: 0 })),
    bank: Object.fromEntries(RES.map(r => [r, BANK_SIZE])),
    devDeck: shuffle(DEV_BAG, rng),
    phase: 'setup', setup: { order, i: 0, step: 'settlement', last: null },
    turn: order[0], dice: null, discards: {}, victims: [], afterRobber: 'main', devPlayed: false, freeRoads: 0,
    offer: null, nextOfferId: 1, trades: 0, longest: null, army: null, round: 0, log: [], over: null,
  };
  log(s, `Setup: ${players[0].name} places first. ${n > 1 ? 'Then everyone, and back again.' : ''}`);
  return s;
}

function checkWin(s, ev) {
  if (s.over || s.phase === 'setup') return;
  const p = points(s, s.turn);
  if (p >= s.settings.vp) {
    const ranking = s.players.map((_, i) => ({ seat: i, vp: points(s, i) })).sort((a, b) => b.vp - a.vp);
    s.over = { winner: s.turn, ranking };
    s.phase = 'over';
    ev.push({ type: 'win', seat: s.turn });
    log(s, `🏆 ${nm(s, s.turn)} wins with ${p} points!`);
  }
}

function produce(s, sum, ev) {
  const gains = s.players.map(() => empty());
  const want = empty();
  HEXES.forEach((h, hi) => {
    const t = s.hexes[hi];
    if (t.num !== sum || hi === s.robber) return;
    for (const v of h.verts) {
      const b = s.buildings[v];
      if (!b) continue;
      gains[b.owner][t.res] += b.city ? 2 : 1;
      want[t.res] += b.city ? 2 : 1;
    }
  });
  const out = s.players.map(() => empty());
  for (const r of RES) {
    if (!want[r]) continue;
    const takers = gains.map((g, i) => i).filter(i => gains[i][r]);
    if (want[r] > s.bank[r] && takers.length > 1) { log(s, `The bank ran out of ${RES_NAME[r].toLowerCase()}.`); continue; }
    for (const i of takers) out[i][r] = give(s, i, r, gains[i][r]);
  }
  const got = out.map((o, i) => ({ seat: i, res: o })).filter(x => count(x.res));
  ev.push({ type: 'produce', sum, got });
  for (const g of got) log(s, `${nm(s, g.seat)} gets ${listRes(g.res)}.`);
  if (!got.length) log(s, 'Nobody gets anything.');
}

function startRobber(s, seat, after, ev) {
  s.afterRobber = after;
  s.phase = 'robber';
  ev.push({ type: 'robberTurn', seat });
}

function finishRobber(s) {
  s.phase = s.afterRobber;
  s.victims = [];
}

function steal(s, thief, victim, rng, ev) {
  const p = s.players[victim];
  const bag = RES.flatMap(r => Array(p.res[r]).fill(r));
  if (!bag.length) return;
  const r = bag[Math.floor(rng() * bag.length)];
  p.res[r]--; s.players[thief].res[r]++;
  ev.push({ type: 'steal', thief, victim, res: r });
  log(s, `🦹 ${nm(s, thief)} stole a card from ${nm(s, victim)}.`);
}

function nextTurn(s, ev) {
  for (const d of s.players[s.turn].dev) d.new = false;
  s.turn = (s.turn + 1) % s.players.length;
  if (s.turn === 0) s.round++;
  s.phase = 'roll'; s.devPlayed = false; s.offer = null; s.trades = 0; s.dice = null; s.freeRoads = 0;
  ev.push({ type: 'turn', seat: s.turn });
  checkWin(s, ev);
}

const needTurn = (s, seat, ...phases) => {
  if (s.turn !== seat) fail(`It’s ${nm(s, s.turn)}’s turn`);
  if (phases.length && !phases.includes(s.phase)) fail('You can’t do that right now');
};
const vIdx = v => { v = Number(v); if (!Number.isInteger(v) || !VERTS[v]) fail('Pick a corner'); return v; };
const eIdx = e => { e = Number(e); if (!Number.isInteger(e) || !EDGES[e]) fail('Pick a road spot'); return e; };
const resObj = x => { const o = empty(); for (const r of RES) o[r] = Math.max(0, Math.floor(Number(x?.[r]) || 0)); return o; };

const MOVES = {
  // ---- setup
  placeSettlement(s, seat, mv, rng, ev) {
    if (s.phase === 'relocate') {
      needTurn(s, seat, 'relocate');
      const v = vIdx(mv.v);
      if (!settlementSpotOk(s, v, { seat })) fail('Pick a free corner on one of your roads, not next to another town');
      s.buildings[v] = { owner: seat, city: false };
      s.phase = 'main';
      ev.push({ type: 'build', kind: 'settlement', seat, v });
      log(s, `🏠 ${nm(s, seat)} moved their settlement to a new spot.`);
      updateLongest(s, ev);
      return;
    }
    if (s.phase === 'setup') {
      needTurn(s, seat, 'setup');
      if (s.setup.step !== 'settlement') fail('Place your road next to it');
      const v = vIdx(mv.v);
      if (!settlementSpotOk(s, v, { setup: true, seat })) fail('Too close to another town');
      s.buildings[v] = { owner: seat, city: false };
      ev.push({ type: 'build', kind: 'settlement', seat, v });
      const second = s.setup.i >= s.players.length;
      if (second) {
        const got = empty();
        for (const hi of VERTS[v].hexes) { const r = s.hexes[hi].res; if (r !== 'desert') got[r] += give(s, seat, r, 1); }
        if (count(got)) { ev.push({ type: 'produce', sum: 0, got: [{ seat, res: got }] }); log(s, `${nm(s, seat)} starts with ${listRes(got)}.`); }
      }
      s.setup.step = 'road'; s.setup.last = v;
      log(s, `🏠 ${nm(s, seat)} placed a settlement.`);
      return;
    }
    return MOVES.build(s, seat, { kind: 'settlement', v: mv.v }, rng, ev);
  },
  placeRoad(s, seat, mv, rng, ev) {
    if (s.phase !== 'setup') return MOVES.build(s, seat, { kind: 'road', e: mv.e }, rng, ev);
    needTurn(s, seat, 'setup');
    if (s.setup.step !== 'road') fail('Place a settlement first');
    const e = eIdx(mv.e);
    if (!roadSpotOk(s, e, seat, s.setup.last)) fail('The road must touch the settlement you just placed');
    s.roads[e] = seat;
    ev.push({ type: 'build', kind: 'road', seat, e });
    log(s, `🛣️ ${nm(s, seat)} placed a road.`);
    s.setup.i++;
    if (s.setup.i >= s.setup.order.length) {
      s.phase = 'roll'; s.turn = s.setup.order[0]; s.round = 1;
      if (s.settings.hiddenNumbers !== false) { ev.push({ type: 'reveal' }); log(s, '🔢 The numbers are revealed!'); }
      log(s, `Setup done — ${nm(s, s.turn)} rolls first.`);
      ev.push({ type: 'turn', seat: s.turn });
    } else {
      s.setup.step = 'settlement'; s.setup.last = null;
      s.turn = s.setup.order[s.setup.i];
    }
  },

  // ---- turn
  roll(s, seat, mv, rng, ev) {
    needTurn(s, seat, 'roll');
    const d = [1 + Math.floor(rng() * 6), 1 + Math.floor(rng() * 6)], sum = d[0] + d[1];
    s.dice = d;
    ev.push({ type: 'roll', seat, dice: d });
    log(s, `${nm(s, seat)} rolled ${sum}.`);
    if (sum !== 7) { produce(s, sum, ev); s.phase = 'main'; return; }
    s.discards = {};
    s.players.forEach((p, i) => { const n = count(p.res); if (n > 7) s.discards[i] = Math.floor(n / 2); });
    ev.push({ type: 'seven', seat });
    if (Object.keys(s.discards).length) {
      s.phase = 'discard';
      log(s, `7! ${Object.keys(s.discards).map(i => nm(s, +i)).join(', ')} must give back half their cards.`);
    } else startRobber(s, seat, 'main', ev);
  },
  discard(s, seat, mv, rng, ev) {
    if (s.phase !== 'discard' || !s.discards[seat]) fail('You don’t need to give cards back');
    const d = resObj(mv.res);
    if (count(d) !== s.discards[seat]) fail(`Give back exactly ${s.discards[seat]} cards`);
    if (!canPay(s.players[seat].res, d)) fail('You don’t have those cards');
    pay(s, seat, d);
    delete s.discards[seat];
    ev.push({ type: 'discard', seat, n: count(d) });
    log(s, `${nm(s, seat)} gave back ${count(d)} cards.`);
    if (!Object.keys(s.discards).length) startRobber(s, s.turn, 'main', ev);
  },
  moveRobber(s, seat, mv, rng, ev) {
    needTurn(s, seat, 'robber');
    const h = Number(mv.hex);
    if (!Number.isInteger(h) || !HEXES[h]) fail('Pick a tile');
    if (h === s.robber) fail('Move the robber to a different tile');
    const owners = [...new Set(HEXES[h].verts.map(v => s.buildings[v]?.owner).filter(o => o !== undefined))];
    if (s.settings.friendly && owners.some(o => o !== seat && points(s, o, { hidden: false }) <= 2)) fail('Friendly robber: someone there has 2 points or fewer');
    s.robber = h;
    ev.push({ type: 'robber', seat, hex: h });
    log(s, `🦹 ${nm(s, seat)} moved the robber.`);
    const victims = owners.filter(o => o !== seat && count(s.players[o].res) > 0);
    if (!victims.length) return finishRobber(s);
    if (victims.length === 1) { steal(s, seat, victims[0], rng, ev); return finishRobber(s); }
    s.victims = victims; s.phase = 'steal';
  },
  steal(s, seat, mv, rng, ev) {
    needTurn(s, seat, 'steal');
    const v = Number(mv.from);
    if (!s.victims.includes(v)) fail('Pick someone next to the robber');
    steal(s, seat, v, rng, ev);
    finishRobber(s);
  },
  build(s, seat, mv, rng, ev) {
    needTurn(s, seat, 'main', 'roads');
    const p = s.players[seat], have = pieces(s, seat);
    const kind = mv.kind;
    if (s.phase === 'roads' && kind !== 'road') fail('Place your free roads first');
    if (kind === 'road') {
      const e = eIdx(mv.e);
      if (have.road >= LIMITS.road) fail('You have no roads left');
      if (!roadSpotOk(s, e, seat)) fail('Roads must connect to your roads or towns');
      const free = s.phase === 'roads';
      if (!free && !canPay(p.res, COST.road)) fail('A road costs 1 brick and 1 wood');
      if (!free) pay(s, seat, COST.road);
      s.roads[e] = seat;
      ev.push({ type: 'build', kind: 'road', seat, e });
      if (free && --s.freeRoads <= 0) s.phase = 'main';
      if (free && s.freeRoads > 0 && !legalRoads(s, seat).length) { s.freeRoads = 0; s.phase = 'main'; }
      updateLongest(s, ev);
    } else if (kind === 'settlement') {
      const v = vIdx(mv.v);
      if (have.settlement >= LIMITS.settlement) fail('You have no settlements left — upgrade one to a city');
      if (!settlementSpotOk(s, v, { seat })) fail(s.buildings[v] || VERTS[v].adj.some(a => s.buildings[a]) ? 'Too close to another town' : 'Settlements must touch one of your roads');
      if (!canPay(p.res, COST.settlement)) fail('A settlement costs brick, wood, wool and grain');
      pay(s, seat, COST.settlement);
      s.buildings[v] = { owner: seat, city: false };
      ev.push({ type: 'build', kind: 'settlement', seat, v });
      updateLongest(s, ev);
    } else if (kind === 'city') {
      const v = vIdx(mv.v);
      if (s.buildings[v]?.owner !== seat || s.buildings[v].city) fail('Upgrade one of your settlements');
      if (have.city >= LIMITS.city) fail('You have no cities left');
      if (!canPay(p.res, COST.city)) fail('A city costs 3 ore and 2 grain');
      pay(s, seat, COST.city);
      s.buildings[v].city = true;
      ev.push({ type: 'build', kind: 'city', seat, v });
      // house rule: the settlement that was there can move somewhere else on your roads
      if (s.settings.moveTown && legalSettlements(s, seat).length) { s.phase = 'relocate'; ev.push({ type: 'relocate', seat }); }
    } else fail('Unknown building');
    log(s, `🔨 ${nm(s, seat)} built a ${kind}.`);
  },
  buyDev(s, seat, mv, rng, ev) {
    needTurn(s, seat, 'main');
    const p = s.players[seat];
    if (!s.devDeck.length) fail('No development cards left');
    if (!canPay(p.res, COST.dev)) fail('A development card costs ore, wool and grain');
    pay(s, seat, COST.dev);
    const type = s.devDeck.shift();
    p.dev.push({ type, new: true });
    ev.push({ type: 'buyDev', seat, card: type });
    log(s, `🃏 ${nm(s, seat)} bought a development card.`);
  },
  playDev(s, seat, mv, rng, ev) {
    needTurn(s, seat, 'roll', 'main');
    const p = s.players[seat];
    if (s.devPlayed) fail('Only one development card per turn');
    const type = mv.card;
    if (!['knight', 'road', 'plenty', 'monopoly'].includes(type)) fail('Pick a card to play');
    if (s.phase === 'roll' && type !== 'knight') fail('Only knights can be played before rolling');
    const i = p.dev.findIndex(d => d.type === type && !d.new);
    if (i < 0) fail(p.dev.some(d => d.type === type) ? 'You can’t play a card on the turn you bought it' : 'You don’t have that card');
    p.dev.splice(i, 1);
    s.devPlayed = true;
    ev.push({ type: 'playDev', seat, card: type });
    log(s, `${DEV_INFO[type].icon} ${nm(s, seat)} played ${DEV_INFO[type].name}.`);
    if (type === 'knight') {
      p.knights++;
      updateArmy(s, seat, ev);
      startRobber(s, seat, s.phase, ev);
    } else if (type === 'road') {
      s.freeRoads = Math.min(2, LIMITS.road - pieces(s, seat).road);
      if (s.freeRoads > 0 && legalRoads(s, seat).length) s.phase = 'roads'; else s.freeRoads = 0;
    } else if (type === 'plenty') {
      const a = RES.includes(mv.res) ? mv.res : null, b = RES.includes(mv.res2) ? mv.res2 : null;
      if (!a || !b) fail('Pick two resources');
      give(s, seat, a, 1); give(s, seat, b, 1);
    } else if (type === 'monopoly') {
      const r = RES.includes(mv.res) ? mv.res : null;
      if (!r) fail('Pick a resource');
      let total = 0;
      s.players.forEach((q, j) => { if (j !== seat) { total += q.res[r]; p.res[r] += q.res[r]; q.res[r] = 0; } });
      ev.push({ type: 'monopoly', seat, res: r, n: total });
      log(s, `💰 ${nm(s, seat)} took ${total} ${RES_NAME[r].toLowerCase()}.`);
    }
  },
  skipRelocate(s, seat) { needTurn(s, seat, 'relocate'); s.phase = 'main'; },
  endRoads(s, seat) { needTurn(s, seat, 'roads'); s.freeRoads = 0; s.phase = 'main'; },
  bankTrade(s, seat, mv, rng, ev) {
    needTurn(s, seat, 'main');
    const g = mv.give, w = mv.get;
    if (!RES.includes(g) || !RES.includes(w) || g === w) fail('Pick what to give and what to get');
    const rate = tradeRate(s, seat, g);
    if (s.players[seat].res[g] < rate) fail(`You need ${rate} ${RES_NAME[g].toLowerCase()}`);
    if (s.bank[w] < 1) fail('The bank is out of that');
    pay(s, seat, { [g]: rate });
    give(s, seat, w, 1);
    s.trades++;
    ev.push({ type: 'bankTrade', seat, give: g, rate, get: w });
    log(s, `🏦 ${nm(s, seat)} traded ${rate} ${RES_NAME[g].toLowerCase()} for 1 ${RES_NAME[w].toLowerCase()}.`);
  },
  offer(s, seat, mv, rng, ev) {
    needTurn(s, seat, 'main');
    const g = resObj(mv.give), w = resObj(mv.get);
    if (!count(g) || !count(w)) fail('Offer something and ask for something');
    if (!canPay(s.players[seat].res, g)) fail('You don’t have those cards');
    const to = mv.to === undefined || mv.to === null || Number(mv.to) < 0 ? -1 : Number(mv.to);
    if (to >= 0 && (!s.players[to] || to === seat)) fail('Pick another player');
    s.offer = { id: s.nextOfferId++, from: seat, to, give: g, get: w, declined: [] };
    ev.push({ type: 'offer', seat, to });
    log(s, `🤝 ${nm(s, seat)} offers ${listRes(g)} for ${listRes(w)}.`);
  },
  acceptOffer(s, seat, mv, rng, ev) {
    const o = s.offer;
    if (!o || o.id !== Number(mv.id)) fail('That offer is gone');
    if (seat === o.from || (o.to >= 0 && o.to !== seat)) fail('That offer isn’t for you');
    if (!canPay(s.players[seat].res, o.get)) fail('You don’t have what they asked for');
    if (!canPay(s.players[o.from].res, o.give)) fail('They no longer have those cards');
    for (const r of RES) {
      s.players[o.from].res[r] += o.get[r] - o.give[r];
      s.players[seat].res[r] += o.give[r] - o.get[r];
    }
    s.offer = null;
    ev.push({ type: 'trade', from: o.from, to: seat });
    log(s, `🤝 ${nm(s, seat)} accepted ${nm(s, o.from)}’s trade.`);
  },
  declineOffer(s, seat, mv) {
    const o = s.offer;
    if (!o || o.id !== Number(mv.id) || seat === o.from) return;
    if (!o.declined.includes(seat)) o.declined.push(seat);
  },
  cancelOffer(s, seat) { if (s.offer?.from === seat) s.offer = null; },
  endTurn(s, seat, mv, rng, ev) {
    needTurn(s, seat, 'main');
    nextTurn(s, ev);
  },
  resign(s, seat, mv, rng, ev) {
    const p = s.players[seat];
    if (p.out) return;
    for (const r of RES) { s.bank[r] += p.res[r]; p.res[r] = 0; }
    s.devDeck.push(...p.dev.map(d => d.type)); p.dev = [];
    p.out = true;
    ev.push({ type: 'out', seat });
    log(s, `${p.name} left the game.`);
    const left = s.players.map((q, i) => i).filter(i => !s.players[i].out);
    if (left.length === 1) {
      s.over = { winner: left[0], ranking: s.players.map((_, i) => ({ seat: i, vp: points(s, i) })).sort((a, b) => b.vp - a.vp) };
      s.phase = 'over'; ev.push({ type: 'win', seat: left[0] });
      return;
    }
    delete s.discards[seat];
    if (s.phase === 'discard' && !Object.keys(s.discards).length) startRobber(s, s.turn, 'main', ev);
    if (s.offer && (s.offer.from === seat || s.offer.to === seat)) s.offer = null;
    if (s.turn === seat) {
      if (s.phase === 'relocate') s.phase = 'main';
      if (s.phase === 'setup') {
        // skip their remaining setup placements
        s.setup.order = s.setup.order.filter((x, k) => k < s.setup.i || x !== seat);
        s.setup.step = 'settlement'; s.setup.last = null;
        if (s.setup.i >= s.setup.order.length) { s.phase = 'roll'; s.turn = s.setup.order.find(x => !s.players[x].out) ?? left[0]; }
        else s.turn = s.setup.order[s.setup.i];
      } else {
        s.phase = 'main';
        let n = 0;
        do { nextTurn(s, ev); } while (s.players[s.turn].out && ++n < 8);
      }
    }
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
  // skip players who left
  let guard = 0;
  while (!state.over && state.phase === 'roll' && state.players[state.turn].out && guard++ < 8) nextTurn(state, ev);
  checkWin(state, ev);
  return { state, events: ev };
}

export function waitingFor(s) {
  if (s.over) return [];
  if (s.phase === 'discard') return Object.keys(s.discards).map(Number);
  return [s.turn];
}
export function botOptional(s) {
  if (!s.offer || s.over) return [];
  return s.players.map((_, i) => i).filter(i => i !== s.offer.from && !s.players[i].out && (s.offer.to < 0 || s.offer.to === i) && !s.offer.declined.includes(i));
}

export const numbersHidden = s => s.phase === 'setup' && s.settings.hiddenNumbers !== false;
export function view(s, seat) {
  return {
    ...s,
    hexes: numbersHidden(s) ? s.hexes.map(h => ({ res: h.res, num: h.res === 'desert' ? 0 : null })) : s.hexes,
    devDeck: s.devDeck.length,
    players: s.players.map((p, i) => ({
      ...p,
      res: i === seat ? p.res : null, resCount: count(p.res),
      dev: i === seat ? p.dev : null, devCount: p.dev.length,
      vp: points(s, i, { hidden: i === seat || !!s.over }),
    })),
  };
}
export function viewEvents(events, seat) {
  return events.map(e => {
    if (e.type === 'steal' && e.thief !== seat && e.victim !== seat) return { ...e, res: null };
    if (e.type === 'buyDev' && e.seat !== seat) return { ...e, card: null };
    return e;
  });
}
export function summary(s) {
  if (s.over) return `${s.players[s.over.winner].name} won`;
  return s.phase === 'setup' ? 'Setting up' : `Round ${s.round}`;
}
export function animTime(events) {
  let t = 0;
  for (const e of events) {
    if (e.type === 'roll') t += 900;
    else if (e.type === 'produce') t += 700;
    else if (e.type === 'build' || e.type === 'robber' || e.type === 'steal') t += 450;
    else if (e.type === 'win') t += 1000;
  }
  return t;
}
export function check(s) {
  for (const r of RES) {
    const total = s.bank[r] + s.players.reduce((t, p) => t + p.res[r], 0);
    if (total !== BANK_SIZE) throw new Error(`${r} total ${total}`);
    if (s.players.some(p => p.res[r] < 0)) throw new Error('negative ' + r);
  }
  s.players.forEach((_, i) => {
    const b = pieces(s, i);
    if (b.settlement > LIMITS.settlement || b.city > LIMITS.city || b.road > LIMITS.road) throw new Error('too many pieces');
  });
}

// ---------------------------------------------------------------- bots
const RES_WEIGHT = { wood: 1.1, brick: 1.1, wool: 0.9, grain: 1.05, ore: 1.0 };
function spotValue(s, v, seat, level) {
  let val = 0;
  const kinds = new Set();
  for (const hi of VERTS[v].hexes) {
    const t = s.hexes[hi];
    if (t.res === 'desert') continue;
    const pv = (t.num == null ? 3.2 : pips(t.num)) * (hi === s.robber ? 0.4 : 1);
    val += pv * (level === 'easy' ? 1 : level === 'hard' && s.phase !== 'setup' && (t.res === 'ore' || t.res === 'grain') ? 1.25 : RES_WEIGHT[t.res]);
    kinds.add(t.res);
  }
  if (level !== 'easy') val += kinds.size * 1.2;
  for (const p of s.ports) { const { a, b } = EDGES[p.edge]; if (a === v || b === v) val += p.type === 'any' ? 1.2 : 0.8; }
  return val;
}
// best settlement spot reachable by building roads (distance ≤ 2 roads from my network)
function expansionTarget(s, seat, level) {
  const network = new Set();
  for (const [e, o] of Object.entries(s.roads)) if (o === seat) { network.add(EDGES[e].a); network.add(EDGES[e].b); }
  for (const [v, b] of Object.entries(s.buildings)) if (b.owner === seat) network.add(Number(v));
  let best = null;
  const seen = new Map();
  let frontier = [...network].map(v => [v, null]);
  for (let depth = 1; depth <= 3; depth++) {
    const next = [];
    for (const [v, firstEdge] of frontier) {
      if (s.buildings[v] && s.buildings[v].owner !== seat) continue;
      for (const e of VERTS[v].edges) {
        if (s.roads[e] !== undefined) continue;
        const w = EDGES[e].a === v ? EDGES[e].b : EDGES[e].a;
        if (seen.has(w) || network.has(w)) continue;
        const fe = firstEdge ?? e;
        seen.set(w, fe);
        if (settlementSpotOk(s, w, { setup: true, seat })) {
          const score = spotValue(s, w, seat, level) - depth * 1.5;
          if (!best || score > best.score) best = { v: w, edge: fe, score };
        }
        next.push([w, fe]);
      }
    }
    frontier = next;
  }
  return best;
}
const missing = (res, cost) => RES.reduce((t, r) => t + Math.max(0, (cost[r] || 0) - (res[r] || 0)), 0);
// what the bot is saving up for next
function need(s, seat) {
  const res = s.players[seat].res, have = pieces(s, seat);
  const canCity = have.settlement > 0 && have.city < LIMITS.city;
  const spots = have.settlement < LIMITS.settlement && legalSettlements(s, seat).length > 0;
  if (canCity) return spots && missing(res, COST.settlement) < missing(res, COST.city) ? COST.settlement : COST.city;
  if (spots) return COST.settlement;
  return have.road < LIMITS.road ? COST.road : COST.dev;
}
export function bot(s, seat, level, rng) {
  const me = s.players[seat], res = me.res;
  const pick = arr => arr[Math.floor(rng() * arr.length)];
  // answer a trade offer
  if (s.offer && s.offer.from !== seat && s.turn !== seat) {
    const o = s.offer;
    if (!canPay(res, o.get)) return { type: 'declineOffer', id: o.id };
    const target = need(s, seat);
    const helps = RES.some(r => o.give[r] && (target[r] || 0) > res[r]);
    const hurts = RES.some(r => o.get[r] && res[r] - o.get[r] < (target[r] || 0));
    const ok = level === 'easy' ? rng() < 0.5 : helps && !hurts && count(o.get) <= count(o.give) + (level === 'normal' ? 1 : 0);
    return { type: ok ? 'acceptOffer' : 'declineOffer', id: o.id };
  }
  if (s.phase === 'discard') {
    let n = s.discards[seat];
    const keep = need(s, seat), d = empty(), left = { ...res };
    while (n > 0) {
      const r = RES.filter(x => left[x] > 0).sort((a, b) => (left[b] - (keep[b] || 0)) - (left[a] - (keep[a] || 0)))[0];
      d[r]++; left[r]--; n--;
    }
    return { type: 'discard', res: d };
  }
  if (s.phase === 'setup') {
    if (s.setup.step === 'settlement') {
      const spots = legalSettlements(s, seat, true).map(v => ({ v, val: spotValue(s, v, seat, level) })).sort((a, b) => b.val - a.val);
      return { type: 'placeSettlement', v: level === 'easy' ? pick(spots.slice(0, 8)).v : spots[0].v };
    }
    const roads = legalRoads(s, seat, s.setup.last);
    const score = e => { const { a, b } = EDGES[e]; const far = a === s.setup.last ? b : a; return Math.max(0, ...VERTS[far].adj.filter(w => settlementSpotOk(s, w, { setup: true, seat })).map(w => spotValue(s, w, seat, level))); };
    return { type: 'placeRoad', e: level === 'easy' ? pick(roads) : roads.sort((a, b) => score(b) - score(a))[0] };
  }
  if (s.phase === 'robber') {
    const opts = HEXES.map((h, i) => i).filter(i => i !== s.robber).map(i => {
      let v = 0, mine = false;
      for (const vv of HEXES[i].verts) {
        const b = s.buildings[vv];
        if (!b) continue;
        if (b.owner === seat) mine = true;
        else v += pips(s.hexes[i].num) * (b.city ? 2 : 1) * (1 + points(s, b.owner, { hidden: false }) / 10);
      }
      const blocked = s.settings.friendly && HEXES[i].verts.some(vv => { const b = s.buildings[vv]; return b && b.owner !== seat && points(s, b.owner, { hidden: false }) <= 2; });
      return { i, v: mine ? v - 20 : v, blocked };
    }).filter(o => !o.blocked).sort((a, b) => b.v - a.v);
    const choice = level === 'easy' ? pick(opts.slice(0, 6)) : opts[0];
    return { type: 'moveRobber', hex: (choice || { i: (s.robber + 1) % HEXES.length }).i };
  }
  if (s.phase === 'relocate') {
    const spots = legalSettlements(s, seat).sort((a, b) => spotValue(s, b, seat, level) - spotValue(s, a, seat, level));
    return spots.length ? { type: 'placeSettlement', v: level === 'easy' ? pick(spots.slice(0, 4)) : spots[0] } : { type: 'skipRelocate' };
  }
  if (s.phase === 'steal') {
    const v = s.victims.slice().sort((a, b) => s.players[b].resCount - s.players[a].resCount || points(s, b, { hidden: false }) - points(s, a, { hidden: false }));
    return { type: 'steal', from: level === 'easy' ? pick(v) : v[0] };
  }
  const playable = t => !s.devPlayed && me.dev.some(d => d.type === t && !d.new);
  const robberOnMe = HEXES[s.robber].verts.some(v => s.buildings[v]?.owner === seat);
  if (s.phase === 'roll') {
    if (level !== 'easy' && playable('knight') && robberOnMe) return { type: 'playDev', card: 'knight' };
    return { type: 'roll' };
  }
  if (s.phase === 'roads') {
    const t = expansionTarget(s, seat, level);
    const roads = legalRoads(s, seat);
    if (!roads.length) return { type: 'endRoads' };
    return { type: 'build', kind: 'road', e: t && roads.includes(t.edge) ? t.edge : pick(roads) };
  }
  // main phase
  const have = pieces(s, seat);
  if (canPay(res, COST.city) && have.settlement > 0 && have.city < LIMITS.city) {
    const mine = Object.keys(s.buildings).map(Number).filter(v => s.buildings[v].owner === seat && !s.buildings[v].city);
    return { type: 'build', kind: 'city', v: mine.sort((a, b) => spotValue(s, b, seat, level) - spotValue(s, a, seat, level))[0] };
  }
  const spots = have.settlement < LIMITS.settlement ? legalSettlements(s, seat) : [];
  if (canPay(res, COST.settlement) && spots.length) {
    return { type: 'build', kind: 'settlement', v: spots.sort((a, b) => spotValue(s, b, seat, level) - spotValue(s, a, seat, level))[0] };
  }
  if (playable('knight') && level !== 'easy' && (robberOnMe || (s.army !== seat && me.knights + 1 >= 3))) return { type: 'playDev', card: 'knight' };
  if (playable('road') && have.road <= LIMITS.road - 2 && !spots.length) return { type: 'playDev', card: 'road' };
  if (playable('monopoly') && level !== 'easy') { const t = need(s, seat); const r = RES.filter(x => t[x]).sort((a, b) => (t[b] - res[b]) - (t[a] - res[a]))[0] || 'ore'; return { type: 'playDev', card: 'monopoly', res: r }; }
  if (playable('plenty')) {
    const t = need(s, seat); const miss = RES.filter(r => (t[r] || 0) > res[r]);
    return { type: 'playDev', card: 'plenty', res: miss[0] || 'ore', res2: miss[1] || miss[0] || 'grain' };
  }
  const target = expansionTarget(s, seat, level);
  if (canPay(res, COST.road) && have.road < LIMITS.road && !spots.length && target && roadSpotOk(s, target.edge, seat) && (level !== 'easy' || rng() < 0.6)) {
    return { type: 'build', kind: 'road', e: target.edge };
  }
  if (canPay(res, COST.dev) && s.devDeck > 0 && (level !== 'easy' || rng() < 0.5) && (!canPay(res, COST.city) || have.settlement === 0)) return { type: 'buyDev' };
  // bank trades towards the next build
  if (s.trades < 4) {
    const t = need(s, seat);
    const missing = RES.filter(r => (t[r] || 0) > res[r]);
    if (missing.length) {
      for (const g of RES.slice().sort((a, b) => res[b] - res[a])) {
        const rate = tradeRate(s, seat, g);
        if (res[g] - rate >= (t[g] || 0) && s.bank[missing[0]] > 0) return { type: 'bankTrade', give: g, get: missing[0] };
      }
    }
  }
  return { type: 'endTurn' };
}

export { GameError };
export default {
  id: 'hexland', name: 'Hexland', emoji: '🏝️',
  blurb: 'Settle an island: gather wood, brick, wool, grain and ore, build roads and towns, trade, and race to 10 points.',
  minPlayers: 2, maxPlayers: 4, defaultPlayers: 4,
  settings: SETTINGS, defaultSettings,
  setup, move, waitingFor, botOptional, view, viewEvents, summary, animTime, bot, check,
  resignMove: { type: 'resign' },
  ui: './hexland/ui.js',
};
