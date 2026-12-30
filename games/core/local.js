// Pass & play: every game on one phone, no server and no internet. Players take turns on the same
// device (bots can fill seats). The rules, bots and game screens are the same ones the online
// tables use; this file plays the part of the server and saves games in the phone's storage.
import { GAMES, GAME_LIST } from '../registry.js';
import { AVATARS } from '../avatars.js';
import { SOLO } from '../solo/registry.js';
import { auth } from './api.js';
import { sound } from './sound.js';
import { Dice } from './dice.js';
import * as fx from './fx.js';
import { renderSettings } from './settings.js';
import { LOGLINE_HTML, logLine } from './logline.js';

const { esc, toast, sheet } = fx;
const kit = { Dice, sound, fx, sheet, money: fx.money, esc };
const KEY = 'games_local_v1';
const MAX_SAVED = 12;
// games with cards or resources the others mustn't see: hand the phone over behind a cover screen
const PRIVATE = new Set(['yaniv', 'chinchon', 'poker', 'hexland', 'battleships']);
const BOT_NAMES = ['Robo Rita', 'Beep Bob', 'Chip Chen', 'Dot Dani', 'Gizmo Gus', 'Pixel Pia', 'Sprocket Sam', 'Widget Wen'];
const KINDS = [null, 'easy', 'normal', 'hard'];
const KIND_LABEL = { null: '👤 Person', easy: '🤖 Easy bot', normal: '🤖 Normal bot', hard: '🤖 Hard bot' };
const rng = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

// ---------------------------------------------------------------- storage
function loadAll() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function saveAll(all) {
  try { localStorage.setItem(KEY, JSON.stringify(all)); return true; } catch { return false; }
}
function store(rec) {
  const all = loadAll();
  all[rec.id] = rec;
  const list = Object.values(all).sort((a, b) => b.updated - a.updated);
  // keep the newest games; finished ones go first when there are too many
  for (const old of [...list].reverse()) {
    if (Object.keys(all).length <= MAX_SAVED) break;
    if (old.id !== rec.id && (old.state?.over || list.length > MAX_SAVED + 4)) delete all[old.id];
  }
  if (!saveAll(all)) {
    for (const r of list.reverse()) { if (r.id !== rec.id) { delete all[r.id]; if (saveAll(all)) return; } }
    toast('This phone’s storage is full — the game can’t be saved', 'bad');
  }
}
function remove(id) { const all = loadAll(); delete all[id]; saveAll(all); }
export const listLocal = () => Object.values(loadAll()).sort((a, b) => b.updated - a.updated);

function createGame(gameId, players, settings) {
  const g = GAMES[gameId];
  const id = Date.now().toString(36) + Math.floor(rng() * 1e6).toString(36);
  const rec = {
    id, game: gameId, players, settings, seq: 0, created: Date.now(), updated: Date.now(),
    state: g.setup(players.map(p => ({ name: p.name, avatar: p.avatar })), settings, rng),
  };
  store(rec);
  return id;
}

// ---------------------------------------------------------------- home page (#/local)
const header = (title, sub, { back = true, menu = false } = {}) => `
  <header class="topbar room-top">
    ${back ? '<button class="icon-btn" data-back aria-label="Back">←</button>' : ''}
    <div class="grow"><div class="title-sm" data-title>${title}</div><div class="sub-sm" data-sub>${sub}</div></div>
    <button class="icon-btn" data-sound aria-label="Sound on or off">${sound.muted ? '🔇' : '🔊'}</button>
    ${menu ? '<button class="icon-btn" data-menu aria-label="Game menu">⋯</button>' : ''}
  </header>`;

function localCard(r) {
  const g = GAMES[r.game] || { emoji: '🎲', name: r.game };
  const s = r.state, over = !!s?.over;
  const turn = !over && g.waitingFor ? g.waitingFor(s).map(i => r.players[i]).find(p => p && !p.bot) : null;
  const pill = over ? `<span class="pill done">${s.over.draw ? '🤝 Draw' : `🏆 ${esc(r.players[s.over.winner]?.name || '')}`}</span>`
    : turn ? `<span class="pill turn">${esc(turn.name)}’s turn</span>` : '<span class="pill live">Playing</span>';
  const ago = Math.max(1, Math.round((Date.now() - r.updated) / 60000));
  const when = ago < 60 ? `${ago} min ago` : ago < 1440 ? `${Math.round(ago / 60)} h ago` : `${Math.round(ago / 1440)} days ago`;
  return `<div class="card room-card" role="link" tabindex="0" data-local="${esc(r.id)}">
    <div class="game-badge">${g.emoji}</div>
    <div style="min-width:0"><div class="name">${esc(g.name)}</div>
      <div class="meta">${pill}<span>${when}</span></div>
      <div class="faces">${r.players.map(p => `<span title="${esc(p.name)}">${esc(p.bot ? '🤖' : p.avatar)}</span>`).join('')}</div></div>
    <button class="icon-btn small-x" data-del="${esc(r.id)}" aria-label="Delete this game">✕</button></div>`;
}

export function showLocalHome(root) {
  const signedIn = !!auth.token;
  root.innerHTML = `${header('📱 Pass & play', 'One phone, take turns. Works offline.', { back: signedIn })}
    <button class="btn primary big block" data-new style="margin-top:6px">＋ New pass & play game</button>
    <div data-list></div>
    ${signedIn ? '' : `<div class="section-title">On this phone</div>
      <div class="solo-grid">${SOLO.map(g => `<button class="solo-tile" data-solo="${g.id}"><span class="ge">${g.emoji}</span><b>${esc(g.name)}</b><small>${esc(g.blurb)}</small></button>`).join('')}</div>
      <button class="btn block" data-signin style="margin-top:18px">Sign in for online tables</button>`}`;
  const list = root.querySelector('[data-list]');
  const draw = () => {
    const games = listLocal();
    list.innerHTML = `<div class="section-title">Games on this phone${games.length ? ` <span class="count">${games.length}</span>` : ''}</div>`
      + (games.length ? `<div class="stack">${games.map(localCard).join('')}</div>` : '<div class="empty">No games yet. Start one above, pass the phone around, and come back to it any time.</div>');
  };
  draw();
  list.onclick = async e => {
    const del = e.target.closest('[data-del]');
    if (del) {
      e.stopPropagation();
      if (await fx.confirmSheet('Delete this game?', 'It’s removed from this phone for good.', { yes: 'Delete', danger: true })) { remove(del.dataset.del); sound.play('tap'); draw(); }
      return;
    }
    const c = e.target.closest('[data-local]');
    if (c) { sound.play('tap'); location.hash = `#/local/${c.dataset.local}`; }
  };
  list.onkeydown = e => { if (e.key === 'Enter') e.target.closest('[data-local]')?.click(); };
  root.querySelector('[data-new]').onclick = () => { sound.play('pop'); newLocalSheet(); };
  root.querySelector('[data-back]')?.addEventListener('click', () => { sound.play('tap'); location.hash = '#/'; });
  root.querySelector('[data-sound]').onclick = e => { e.currentTarget.textContent = sound.toggle() ? '🔇' : '🔊'; };
  root.querySelector('.solo-grid')?.addEventListener('click', e => { const t = e.target.closest('[data-solo]'); if (t) { sound.play('tap'); location.hash = `#/solo/${t.dataset.solo}`; } });
  root.querySelector('[data-signin]')?.addEventListener('click', () => { sound.play('tap'); location.hash = '#/signin'; });
  return { destroy() {} };
}

// ---------------------------------------------------------------- setup sheet
export function newLocalSheet() {
  let game = GAME_LIST[0], settings = game.defaultSettings();
  const me = auth.user;
  const person = n => ({ name: n === 1 && me ? me.name : `Player ${n}`, avatar: n === 1 && me ? me.avatar : AVATARS[(n * 5 + 2) % AVATARS.length], bot: null });
  let players = [person(1), person(2)];
  const fit = () => {
    while (players.length < game.minPlayers) players.push(person(players.length + 1));
    if (players.length > game.maxPlayers) players = players.slice(0, game.maxPlayers);
  };
  fit();
  const sh = sheet(`<h2>Pass & play</h2>
    <p class="muted" style="margin-top:-4px">Everyone plays on this phone, one after another. No internet needed.</p>
    <div class="game-picker">${GAME_LIST.map(g => `<button class="game-tile" data-game="${g.id}" aria-pressed="${g === game}"><span class="ge">${g.emoji}</span><b>${esc(g.name)}</b><small>${g.minPlayers}–${g.maxPlayers} players</small></button>`).join('')}</div>
    <div class="section-title">Players</div>
    <div class="lp-list" data-players></div>
    <button class="btn block" data-add style="margin-top:8px">＋ Add a player</button>
    <div class="section-title">Settings</div>
    <div data-settings></div>
    <div class="error-text" data-err aria-live="polite"></div>
    <button class="btn primary big block" data-start style="margin-top:16px">Start game</button>`);
  const b = sh.body;
  const freeBot = () => BOT_NAMES.find(n => !players.some(p => same(p.name, n))) || `Bot ${players.length + 1}`;
  const drawPlayers = () => {
    b.querySelector('[data-players]').innerHTML = players.map((p, i) => `<div class="lp-row">
      <button class="lp-av" data-av="${i}" aria-label="Change avatar" ${p.bot ? 'disabled' : ''}>${p.bot ? '🤖' : esc(p.avatar)}</button>
      <input class="input" data-name="${i}" value="${esc(p.name)}" maxlength="16" aria-label="Name of player ${i + 1}" ${p.bot ? 'readonly' : ''}>
      <button class="btn small lp-kind ${p.bot ? 'bot' : ''}" data-kind="${i}">${KIND_LABEL[p.bot]}</button>
      ${players.length > game.minPlayers ? `<button class="icon-btn small-x" data-rm="${i}" aria-label="Remove player ${i + 1}">✕</button>` : '<span class="small-x"></span>'}</div>`).join('');
    b.querySelector('[data-add]').hidden = players.length >= game.maxPlayers;
  };
  const drawSettings = () => renderSettings(b.querySelector('[data-settings]'), game.settings, settings, { onChange: (k, v) => { settings[k] = v; } });
  drawPlayers(); drawSettings();
  b.querySelector('.game-picker').onclick = e => {
    const t = e.target.closest('[data-game]'); if (!t) return;
    game = GAMES[t.dataset.game]; settings = game.defaultSettings(); fit();
    b.querySelectorAll('[data-game]').forEach(x => x.setAttribute('aria-pressed', x === t));
    sound.play('pop'); drawPlayers(); drawSettings();
  };
  b.querySelector('[data-players]').addEventListener('input', e => { const i = e.target.dataset.name; if (i !== undefined) players[i].name = e.target.value; });
  b.querySelector('[data-players]').addEventListener('click', e => {
    const av = e.target.closest('[data-av]'), kind = e.target.closest('[data-kind]'), rm = e.target.closest('[data-rm]');
    if (av) { const p = players[av.dataset.av]; p.avatar = AVATARS[(AVATARS.indexOf(p.avatar) + 1) % AVATARS.length]; sound.play('tap'); }
    else if (kind) {
      const p = players[kind.dataset.kind], next = KINDS[(KINDS.indexOf(p.bot) + 1) % KINDS.length];
      if (!p.bot && next) p.name = freeBot();
      if (p.bot && !next) p.name = `Player ${Number(kind.dataset.kind) + 1}`;
      p.bot = next; sound.play('tap');
    } else if (rm) { players.splice(Number(rm.dataset.rm), 1); sound.play('tap'); }
    else return;
    drawPlayers();
  });
  b.querySelector('[data-add]').onclick = () => {
    if (players.length >= game.maxPlayers) return;
    players.push(players.length >= 2 ? { name: freeBot(), avatar: '🤖', bot: 'normal' } : person(players.length + 1));
    sound.play('pop'); drawPlayers();
  };
  b.querySelector('[data-start]').onclick = () => {
    const err = b.querySelector('[data-err]');
    const list = players.map(p => ({ name: p.name.trim().slice(0, 16), avatar: p.bot ? '🤖' : p.avatar, ...(p.bot ? { bot: p.bot } : {}) }));
    if (list.some(p => !p.name)) { err.textContent = 'Every player needs a name.'; return; }
    if (new Set(list.map(p => p.name.toLowerCase())).size !== list.length) { err.textContent = 'Two players have the same name.'; return; }
    if (!list.some(p => !p.bot)) { err.textContent = 'At least one person has to play.'; return; }
    const id = createGame(game.id, list, settings);
    sh.close(); sound.play('buy');
    location.hash = `#/local/${id}`;
  };
}

// ---------------------------------------------------------------- the game (#/local/<id>)
export function showLocalGame(root, id) {
  let rec = loadAll()[id];
  if (!rec || !GAMES[rec.game]) { toast('That game isn’t on this phone any more'); location.hash = '#/local'; return { destroy() {} }; }
  const g = GAMES[rec.game];
  const humans = rec.players.map((_, i) => i).filter(i => !rec.players[i].bot);
  const isBot = i => !!rec.players[i]?.bot;
  const cover = PRIVATE.has(rec.game) && humans.length > 1;
  let ui = null, mod = null, me = null, chain = Promise.resolve(), botTimer = 0, botFails = 0, gone = false, covered = false;

  root.innerHTML = `${header(`${g.emoji} ${esc(g.name)}`, 'Pass & play', { menu: true })}
    ${LOGLINE_HTML}
    <main data-body><div class="loading"><div class="spinner"></div></div></main>
    <div class="pass-cover hidden" data-cover role="dialog" aria-modal="true" aria-label="Pass the phone"></div>`;
  const body = root.querySelector('[data-body]'), coverEl = root.querySelector('[data-cover]');
  const log = logLine(root.querySelector('[data-logline]'), () => rec.state?.log);
  log.reserve();

  const humanTurn = () => {
    const s = rec.state;
    if (s.over) return undefined;
    const opt = g.botOptional ? g.botOptional(s) : [];
    return [...opt.filter(i => !isBot(i)), ...g.waitingFor(s).filter(i => !isBot(i))][0];
  };
  const botTurn = () => {
    const s = rec.state;
    if (s.over || !g.bot) return undefined;
    return [...g.waitingFor(s).filter(isBot), ...(g.botOptional ? g.botOptional(s).filter(isBot) : [])][0];
  };
  const snapshot = (events = []) => {
    const s = rec.state;
    return {
      t: 'room', seq: rec.seq,
      room: {
        id, game: rec.game, title: g.name, host: rec.players[humans[0]].name, seats: rec.players.length,
        status: s.over ? 'finished' : 'playing', settings: rec.settings,
        players: rec.players.map(p => ({ name: p.name, avatar: p.avatar, ...(p.bot ? { bot: p.bot } : {}) })),
        online: humans.map(i => rec.players[i].name), summary: g.summary ? g.summary(s) : '',
        waiting: g.waitingFor(s).filter(i => !isBot(i)).map(i => rec.players[i].name),
      },
      state: g.view ? g.view(s, me) : s,
      events: g.viewEvents ? g.viewEvents(events, me, s) : events,
    };
  };
  const ctx = {
    get me() { return { name: rec.players[me].name, avatar: rec.players[me].avatar }; },
    get snapshot() { return snapshot(); },
    kit,
    send(move) {
      return new Promise((resolve, reject) => {
        chain = chain.then(() => {
          if (gone || covered) return reject(new Error('busy'));
          try {
            const res = g.move(structuredClone(rec.state), me, move || {}, rng);
            commit(res);
            resolve();
          } catch (e) {
            toast(e?.user ? e.message : 'That didn’t work', 'bad'); sound.play('bad');
            if (!e?.user) console.error(e);
            reject(e);
          }
        });
      });
    },
    raw(msg) { if (msg?.t === 'rematch') rematch(); },
  };

  function commit(res) {
    rec.state = res.state; rec.seq++; rec.updated = Date.now(); rec.viewer = me;
    store(rec);
    const events = res.events;
    chain = chain.then(async () => {
      if (gone) return;
      await ensureUI();
      await ui.update(snapshot(events), document.hidden ? [] : events);
      log.show(rec.state, { instant: document.hidden });
      drawHeader();
      await handOver();
      kickBot();
    }).catch(e => console.error(e));
  }

  async function ensureUI() {
    if (ui) return;
    mod ||= await import(new URL(`../${g.ui.replace(/^\.\//, '')}`, import.meta.url).href);
    if (gone) return;
    body.innerHTML = '';
    ui = mod.mount(body, ctx);
  }
  async function remount() {
    ui?.destroy?.(); ui = null;
    await ensureUI();
    await ui.update(snapshot(), []);
  }

  // when someone else has to play next, give them the phone
  async function handOver() {
    const next = humanTurn();
    if (next === undefined || next === me) return;
    const prev = me;
    me = next;
    if (cover) await showCover(next);
    await remount();
    if (!cover && prev !== null && prev !== next && humans.length > 1) { fx.banner(`${rec.players[next].name}’s turn`); sound.play('turn'); }
  }
  function showCover(seat) {
    const p = rec.players[seat];
    covered = true;
    coverEl.innerHTML = `<div class="pass-card">
      <div class="pass-av">${esc(p.avatar)}</div>
      <h2>Pass the phone to ${esc(p.name)}</h2>
      <p class="muted">No peeking, everyone else 🙈</p>
      <button class="btn primary big block" data-ready>I’m ${esc(p.name)} — show my turn</button></div>`;
    coverEl.classList.remove('hidden');
    body.classList.add('covered');
    sound.play('whoosh'); fx.haptic([40, 60, 40]);
    return new Promise(resolve => {
      coverEl.querySelector('[data-ready]').onclick = () => {
        sound.play('pop');
        coverEl.classList.add('hidden'); body.classList.remove('covered');
        covered = false;
        resolve();
      };
    });
  }

  function kickBot() {
    if (botTimer || gone || botTurn() === undefined) return;
    botTimer = setTimeout(() => {
      botTimer = 0;
      chain = chain.then(() => { if (!gone && !covered) botStep(); else kickBot(); });
    }, 550 + Math.floor(rng() * 450));
  }
  function botStep() {
    const seat = botTurn();
    if (seat === undefined) return;
    let res;
    try {
      const mv = g.bot(g.view ? g.view(rec.state, seat) : structuredClone(rec.state), seat, rec.players[seat].bot, rng);
      res = g.move(structuredClone(rec.state), seat, mv, rng);
      botFails = 0;
    } catch (e) {
      console.warn('bot move rejected', e.message);
      if (++botFails < 3) return kickBot();
      botFails = 0;
      if (!g.resignMove) return;
      res = g.move(structuredClone(rec.state), seat, g.resignMove, rng);
    }
    commit(res);
  }

  function rematch() {
    const nid = createGame(rec.game, rec.players, rec.settings);
    sound.play('pop');
    location.hash = `#/local/${nid}`;
  }

  function drawHeader() {
    const s = rec.state;
    root.querySelector('[data-sub]').textContent = s.over ? 'Pass & play, finished' : `Pass & play${g.summary ? `, ${g.summary(s).toLowerCase()}` : ''}`;
  }
  root.querySelector('[data-back]').onclick = () => { sound.play('tap'); location.hash = '#/local'; };
  root.querySelector('[data-sound]').onclick = e => { e.currentTarget.textContent = sound.toggle() ? '🔇' : '🔊'; };
  root.querySelector('[data-menu]').onclick = () => {
    if (covered) return;
    sound.play('tap');
    const items = [];
    if (ui?.menuItems) items.push(...ui.menuItems());
    if (rec.state.over) items.push({ label: '🔁 Play again', cls: 'primary', run: rematch });
    items.push({ label: '🗑️ Delete this game', cls: 'danger', run: async () => {
      if (await fx.confirmSheet('Delete this game?', 'It’s removed from this phone for good.', { yes: 'Delete', danger: true })) { remove(id); location.hash = '#/local'; }
    } });
    const sh = sheet(`<h2>${esc(g.name)}</h2><div class="stack">${items.map((it, i) => `<button class="btn block ${it.cls || ''}" data-i="${i}">${esc(it.label)}</button>`).join('')}</div>`);
    sh.body.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { sh.close(); items[Number(b.dataset.i)].run(); } };
  };

  // open the game: whoever has to play now gets the phone (behind the cover if cards are private)
  me = humanTurn() ?? (Number.isInteger(rec.viewer) && !isBot(rec.viewer) ? rec.viewer : humans[0]);
  chain = chain.then(async () => {
    if (cover && !rec.state.over) await showCover(me);
    await ensureUI();
    await ui.update(snapshot(), []);
    log.show(rec.state, { instant: true });
    drawHeader();
    kickBot();
  }).catch(e => console.error(e));

  return { destroy() { gone = true; clearTimeout(botTimer); ui?.destroy?.(); } };
}
