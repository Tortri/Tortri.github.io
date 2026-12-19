// Room: one Durable Object per game table. Holds the seats, settings and game state, applies moves
// with the game's own rules, saves after every move, plays the bots, and pushes updates live over
// WebSockets. Each socket gets its own view of the game, so hidden cards stay hidden.
import { DurableObject } from 'cloudflare:workers';
import { GAMES } from '../../games/registry.js';
import { rng } from './crypto.js';
import { parseError } from './lobby.js';

const WAITING_TTL = 2 * 24 * 3600 * 1000;   // an unstarted room disappears after 2 days without activity
const FINISHED_TTL = 30 * 60 * 1000;         // a finished game stays visible for 30 minutes, then it's deleted
const EMOTES = ['👏', '😂', '😱', '😡', '🙏', '🔥', '😎', '💸'];
const BOT_LEVELS = ['easy', 'normal', 'hard'];
const BOT_NAMES = ['Robo Rita', 'Beep Bob', 'Chip Chen', 'Dot Dani', 'Gizmo Gus', 'Pixel Pia', 'Sprocket Sam', 'Widget Wen'];
const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    this.botTimer = null; this.botFails = 0;
    ctx.blockConcurrencyWhile(async () => {
      this.meta = (await ctx.storage.get('meta')) || null;
      this.state = (await ctx.storage.get('state')) || null;
      this.seq = (await ctx.storage.get('seq')) || 0;
    });
  }

  get game() { return this.meta && GAMES[this.meta.game]; }
  lobby() { return this.env.LOBBY.get(this.env.LOBBY.idFromName('main')); }
  // Humans only: a person can never control a bot seat, even if names collide.
  seatOf(name) { return this.meta ? this.meta.players.findIndex(p => !p.bot && same(p.name, name)) : -1; }

  // Called by the Lobby when the room is created.
  async init(meta) {
    this.meta = meta; this.state = null; this.seq = 0;
    await this.ctx.storage.put({ meta, seq: 0 });
    await this.ctx.storage.setAlarm(Date.now() + WAITING_TTL);
    return this.info();
  }

  info() {
    const m = this.meta, g = this.game, s = this.state;
    const waiting = s && g ? g.waitingFor(s).map(i => m.players[i]).filter(p => p && !p.bot).map(p => p.name) : [];
    return {
      id: m.id, game: m.game, title: m.title, host: m.host, seats: m.seats, status: m.status,
      players: m.players.map(p => ({ name: p.name, avatar: p.avatar, ...(p.bot ? { bot: p.bot } : {}) })),
      waiting, summary: s && g.summary ? g.summary(s) : '', created: m.created,
      winner: s?.over ? (s.over.draw ? 'Draw' : s.players?.[s.over.winner]?.name ?? m.players[s.over.winner]?.name ?? null) : null,
    };
  }

  snapshot(seat = -1, extra = {}) {
    const s = this.state, g = this.game;
    const out = {
      t: 'room', seq: this.seq,
      room: { ...this.info(), settings: this.meta.settings, online: this.online() },
      state: s ? (g.view ? g.view(s, seat) : s) : null,
      ...extra,
    };
    if (extra.events && g.viewEvents) out.events = g.viewEvents(extra.events, seat, s);
    return out;
  }

  online() {
    const names = new Set();
    for (const ws of this.ctx.getWebSockets()) {
      if (ws.readyState !== 1) continue;
      const a = ws.deserializeAttachment();
      if (a) names.add(a.name);
    }
    return [...names];
  }

  broadcast(msg) {
    const data = JSON.stringify(msg);
    for (const ws of this.ctx.getWebSockets()) try { ws.send(data); } catch { /* closed */ }
  }

  // Sends every socket its own view (players see their own hand, spectators see none).
  broadcastRoom(extra = {}) {
    const cache = new Map();
    for (const ws of this.ctx.getWebSockets()) {
      const u = ws.deserializeAttachment();
      if (!u) continue;
      const seat = this.seatOf(u.name);
      const mine = !!extra.ref && same(extra.by || '', u.name);
      const key = `${seat}|${mine}`;
      if (!cache.has(key)) {
        const ex = { ...extra };
        if (!mine) delete ex.ref;
        cache.set(key, JSON.stringify(this.snapshot(seat, ex)));
      }
      try { ws.send(cache.get(key)); } catch { /* closed */ }
    }
  }

  async save({ notify = true } = {}) {
    this.seq++;
    await this.ctx.storage.put({ meta: this.meta, state: this.state, seq: this.seq });
    if (notify) try { await this.lobby().updateRoom(this.info()); } catch { /* lobby will catch up */ }
  }

  async destroy(reason = 'deleted') {
    const id = this.meta?.id;
    clearTimeout(this.botTimer); this.botTimer = null;
    for (const ws of this.ctx.getWebSockets()) {
      try { ws.send(JSON.stringify({ t: 'deleted', reason })); ws.close(4000, 'deleted'); } catch { /* closed */ }
    }
    await this.ctx.storage.deleteAlarm();
    await this.ctx.storage.deleteAll();
    this.meta = null; this.state = null;
    if (id) try { await this.lobby().removeRoom(id); } catch { /* ignore */ }
    return { ok: true };
  }

  async alarm() {
    if (!this.meta) return;
    if (this.meta.status === 'playing') return;
    await this.destroy(this.meta.status === 'finished' ? 'finished' : 'expired');
  }

  // Apply a move result, save, tell everyone, and let the bots react.
  async commit({ state, events }, by, ref) {
    const m = this.meta;
    this.state = state;
    if (state.over && m.status !== 'finished') {
      m.status = 'finished';
      await this.ctx.storage.setAlarm(Date.now() + FINISHED_TTL);
    }
    await this.save();
    this.broadcastRoom({ events, by, ref });
    this.kickBots(events);
  }

  // ---------------------------------------------------------------- bots
  botSeats() {
    const g = this.game, s = this.state, m = this.meta;
    if (!g?.bot || !s || m.status !== 'playing') return [];
    const isBot = i => !!m.players[i]?.bot;
    return [...g.waitingFor(s).filter(isBot), ...(g.botOptional ? g.botOptional(s).filter(isBot) : [])];
  }

  kickBots(events = []) {
    if (this.botTimer) return;
    const seat = this.botSeats()[0];
    if (seat === undefined) return;
    const g = this.game;
    const anim = g.animTime ? g.animTime(events) : 500 + 250 * events.length;
    const think = 450 + Math.floor(rng() * 500);
    this.botTimer = setTimeout(() => {
      this.botTimer = null;
      this.botStep().catch(e => console.log('bot error', e.stack));
    }, Math.min(7000, Math.max(500, anim + think)));
  }

  async botStep() {
    const seat = this.botSeats()[0];
    if (seat === undefined) return;
    const g = this.game, m = this.meta;
    const level = m.players[seat].bot;
    let res = null;
    try {
      const mv = g.bot(g.view ? g.view(this.state, seat) : structuredClone(this.state), seat, level, rng);
      res = g.move(structuredClone(this.state), seat, mv, rng);
      this.botFails = 0;
    } catch (e) {
      console.log('bot move rejected', m.game, level, e.message);
      if (++this.botFails < 3) { this.botTimer = setTimeout(() => { this.botTimer = null; this.botStep().catch(() => {}); }, 400); return; }
      this.botFails = 0;
      if (!g.resignMove) return;
      res = g.move(structuredClone(this.state), seat, g.resignMove, rng);
    }
    await this.commit(res, m.players[seat].name);
  }

  // ---------------------------------------------------------------- sockets
  async fetch(request) {
    const user = JSON.parse(request.headers.get('X-Games-User') || 'null');
    if (!user || request.headers.get('Upgrade') !== 'websocket') return new Response('Expected websocket', { status: 426 });
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment(user);
    if (!this.meta || !this.game) {
      server.send(JSON.stringify({ t: 'deleted', reason: 'missing' }));
      server.close(4000, 'missing');
      if (this.meta) this.ctx.waitUntil?.(this.destroy('missing'));
    } else {
      server.send(JSON.stringify(this.snapshot(this.seatOf(user.name))));
      this.broadcast({ t: 'presence', online: this.online() });
      this.kickBots();
    }
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, raw) {
    if (raw === 'ping') return ws.send('pong');
    const user = ws.deserializeAttachment();
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }
    if (!this.meta || !user) return;
    try {
      await this.handle(ws, user, msg);
    } catch (e) {
      // e.user: a rule was broken (shown to the player). Anything else is a bug: log it, show a generic message.
      const known = parseError(e);
      ws.send(JSON.stringify({ t: 'error', msg: e.user ? e.message : known ? known.message : 'Something went wrong — try again', ref: msg.ref }));
      if (!e.user && !known) console.log('room error', e.stack);
    }
  }

  webSocketClose(ws) {
    try { ws.close(1000); } catch { /* already closed */ }
    if (this.meta) this.broadcast({ t: 'presence', online: this.online() });
  }
  webSocketError() {}

  // ---------------------------------------------------------------- actions
  async handle(ws, user, msg) {
    const m = this.meta, g = this.game;
    const err = text => { const e = new Error(text); e.user = true; throw e; };
    const isHost = user.admin || same(m.host, user.name);

    switch (msg.t) {
      case 'join': {
        if (m.status !== 'waiting') err('This game has already started');
        if (this.seatOf(user.name) >= 0) return;
        if (m.players.length >= m.seats) err('The table is full');
        m.players.push({ name: user.name, avatar: user.avatar });
        await this.ctx.storage.setAlarm(Date.now() + WAITING_TTL);
        await this.save();
        return this.broadcastRoom({ events: [{ type: 'joined', name: user.name }] });
      }
      case 'leave': {
        if (m.status !== 'waiting') err('You can’t leave a game in progress — use Resign instead');
        const i = this.seatOf(user.name);
        if (i < 0) return;
        m.players.splice(i, 1);
        if (!m.players.some(p => !p.bot)) return this.destroy('empty');
        if (same(m.host, user.name)) m.host = m.players.find(p => !p.bot).name;
        await this.save();
        return this.broadcastRoom({ events: [{ type: 'left', name: user.name }] });
      }
      case 'addBot': {
        if (m.status !== 'waiting') err('The game has already started');
        if (!isHost) err('Only the host can add bots');
        if (!g.bot) err('This game has no bots yet');
        if (m.players.length >= m.seats) err('The table is full');
        const level = BOT_LEVELS.includes(msg.level) ? msg.level : 'normal';
        const name = BOT_NAMES.find(n => !m.players.some(p => same(p.name, n))) || `Bot ${m.players.length + 1}`;
        m.players.push({ name, avatar: '🤖', bot: level });
        await this.save();
        return this.broadcastRoom({ events: [{ type: 'joined', name }] });
      }
      case 'removeBot': {
        if (m.status !== 'waiting') err('The game has already started');
        if (!isHost) err('Only the host can remove bots');
        const i = m.players.findIndex(p => p.bot && same(p.name, msg.name || ''));
        if (i < 0) return;
        m.players.splice(i, 1);
        await this.save();
        return this.broadcastRoom();
      }
      case 'settings': {
        if (m.status !== 'waiting') err('The game has already started');
        if (!isHost) err('Only the host can change the settings');
        if (msg.seats !== undefined) {
          const seats = Math.floor(Number(msg.seats));
          if (seats < g.minPlayers || seats > g.maxPlayers) err(`Pick ${g.minPlayers}–${g.maxPlayers} players`);
          if (seats < m.players.length) err('More people have already joined');
          m.seats = seats;
        }
        if (msg.settings && typeof msg.settings === 'object') {
          const allowed = new Map(g.settings.map(s => [s.key, s]));
          for (const [k, v] of Object.entries(msg.settings)) {
            const def = allowed.get(k);
            if (!def) continue;
            if (def.type === 'toggle' && typeof v === 'boolean') m.settings[k] = v;
            if (def.type === 'choice' && def.options.some(o => o.value === v)) m.settings[k] = v;
          }
        }
        if (msg.title !== undefined) m.title = String(msg.title).trim().slice(0, 32) || m.title;
        await this.save();
        return this.broadcastRoom();
      }
      case 'start': {
        if (m.status !== 'waiting') err('Already started');
        if (!isHost) err('Only the host can start');
        if (m.players.length < g.minPlayers) err(`Needs at least ${g.minPlayers} players`);
        const order = m.players.slice();
        for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
        m.players = order;
        this.state = g.setup(order, m.settings, rng);
        m.status = 'playing';
        await this.ctx.storage.deleteAlarm();
        await this.save();
        const events = [{ type: 'start' }, ...(this.state.startEvents || [])];
        delete this.state.startEvents;
        this.broadcastRoom({ events });
        return this.kickBots(events);
      }
      case 'move': {
        if (m.status !== 'playing' || !this.state) err('The game isn’t running');
        const seat = this.seatOf(user.name);
        if (seat < 0) err('You’re watching this game');
        return this.commit(g.move(structuredClone(this.state), seat, msg.move || {}, rng), user.name, msg.ref);
      }
      case 'forfeit': {
        // Admin takes a player out of a running game (e.g. someone who left), so the others can carry on.
        if (!user.admin) err('Only the admin can do that');
        if (m.status !== 'playing' || !this.state) err('The game isn’t running');
        const seat = m.players.findIndex(p => same(p.name, String(msg.name || '')));
        if (seat < 0) err('That player isn’t in this game');
        if (!g.resignMove) err('This game doesn’t support that');
        return this.commit(g.move(structuredClone(this.state), seat, g.resignMove, rng), user.name);
      }
      case 'emote': {
        if (!EMOTES.includes(msg.emoji)) return;
        const now = Date.now();
        if (ws._lastEmote && now - ws._lastEmote < 800) return;
        ws._lastEmote = now;
        return this.broadcast({ t: 'emote', name: user.name, emoji: msg.emoji });
      }
      case 'rematch': {
        if (m.status !== 'finished') err('The game isn’t over yet');
        if (this.seatOf(user.name) < 0 && !user.admin) err('Only players can start a rematch');
        if (m.rematch) return this.broadcast({ t: 'goto', id: m.rematch });
        const { id } = await this.lobby().createRoom(user, m.game, m.settings, m.seats, m.title, m.players);
        m.rematch = id;
        await this.save({ notify: false });
        return this.broadcast({ t: 'goto', id });
      }
      case 'close': {
        const player = this.seatOf(user.name) >= 0;
        if (!(user.admin || (m.status === 'finished' && player) || (m.status === 'waiting' && isHost))) err('Only the admin can close this room');
        return this.destroy('closed');
      }
      case 'sync':
        this.kickBots();
        return ws.send(JSON.stringify(this.snapshot(this.seatOf(user.name))));
    }
  }

  // Called by the Worker for the admin "reset" button (works without a socket).
  async adminDelete() { return this.destroy('reset'); }
}
