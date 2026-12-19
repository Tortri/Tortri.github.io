// Game Night shell: sign-in, lobby (rooms), waiting room, admin panel, and the live room
// connection that hosts each game's own UI (games/<id>/ui.js).
import { auth, api, Live } from './api.js';
import { sound } from './sound.js';
import { Dice } from './dice.js';
import * as fx from './fx.js';
import { renderSettings, stepper } from './settings.js';
import { GAMES, GAME_LIST } from '../registry.js';
import { AVATARS } from '../avatars.js';
import { SOLO } from '../solo/registry.js';

const { esc, toast, sheet, money, haptic } = fx;
const root = document.getElementById('app');
const kit = { Dice, sound, fx, sheet, money, esc };
const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
const EMOTES = ['👏', '😂', '😱', '😡', '🙏', '🔥', '😎', '💸'];

let lobbyLive = null, rooms = [], pending = 0, view = null;

addEventListener('games:signedout', () => {
  view?.destroy?.(); view = null;
  lobbyLive?.close(); lobbyLive = null;
  toast('Your session ended — sign in again', 'bad');
  route();
});
function route() {
  view?.destroy?.(); view = null;
  window.scrollTo(0, 0);
  if (!auth.token) return showAuth();
  ensureLobbyLive();
  const h = location.hash.replace(/^#/, '') || '/';
  const m = h.match(/^\/room\/([a-z0-9]{4,12})/);
  if (m) return showRoom(m[1]);
  if (h === '/admin' && auth.user?.admin) return showAdmin();
  const so = h.match(/^\/solo\/([a-z0-9-]+)/);
  if (so && SOLO.some(g => g.id === so[1])) return showSolo(so[1]);
  showLobby();
}

const dieMini = () => '<span class="die-mini" aria-hidden="true"><i style="left:5px;top:5px"></i><i style="right:5px;bottom:5px"></i><i style="left:9px;top:9px;background:var(--ink)"></i></span>';
const currentRoomId = () => (location.hash.match(/^#\/room\/([a-z0-9]+)/) || [])[1];

function ensureLobbyLive() {
  if (lobbyLive) return;
  lobbyLive = new Live('/lobby/ws', {
    onMessage: m => {
      if (m.t === 'rooms') {
        const prev = rooms; rooms = m.rooms;
        if (m.pending !== undefined) pending = m.pending;
        notifyTurns(prev, rooms);
        view?.onRooms?.();
      }
      if (m.t === 'pending') { const more = m.pending > pending; pending = m.pending; if (more && auth.user?.admin) { toast('Someone is asking to join'); sound.play('join'); } view?.onRooms?.(); }
    },
  });
}

function notifyTurns(prev, next) {
  const me = auth.user?.name;
  const mine = r => (r.waiting || []).some(n => same(n, me));
  for (const r of next) {
    const before = prev.find(p => p.id === r.id);
    if (before && mine(r) && !mine(before) && currentRoomId() !== r.id) {
      toast(`Your move in ${r.title}`); sound.play('turn'); haptic(40);
    }
  }
  document.title = (next.some(mine) ? '🔔 ' : '') + 'Game Night';
}

// ===================================================================== sign in / ask to join
function showAuth() {
  let mode = 'login', avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
  let lastCreds = null;
  root.innerHTML = `
    <div class="auth">
      <div class="auth-hero">
        <div class="hero-dice" aria-hidden="true"></div>
        <h1 class="logo hero-logo">Game Night</h1>
        <p class="hero-sub">Board games for the family, live on your phone.</p>
      </div>
      <div class="card auth-card">
        <div class="tabs" role="tablist">
          <button role="tab" data-mode="login" aria-selected="true">Sign in</button>
          <button role="tab" data-mode="register" aria-selected="false">Ask to join</button>
        </div>
        <form class="stack" style="margin-top:14px" novalidate>
          <div class="field"><label for="f-name">Name</label><input id="f-name" class="input" autocomplete="username" autocapitalize="words" maxlength="16" required></div>
          <div class="field"><label for="f-pass">Password</label><input id="f-pass" class="input" type="password" autocomplete="current-password" required></div>
          <div class="field register-only hidden"><label>Pick your avatar</label><div class="avatar-grid">${AVATARS.map(a => `<button type="button" data-av="${a}" aria-pressed="${a === avatar}">${a}</button>`).join('')}</div></div>
          <div class="error-text" aria-live="polite"></div>
          <button class="btn primary big block" type="submit">Sign in</button>
        </form>
      </div>
      <div class="card pending-card hidden">
        <div class="pending-emoji">⏳</div>
        <h2>Request sent!</h2>
        <p class="muted">The admin has to let you in. Once you’re approved, sign in with the same name and password, and you stay signed in on this phone.</p>
        <button class="btn primary block" data-retry>I’ve been approved — sign in</button>
        <button class="btn block" style="margin-top:10px" data-back>Back</button>
      </div>
    </div>`;
  const dice = new Dice(root.querySelector('.hero-dice'), { count: 2, size: 58 });
  setTimeout(() => dice.roll([5, 6], { silent: true }), 250);
  root.querySelector('.hero-dice').onclick = () => dice.roll([1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]);

  const form = root.querySelector('form'), err = root.querySelector('.error-text');
  const submit = form.querySelector('[type=submit]');
  const setMode = m => {
    mode = m;
    root.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-selected', b.dataset.mode === m));
    root.querySelector('.register-only').classList.toggle('hidden', m !== 'register');
    submit.textContent = m === 'login' ? 'Sign in' : 'Send request';
    root.querySelector('#f-pass').autocomplete = m === 'login' ? 'current-password' : 'new-password';
    err.textContent = '';
  };
  root.querySelector('.tabs').onclick = e => { const b = e.target.closest('[data-mode]'); if (b) { sound.play('tap'); setMode(b.dataset.mode); } };
  root.querySelector('.avatar-grid').onclick = e => {
    const b = e.target.closest('[data-av]'); if (!b) return;
    avatar = b.dataset.av; sound.play('pop');
    root.querySelectorAll('[data-av]').forEach(x => x.setAttribute('aria-pressed', x === b));
  };
  const showPending = () => {
    root.querySelector('.auth-card').classList.add('hidden');
    root.querySelector('.pending-card').classList.remove('hidden');
  };
  const login = async (name, password) => {
    const r = await api('/login', { method: 'POST', body: { name, password } });
    if (r.status === 'pending') { lastCreds = { name, password }; showPending(); return false; }
    auth.set(r.token, r.user);
    sound.play('join');
    route();
    return true;
  };
  form.onsubmit = async e => {
    e.preventDefault();
    const name = form.querySelector('#f-name').value.trim(), password = form.querySelector('#f-pass').value;
    if (!name || !password) { err.textContent = 'Fill in your name and password'; fx.shake(form); return; }
    submit.disabled = true; err.textContent = '';
    try {
      if (mode === 'register') {
        await api('/register', { method: 'POST', body: { name, password, avatar } });
        lastCreds = { name, password };
        sound.play('pop'); showPending();
      } else await login(name, password);
    } catch (x) { err.textContent = x.message; sound.play('bad'); fx.shake(form); }
    submit.disabled = false;
  };
  root.querySelector('[data-retry]').onclick = async () => {
    if (!lastCreds) return;
    try {
      const ok = await login(lastCreds.name, lastCreds.password);
      if (!ok) toast('Not approved yet — try again in a bit');
    } catch (x) { toast(x.message, 'bad'); }
  };
  root.querySelector('[data-back]').onclick = () => {
    root.querySelector('.auth-card').classList.remove('hidden');
    root.querySelector('.pending-card').classList.add('hidden');
    setMode('login');
  };
}

// ===================================================================== lobby
function roomCard(r) {
  const g = GAMES[r.game] || { emoji: '🎲', name: r.game };
  const me = auth.user.name;
  const mine = r.players.some(p => same(p.name, me));
  const myTurn = (r.waiting || []).some(n => same(n, me));
  const faces = r.players.map(p => `<span title="${esc(p.name)}">${esc(p.avatar)}</span>`).join('')
    + (r.status === 'waiting' ? '<span class="empty-seat"></span>'.repeat(Math.max(0, r.seats - r.players.length)) : '');
  let pill = '', action = '';
  if (r.status === 'waiting') {
    pill = `<span class="pill">${r.players.length}/${r.seats} seated</span>`;
    action = mine ? '<span class="btn small">Open</span>' : r.players.length < r.seats ? '<span class="btn small primary">Join</span>' : '<span class="btn small">Full</span>';
  } else if (r.status === 'playing') {
    pill = myTurn ? '<span class="pill turn">Your move!</span>' : `<span class="pill live">Playing</span>`;
    action = mine ? `<span class="btn small ${myTurn ? 'primary' : ''}">Play</span>` : '<span class="btn small sky">Watch</span>';
  } else {
    pill = `<span class="pill done">${r.winner === 'Draw' ? '🤝 Draw' : `🏆 ${esc(r.winner || 'Finished')}`}</span>`;
    action = '<span class="btn small">See</span>';
  }
  return `<div class="card room-card ${myTurn ? 'mine-turn' : ''}" role="link" tabindex="0" data-room="${esc(r.id)}">
    <div class="game-badge">${g.emoji}</div>
    <div style="min-width:0"><div class="name">${esc(r.title)}</div>
      <div class="meta">${pill}<span>${esc(g.name)}${r.summary ? `, ${esc(r.summary.toLowerCase())}` : ''}</span></div>
      <div class="faces">${faces}</div></div>
    ${action}</div>`;
}

function showLobby() {
  root.innerHTML = `
    <header class="topbar">
      <div class="logo grow">${dieMini()}Game Night</div>
      <button class="icon-btn" data-sound aria-label="Sound on or off">${sound.muted ? '🔇' : '🔊'}</button>
      <button class="icon-btn" data-me aria-label="Your profile"></button>
    </header>
    <button class="btn primary big block" data-new style="margin-top:6px">＋ New game</button>
    <div data-list></div>
    <div class="section-title">Play solo</div>
    <div class="solo-grid">${SOLO.map(g => `<button class="solo-tile" data-solo="${g.id}"><span class="ge">${g.emoji}</span><b>${esc(g.name)}</b><small data-best="${g.id}">${esc(g.blurb)}</small></button>`).join('')}</div>`;
  const list = root.querySelector('[data-list]');
  const meBtn = root.querySelector('[data-me]');
  const draw = () => {
    meBtn.innerHTML = `${esc(auth.user.avatar)}${auth.user.admin && pending ? `<span class="dot">${pending}</span>` : ''}`;
    const me = auth.user.name;
    const mine = rooms.filter(r => r.players.some(p => same(p.name, me)))
      .sort((a, b) => ((b.waiting || []).some(n => same(n, me)) - (a.waiting || []).some(n => same(n, me))) || b.updated - a.updated);
    const open = rooms.filter(r => r.status === 'waiting' && !mine.includes(r));
    const watch = rooms.filter(r => r.status !== 'waiting' && !mine.includes(r));
    const sec = (title, arr, empty) => `<div class="section-title">${title}${arr.length ? ` <span class="count">${arr.length}</span>` : ''}</div>
      ${arr.length ? `<div class="stack">${arr.map(roomCard).join('')}</div>` : empty ? `<div class="empty">${empty}</div>` : ''}`;
    list.innerHTML = sec('Your games', mine, 'You’re not in any game yet. Start one, or join an open table.')
      + (open.length || !mine.length ? sec('Open tables', open, 'No open tables right now.') : '')
      + (watch.length ? sec('Being played', watch) : '');
    if (!lobbyLive?.open && !rooms.length) list.innerHTML = navigator.onLine === false
      ? '<div class="empty" style="margin-top:18px">You’re offline. Tables need a connection, but the solo games below work.</div>'
      : '<div class="loading" style="min-height:22dvh"><div class="spinner"></div>Loading tables…</div>';
  };
  draw();
  list.onclick = e => { const c = e.target.closest('[data-room]'); if (c) { sound.play('tap'); location.hash = `#/room/${c.dataset.room}`; } };
  list.onkeydown = e => { if (e.key === 'Enter') e.target.closest('[data-room]')?.click(); };
  root.querySelector('[data-new]').onclick = () => { sound.play('pop'); newGameSheet(); };
  root.querySelector('.solo-grid').onclick = e => { const t = e.target.closest('[data-solo]'); if (t) { sound.play('tap'); location.hash = `#/solo/${t.dataset.solo}`; } };
  for (const g of SOLO) import(new URL(`../solo/${g.module.replace(/^\.\//, '')}`, import.meta.url).href).then(m => {
    const t = m.bestText?.(); const el = root.querySelector(`[data-best="${g.id}"]`); if (t && el) el.textContent = t;
  }).catch(() => {});
  root.querySelector('[data-sound]').onclick = e => { e.currentTarget.textContent = sound.toggle() ? '🔇' : '🔊'; };
  meBtn.onclick = () => { sound.play('tap'); profileSheet(draw); };
  view = { onRooms: draw };
}

function newGameSheet() {
  let game = GAME_LIST[0];
  let seats = game.defaultPlayers || game.maxPlayers;
  let settings = game.defaultSettings();
  const sh = sheet(`<h2>New game</h2>
    <div class="game-picker">${GAME_LIST.map(g => `<button class="game-tile" data-game="${g.id}" aria-pressed="${g === game}"><span class="ge">${g.emoji}</span><b>${esc(g.name)}</b><small>${g.minPlayers}–${g.maxPlayers} players</small></button>`).join('')}</div>
    <div class="field" style="margin-top:14px"><label for="t-name">Table name</label><input id="t-name" class="input" maxlength="32" placeholder="${esc(auth.user.name)}’s table"></div>
    <div class="setting" style="margin:16px 0 12px"><div class="label"><span>Players</span><span data-seats></span></div><div class="hint">The game can start once at least ${game.minPlayers} have joined.</div></div>
    <div data-settings></div>
    <button class="btn primary big block" data-create style="margin-top:20px">Create table</button>`);
  const b = sh.body;
  const drawSettings = () => {
    b.querySelector('[data-seats]').replaceChildren(stepper(seats, game.minPlayers, game.maxPlayers, v => { seats = v; }));
    renderSettings(b.querySelector('[data-settings]'), game.settings, settings, { onChange: (k, v) => { settings[k] = v; } });
  };
  drawSettings();
  b.querySelector('.game-picker').onclick = e => {
    const t = e.target.closest('[data-game]'); if (!t) return;
    game = GAMES[t.dataset.game]; seats = game.defaultPlayers || game.maxPlayers; settings = game.defaultSettings();
    b.querySelectorAll('[data-game]').forEach(x => x.setAttribute('aria-pressed', x === t));
    sound.play('pop'); drawSettings();
  };
  b.querySelector('[data-create]').onclick = async e => {
    e.currentTarget.disabled = true;
    try {
      const { id } = await api('/rooms', { method: 'POST', body: { game: game.id, seats, settings, title: b.querySelector('#t-name').value } });
      sh.close(); sound.play('buy');
      location.hash = `#/room/${id}`;
    } catch (x) { toast(x.message, 'bad'); sound.play('bad'); e.currentTarget.disabled = false; }
  };
}

function profileSheet(redraw) {
  const u = auth.user;
  const sh = sheet(`<h2>${esc(u.avatar)} ${esc(u.name)}</h2>
    <div class="field"><label>Your avatar</label><div class="avatar-grid">${AVATARS.map(a => `<button data-av="${a}" aria-pressed="${a === u.avatar}">${a}</button>`).join('')}</div></div>
    ${u.admin ? `<button class="btn sky block" data-admin style="margin-top:16px">Admin: members & games${pending ? ` (${pending} waiting)` : ''}</button>` : ''}
    <button class="btn block" data-out style="margin-top:12px">Sign out</button>`);
  sh.body.querySelector('.avatar-grid').onclick = async e => {
    const b = e.target.closest('[data-av]'); if (!b) return;
    try {
      const r = await api('/me/avatar', { method: 'POST', body: { avatar: b.dataset.av } });
      auth.set(null, r.user); sound.play('pop');
      sh.body.querySelectorAll('[data-av]').forEach(x => x.setAttribute('aria-pressed', x === b));
      sh.body.querySelector('h2').textContent = `${r.user.avatar} ${r.user.name}`;
      redraw?.();
    } catch (x) { toast(x.message, 'bad'); }
  };
  sh.body.querySelector('[data-admin]')?.addEventListener('click', () => { sh.close(); location.hash = '#/admin'; });
  sh.body.querySelector('[data-out]').onclick = async () => {
    try { await api('/logout', { method: 'POST' }); } catch { /* signing out anyway */ }
    sh.close(); auth.clear(); lobbyLive?.close(); lobbyLive = null; rooms = []; route();
  };
}

// ===================================================================== admin
async function showAdmin() {
  root.innerHTML = `
    <header class="topbar"><button class="icon-btn" data-back aria-label="Back to lobby">←</button>
      <div class="grow"><div class="title-sm">Admin</div><div class="sub-sm">Members and games</div></div></header>
    <div data-body><div class="loading" style="min-height:30dvh"><div class="spinner"></div></div></div>`;
  root.querySelector('[data-back]').onclick = () => { location.hash = '#/'; };
  const body = root.querySelector('[data-body]');
  let users = [];
  const load = async () => { try { users = (await api('/admin/users')).users; draw(); } catch (x) { toast(x.message, 'bad'); } };
  const draw = () => {
    const waiting = users.filter(u => u.status === 'pending'), members = users.filter(u => u.status === 'active');
    const userRow = (u, actions) => `<div class="card admin-row"><span class="av">${esc(u.avatar)}</span><div class="grow"><b>${esc(u.name)}</b>${u.admin ? ' <span class="pill">admin</span>' : ''}<div class="hint">since ${new Date(u.created).toLocaleDateString()}</div></div>${actions}</div>`;
    body.innerHTML = `
      <div class="section-title">Asking to join <span class="count">${waiting.length}</span></div>
      ${waiting.length ? `<div class="stack">${waiting.map(u => userRow(u, `<button class="btn small go" data-approve="${esc(u.name)}">Let in</button><button class="btn small" data-remove="${esc(u.name)}" aria-label="Decline ${esc(u.name)}">✕</button>`)).join('')}</div>` : '<div class="empty">Nobody is waiting.</div>'}
      <div class="section-title">Members <span class="count">${members.length}</span></div>
      <div class="stack">${members.map(u => userRow(u, u.admin ? '' : `<button class="btn small danger" data-remove="${esc(u.name)}">Remove</button>`)).join('')}</div>
      <div class="section-title">Games <span class="count">${rooms.length}</span></div>
      ${rooms.length ? `<div class="stack">${rooms.map(r => `<div class="card admin-row"><span class="av">${GAMES[r.game]?.emoji || '🎲'}</span><div class="grow"><b>${esc(r.title)}</b><div class="hint">${esc(r.status)}${r.summary ? `, ${esc(r.summary.toLowerCase())}` : ''}</div></div><button class="btn small danger" data-reset="${esc(r.id)}">Reset</button></div>`).join('')}</div>` : '<div class="empty">No games right now.</div>'}`;
  };
  body.onclick = async e => {
    const a = e.target.closest('[data-approve],[data-remove],[data-reset]'); if (!a) return;
    try {
      if (a.dataset.approve) { await api('/admin/approve', { method: 'POST', body: { name: a.dataset.approve } }); toast(`${a.dataset.approve} can play now`, 'good'); sound.play('buy'); }
      if (a.dataset.remove) {
        const u = users.find(x => x.name === a.dataset.remove);
        const ok = await fx.confirmSheet(u.status === 'pending' ? `Decline ${u.name}?` : `Remove ${u.name}?`, u.status === 'pending' ? 'Their request is deleted.' : 'They’re signed out everywhere and can’t come back in unless they ask again and you approve.', { yes: u.status === 'pending' ? 'Decline' : 'Remove', danger: true });
        if (!ok) return;
        await api('/admin/remove', { method: 'POST', body: { name: a.dataset.remove } }); sound.play('pay');
      }
      if (a.dataset.reset) {
        const r = rooms.find(x => x.id === a.dataset.reset);
        const ok = await fx.confirmSheet(`Reset “${r?.title}”?`, 'The game is deleted for everyone and can’t be recovered.', { yes: 'Reset game', danger: true });
        if (!ok) return;
        await api(`/rooms/${a.dataset.reset}`, { method: 'DELETE' }); toast('Game reset'); sound.play('bankrupt');
        rooms = rooms.filter(x => x.id !== a.dataset.reset);
      }
      load();
    } catch (x) { toast(x.message, 'bad'); }
  };
  view = { onRooms: () => users.length && draw() };
  load();
}

// ===================================================================== solo games (no server)
async function showSolo(id) {
  const g = SOLO.find(x => x.id === id);
  root.innerHTML = `
    <header class="topbar"><button class="icon-btn" data-back aria-label="Back to lobby">←</button>
      <div class="grow"><div class="title-sm">${g.emoji} ${esc(g.name)}</div><div class="sub-sm">Solo, works offline</div></div>
      <button class="icon-btn" data-sound aria-label="Sound on or off">${sound.muted ? '🔇' : '🔊'}</button></header>
    <main data-body><div class="loading"><div class="spinner"></div></div></main>`;
  root.querySelector('[data-back]').onclick = () => { sound.play('tap'); location.hash = '#/'; };
  root.querySelector('[data-sound]').onclick = e => { e.currentTarget.textContent = sound.toggle() ? '🔇' : '🔊'; };
  let inst = null, gone = false;
  view = { destroy() { gone = true; inst?.destroy?.(); } };
  const mod = await import(new URL(`../solo/${g.module.replace(/^\.\//, '')}`, import.meta.url).href);
  if (gone) return;
  const body = root.querySelector('[data-body]');
  body.innerHTML = '';
  inst = mod.mount(body, kit);
}

// ===================================================================== room
function showRoom(id) {
  let snap = null, ui = null, uiPromise = null, chain = Promise.resolve(), queued = 0, refN = 0;
  const refs = new Map();
  root.innerHTML = `
    <header class="topbar room-top">
      <button class="icon-btn" data-back aria-label="Back to lobby">←</button>
      <div class="grow"><div class="title-sm" data-title>Joining…</div><div class="sub-sm" data-sub></div></div>
      <button class="icon-btn" data-emote aria-label="Send a reaction">😀</button>
      <button class="icon-btn" data-menu aria-label="Room menu">⋯</button>
    </header>
    <button class="logline hidden" data-logline aria-label="Latest move. Tap to see the whole game log"><span class="ll-ic" aria-hidden="true">📜</span><span class="ll-txt" aria-live="polite"></span></button>
    <main data-body><div class="loading"><div class="spinner"></div>Joining the table…</div></main>
    <div class="conn hidden" data-conn><i></i>Reconnecting…</div>`;
  const body = root.querySelector('[data-body]');
  const logline = root.querySelector('[data-logline]'), logTxt = logline.querySelector('.ll-txt');
  let logSeen = null, logTimer = 0;
  // The latest log line of the game, shown under the header. New lines step through one by one.
  function logFresh(prev, next) {
    if (!prev) return next.slice(-1);
    for (let d = 0; d <= prev.length; d++) {           // logs get trimmed at the front, so find the overlap
      const tail = prev.slice(d);
      if (tail.length <= next.length && tail.every((l, i) => l === next[i])) return next.slice(tail.length);
    }
    return next.slice(-1);
  }
  function showLog(state, { instant = false } = {}) {
    const log = Array.isArray(state?.log) ? state.log : null;
    logline.classList.toggle('hidden', !log);
    if (!log) return;
    const fresh = logFresh(logSeen, log).slice(-3);
    logSeen = log.slice();
    clearTimeout(logTimer);
    if (!fresh.length) { if (!logTxt.textContent && log.length) logTxt.textContent = log[log.length - 1]; return; }
    const step = i => {
      logTxt.textContent = fresh[i];
      if (!instant) { logline.classList.remove('flash'); void logline.offsetWidth; logline.classList.add('flash'); }
      if (i + 1 < fresh.length) logTimer = setTimeout(() => step(i + 1), 1100);
    };
    step(instant ? fresh.length - 1 : 0);
  }
  logline.onclick = () => {
    const log = snap?.state?.log || [];
    sound.play('tap');
    sheet(`<h2>Game log</h2><div class="log">${log.slice().reverse().map(l => `<p>${esc(l)}</p>`).join('') || '<p class="muted">Nothing yet.</p>'}</div>`);
  };
  const conn = root.querySelector('[data-conn]');
  root.querySelector('[data-back]').onclick = () => { sound.play('tap'); location.hash = '#/'; };

  const live = new Live(`/rooms/${id}/ws`, {
    onMessage,
    onStatus: ok => { conn.classList.toggle('hidden', ok); if (ok && snap) live.send({ t: 'sync' }); },
  });

  const ctx = {
    get me() { return auth.user; },
    get snapshot() { return snap; },
    kit,
    send(move) {
      return new Promise((resolve, reject) => {
        const ref = ++refN;
        if (!live.send({ t: 'move', move, ref })) { toast('Not connected — trying again', 'bad'); return reject(new Error('offline')); }
        const timer = setTimeout(() => { refs.delete(ref); reject(new Error('timeout')); }, 10000);
        refs.set(ref, { resolve: v => { clearTimeout(timer); resolve(v); }, reject: e => { clearTimeout(timer); reject(e); } });
      });
    },
    raw: msg => live.send(msg),
  };

  function header() {
    const r = snap.room, g = GAMES[r.game];
    root.querySelector('[data-title]').textContent = r.title;
    root.querySelector('[data-sub]').textContent = r.status === 'waiting' ? `${g?.name}, waiting for players` : r.status === 'finished' ? `${g?.name}, finished` : `${g?.name}${r.summary ? `, ${r.summary.toLowerCase()}` : ''}`;
  }

  function onMessage(m) {
    if (m.t === 'room') {
      const prev = snap; snap = m;
      if (m.ref && refs.has(m.ref) && same(m.by, auth.user.name)) { refs.get(m.ref).resolve(m); refs.delete(m.ref); }
      header();
      if (m.room.status === 'waiting') {
        if (ui) { ui.destroy?.(); ui = null; uiPromise = null; }
        logline.classList.add('hidden'); logTxt.textContent = ''; logSeen = null;
        for (const ev of m.events || []) if (ev.type === 'joined' && !same(ev.name, auth.user.name)) sound.play('join');
        return drawWaiting();
      }
      const continuous = prev && prev.state && m.seq === prev.seq + 1;
      queued++;
      if (!prev?.state && Array.isArray(m.state?.log)) logline.classList.remove('hidden');   // reserve its space before the game lays out
      chain = chain.then(async () => {
        await ensureUI();
        const skip = queued > 2 || document.hidden || !continuous;
        await ui.update(m, skip ? [] : (m.events || []));
        showLog(m.state, { instant: skip });
      }).catch(e => console.error(e)).finally(() => { queued--; });
    } else if (m.t === 'presence') {
      if (snap) snap.room.online = m.online;
      if (snap?.room.status === 'waiting') drawWaiting(); else ui?.presence?.(m.online);
    } else if (m.t === 'emote') {
      const anchor = ui?.anchorFor?.(m.name) || body.querySelector(`[data-seat-name="${CSS.escape(m.name)}"]`) || root.querySelector('[data-emote]');
      fx.floatAt(anchor, m.emoji, 'emoji'); sound.play('pop');
    } else if (m.t === 'error') {
      toast(m.msg, 'bad'); sound.play('bad');
      if (m.ref && refs.has(m.ref)) { refs.get(m.ref).reject(new Error(m.msg)); refs.delete(m.ref); }
    } else if (m.t === 'deleted') {
      live.close();
      const why = { reset: 'The admin reset this game', closed: 'This room was closed', finished: 'This game has ended', expired: 'This table expired', empty: 'Everyone left the table', missing: 'This game doesn’t exist any more' }[m.reason] || 'This room is gone';
      toast(why); location.hash = '#/';
    } else if (m.t === 'goto') {
      sound.play('pop'); location.hash = `#/room/${m.id}`;
    }
  }

  async function ensureUI() {
    if (ui) return;
    if (!uiPromise) {
      uiPromise = (async () => {
        const g = GAMES[snap.room.game];
        const mod = await import(new URL(`../${g.ui.replace(/^\.\//, '')}`, import.meta.url).href);
        body.innerHTML = '';
        ui = mod.mount(body, ctx);
      })();
    }
    await uiPromise;
  }

  function drawWaiting() {
    const r = snap.room, g = GAMES[r.game], me = auth.user.name;
    const seated = r.players.some(p => same(p.name, me));
    const isHost = same(r.host, me) || auth.user.admin;
    const online = new Set((r.online || []).map(n => n.toLowerCase()));
    const LEVEL = { easy: 'Easy', normal: 'Normal', hard: 'Hard' };
    const seats = r.players.map((p, i) => p.bot
      ? `<div class="seat-tile" data-seat-name="${esc(p.name)}" style="--c:var(--seat-${i % 8})">
          <span class="seat-av">🤖</span><b>${esc(p.name)}</b><span class="bot-level">${LEVEL[p.bot]}</span>
          ${isHost ? `<button class="x" data-rmbot="${esc(p.name)}" aria-label="Remove ${esc(p.name)}">✕</button>` : ''}</div>`
      : `<div class="seat-tile" data-seat-name="${esc(p.name)}" style="--c:var(--seat-${i % 8})">
          <span class="seat-av">${esc(p.avatar)}${online.has(p.name.toLowerCase()) ? '<i class="online"></i>' : ''}</span>
          <b>${esc(p.name)}</b>${same(p.name, r.host) ? '<small>host</small>' : ''}</div>`).join('')
      + Array.from({ length: r.seats - r.players.length }, () => `<div class="seat-tile empty-tile">${seated ? '<span class="seat-av">·</span>' : '<button class="seat-av join-plus" data-join aria-label="Take this seat">＋</button>'}<b>Free</b>
          ${isHost && g.bot ? '<span class="seat-actions"><button class="btn small" data-addbot>🤖 Bot</button></span>' : ''}</div>`).join('');
    const enough = r.players.length >= g.minPlayers;
    body.innerHTML = `
      <div class="card game-hero"><span class="ge">${g.emoji}</span><div><b>${esc(g.name)}</b><div class="hint">${esc(g.blurb)}</div></div></div>
      <div class="section-title">Players <span class="count">${r.players.length}/${r.seats}</span></div>
      <div class="seats-grid">${seats}</div>
      <div class="row" style="margin-top:14px">${seated ? '<button class="btn" data-leave>Leave table</button>' : r.players.length < r.seats ? '<button class="btn go" data-join>Join this table</button>' : ''}
        <button class="btn" data-share>Invite</button></div>
      <div class="section-title">Settings</div>
      <div class="card"><div class="setting" style="margin-bottom:14px"><div class="label"><span>Players</span><span data-seats></span></div></div><div data-settings></div>
        ${isHost ? '' : `<div class="hint" style="margin-top:12px">Only ${esc(r.host)} can change these.</div>`}</div>
      <div class="start-dock">${isHost
        ? `<button class="btn primary big block" data-start ${enough ? '' : 'disabled'}>Start game</button>${enough ? '' : `<div class="hint center">Needs at least ${g.minPlayers} players.</div>`}`
        : `<div class="card center wait-note">${seated ? `Waiting for ${esc(r.host)} to start…` : 'Join the table to play.'}</div>`}</div>`;
    body.querySelector('[data-seats]').replaceChildren(stepper(r.seats, Math.max(g.minPlayers, r.players.length), g.maxPlayers, v => live.send({ t: 'settings', seats: v }), { editable: isHost }));
    renderSettings(body.querySelector('[data-settings]'), g.settings, r.settings, { editable: isHost, onChange: (k, v) => live.send({ t: 'settings', settings: { [k]: v } }) });
    body.querySelectorAll('[data-join]').forEach(b => { b.onclick = () => { sound.play('pop'); live.send({ t: 'join' }); }; });
    body.querySelector('[data-leave]')?.addEventListener('click', () => { sound.play('tap'); live.send({ t: 'leave' }); });
    body.querySelector('[data-start]')?.addEventListener('click', () => { sound.play('pop'); live.send({ t: 'start' }); });
    body.querySelector('[data-share]').onclick = () => share(r);
    body.querySelectorAll('[data-rmbot]').forEach(b => { b.onclick = () => { sound.play('tap'); live.send({ t: 'removeBot', name: b.dataset.rmbot }); }; });
    body.querySelectorAll('[data-addbot]').forEach(b => { b.onclick = () => {
      sound.play('tap');
      const sh = sheet(`<h2>Add a bot</h2><div class="level-grid">
        <button class="btn block" data-level="easy">😊 Easy <small>makes mistakes</small></button>
        <button class="btn block" data-level="normal">🙂 Normal <small>plays sensibly</small></button>
        <button class="btn block" data-level="hard">😈 Hard <small>plays to win</small></button></div>`);
      sh.body.onclick = e => { const l = e.target.closest('[data-level]'); if (l) { live.send({ t: 'addBot', level: l.dataset.level }); sound.play('join'); sh.close(); } };
    }; });
  }

  async function share(r) {
    const url = location.href;
    try {
      if (navigator.share) await navigator.share({ title: r.title, text: `Join my ${GAMES[r.game].name} table on Game Night`, url });
      else { await navigator.clipboard.writeText(url); toast('Link copied', 'good'); }
    } catch { /* share cancelled */ }
  }

  root.querySelector('[data-emote]').onclick = () => {
    if (!snap) return;
    sound.play('tap');
    const sh = sheet(`<h2>React</h2><div class="emote-grid">${EMOTES.map(e => `<button data-e="${e}">${e}</button>`).join('')}</div>`);
    sh.body.onclick = e => { const b = e.target.closest('[data-e]'); if (b) { live.send({ t: 'emote', emoji: b.dataset.e }); sh.close(); } };
  };

  root.querySelector('[data-menu]').onclick = () => {
    if (!snap) return;
    sound.play('tap');
    const r = snap.room, me = auth.user.name;
    const seated = r.players.some(p => same(p.name, me));
    const items = [{ label: '🔗 Invite someone', run: () => share(r) }];
    if (ui?.menuItems) items.push(...ui.menuItems());
    if (r.status === 'finished' && (seated || auth.user.admin)) items.push({ label: '🔁 Play again', cls: 'primary', run: () => live.send({ t: 'rematch' }) });
    if (r.status === 'finished' && seated) items.push({ label: '🚪 Close this room', run: () => live.send({ t: 'close' }) });
    if (r.status === 'waiting' && (same(r.host, me) || auth.user.admin)) items.push({ label: '🚪 Close this table', run: () => live.send({ t: 'close' }) });
    if (auth.user.admin && r.status === 'playing' && GAMES[r.game]?.resignMove) items.push({ label: '👋 Take a player out (admin)', run: () => {
      const ps = sheet(`<h2>Take a player out</h2><p class="muted" style="margin-top:0">They resign, and the game carries on without them.</p>
        <div class="stack">${r.players.map(p => `<button class="btn block" data-n="${esc(p.name)}">${esc(p.avatar)} ${esc(p.name)}</button>`).join('')}</div>`);
      ps.body.onclick = async e => {
        const b = e.target.closest('[data-n]'); if (!b) return;
        ps.close();
        if (await fx.confirmSheet(`Take ${b.dataset.n} out?`, 'They’re out of this game for good.', { yes: 'Take out', danger: true })) live.send({ t: 'forfeit', name: b.dataset.n });
      };
    } });
    if (auth.user.admin && r.status !== 'waiting') items.push({ label: '🧨 Reset game (admin)', cls: 'danger', run: async () => {
      if (await fx.confirmSheet('Reset this game?', 'It’s deleted for everyone and can’t be recovered.', { yes: 'Reset game', danger: true })) {
        try { await api(`/rooms/${id}`, { method: 'DELETE' }); } catch (x) { toast(x.message, 'bad'); }
      }
    } });
    const sh = sheet(`<h2>${esc(r.title)}</h2><div class="stack">${items.map((it, i) => `<button class="btn block ${it.cls || ''}" data-i="${i}">${esc(it.label)}</button>`).join('')}</div>`);
    sh.body.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { sh.close(); items[Number(b.dataset.i)].run(); } };
  };

  view = { destroy() { live.close(); ui?.destroy?.(); refs.forEach(r => r.reject(new Error('left'))); } };
}

// start (last, so every helper above is defined)
addEventListener('hashchange', route);
route();
