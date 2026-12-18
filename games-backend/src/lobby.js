// Lobby: one Durable Object for the whole site. Holds users, sessions and the list of rooms,
// and pushes live room-list updates to everyone sitting on the front page.
import { DurableObject } from 'cloudflare:workers';
import { hashPassword, verifyPassword, newToken, sha256, randomId } from './crypto.js';
import { GAMES } from '../../games/registry.js';

import { AVATARS } from '../../games/avatars.js';
export { AVATARS };
const NAME_RE = /^[\p{L}\p{N}][\p{L}\p{N} _.-]{0,14}[\p{L}\p{N}]$/u;
const MAX_ROOMS = 30;

// Errors cross Durable Object RPC as plain Errors, so the HTTP status travels inside the message: "[409] Name taken".
export class HttpError extends Error {
  constructor(status, message) { super(`[${status}] ${message}`); this.status = status; }
}
export function parseError(e) {
  const m = /\[(\d{3})\] (.*)$/s.exec(String(e?.message || ''));
  return m ? { status: Number(m[1]), message: m[2] } : null;
}

export class Lobby extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.fails = new Map();
    // Keep-alive pings are answered by Cloudflare without waking this object (free-tier friendly).
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => {
      this.sql.exec(`CREATE TABLE IF NOT EXISTS users (
        name TEXT PRIMARY KEY COLLATE NOCASE, pass TEXT, avatar TEXT, status TEXT, admin INTEGER DEFAULT 0, created INTEGER)`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS sessions (hash TEXT PRIMARY KEY, name TEXT COLLATE NOCASE, created INTEGER)`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS rooms (id TEXT PRIMARY KEY, data TEXT, updated INTEGER)`);
      const admin = env.ADMIN_USER || 'Admin';
      this.sql.exec(`INSERT OR IGNORE INTO users (name, pass, avatar, status, admin, created) VALUES (?, 'env', '🦁', 'active', 1, ?)`, admin, Date.now());
      this.sql.exec(`UPDATE users SET admin = 1, status = 'active' WHERE name = ?`, admin);
    });
  }

  // ---------------------------------------------------------------- users
  user(name) { return this.sql.exec('SELECT * FROM users WHERE name = ?', name).toArray()[0] || null; }
  publicUser(u) { return u && { name: u.name, avatar: u.avatar, admin: !!u.admin, status: u.status }; }

  async register(name, password, avatar) {
    name = String(name || '').trim().replace(/\s+/g, ' ');
    if (!NAME_RE.test(name)) throw new HttpError(400, 'Names are 2–16 letters or numbers');
    if (String(password || '').length < 4) throw new HttpError(400, 'Use at least 4 characters for the password');
    if (!AVATARS.includes(avatar)) avatar = AVATARS[0];
    if (this.user(name)) throw new HttpError(409, 'That name is taken — pick another or sign in');
    const pending = this.sql.exec(`SELECT COUNT(*) AS n FROM users WHERE status = 'pending'`).one().n;
    if (pending >= 20) throw new HttpError(429, 'Too many requests waiting — ask the admin');
    this.sql.exec(`INSERT INTO users (name, pass, avatar, status, admin, created) VALUES (?, ?, ?, 'pending', 0, ?)`,
      name, await hashPassword(String(password)), avatar, Date.now());
    this.pushAdmins();
    return { status: 'pending', name };
  }

  async login(name, password) {
    name = String(name || '').trim();
    const key = name.toLowerCase();
    const f = this.fails.get(key);
    if (f && f.until > Date.now()) throw new HttpError(429, 'Too many tries — wait a minute');
    const u = this.user(name);
    const stored = u && (u.admin && u.pass === 'env' ? this.env.ADMIN_HASH : u.pass);
    const ok = u && await verifyPassword(String(password || ''), stored);
    if (!ok) {
      const n = (f?.n || 0) + 1;
      this.fails.set(key, { n, until: n >= 5 ? Date.now() + 60000 : 0 });
      throw new HttpError(401, 'Wrong name or password');
    }
    this.fails.delete(key);
    if (u.status !== 'active') return { status: 'pending', name: u.name };
    const token = newToken();
    this.sql.exec('INSERT INTO sessions (hash, name, created) VALUES (?, ?, ?)', await sha256(token), u.name, Date.now());
    return { status: 'active', token, user: this.publicUser(u) };
  }

  async auth(token) {
    if (!token) return null;
    const row = this.sql.exec(
      `SELECT u.* FROM sessions s JOIN users u ON u.name = s.name WHERE s.hash = ? AND u.status = 'active'`,
      await sha256(token)).toArray()[0];
    return row ? this.publicUser(row) : null;
  }

  async logout(token) {
    this.sql.exec('DELETE FROM sessions WHERE hash = ?', await sha256(token));
    return { ok: true };
  }

  setAvatar(name, avatar) {
    if (!AVATARS.includes(avatar)) throw new HttpError(400, 'Pick one of the avatars');
    this.sql.exec('UPDATE users SET avatar = ? WHERE name = ?', avatar, name);
    return this.publicUser(this.user(name));
  }

  listUsers() {
    return this.sql.exec('SELECT name, avatar, status, admin, created FROM users ORDER BY status DESC, created').toArray()
      .map(u => ({ ...u, admin: !!u.admin }));
  }

  approve(name) {
    const u = this.user(name);
    if (!u) throw new HttpError(404, 'No such user');
    this.sql.exec(`UPDATE users SET status = 'active' WHERE name = ?`, name);
    this.pushAdmins();
    return { ok: true };
  }

  removeUser(name) {
    const u = this.user(name);
    if (!u) throw new HttpError(404, 'No such user');
    if (u.admin) throw new HttpError(400, 'The admin can’t be removed');
    this.sql.exec('DELETE FROM sessions WHERE name = ?', name);
    this.sql.exec('DELETE FROM users WHERE name = ?', name);
    for (const ws of this.ctx.getWebSockets()) {
      const a = ws.deserializeAttachment();
      if (a && a.name.toLowerCase() === String(name).toLowerCase()) try { ws.close(4001, 'removed'); } catch { /* gone */ }
    }
    this.pushAdmins();
    return { ok: true };
  }

  // ---------------------------------------------------------------- rooms
  rooms() {
    const all = this.sql.exec('SELECT data FROM rooms ORDER BY updated DESC').toArray().map(r => JSON.parse(r.data));
    // Tables of games that no longer exist (e.g. the old World Tycoon) are removed for good.
    const gone = all.filter(r => !GAMES[r.game]);
    for (const r of gone) {
      this.sql.exec('DELETE FROM rooms WHERE id = ?', r.id);
      this.ctx.waitUntil?.(this.env.ROOM.get(this.env.ROOM.idFromName(r.id)).adminDelete().catch(() => {}));
    }
    return gone.length ? all.filter(r => GAMES[r.game]) : all;
  }
  getRoom(id) {
    const r = this.sql.exec('SELECT data FROM rooms WHERE id = ?', id).toArray()[0];
    return r ? JSON.parse(r.data) : null;
  }

  async createRoom(user, gameId, settings, seats, title, players) {
    const game = GAMES[gameId];
    if (!game) throw new HttpError(400, 'Unknown game');
    const count = this.sql.exec(`SELECT COUNT(*) AS n FROM rooms`).one().n;
    if (count >= MAX_ROOMS) throw new HttpError(429, 'Too many rooms open — finish or close some first');
    let id;
    do { id = randomId(); } while (this.getRoom(id));
    seats = Math.max(game.minPlayers, Math.min(game.maxPlayers, Number(seats) || game.defaultPlayers || game.maxPlayers));
    title = String(title || '').trim().slice(0, 32) || `${user.name}’s table`;
    const people = (players && players.length ? players : [user]).slice(0, seats).map(p => ({ name: p.name, avatar: p.avatar, ...(p.bot ? { bot: p.bot } : {}) }));
    const meta = { id, game: game.id, title, host: user.name, seats, settings: { ...game.defaultSettings(), ...(settings || {}) },
      players: people, status: 'waiting', created: Date.now() };
    const stub = this.env.ROOM.get(this.env.ROOM.idFromName(id));
    const info = await stub.init(meta);
    this.upsert(info);
    return { id };
  }

  updateRoom(info) { this.upsert(info); return { ok: true }; }

  removeRoom(id) {
    this.sql.exec('DELETE FROM rooms WHERE id = ?', id);
    this.pushRooms();
    return { ok: true };
  }

  upsert(info) {
    info.updated = Date.now();
    this.sql.exec('INSERT OR REPLACE INTO rooms (id, data, updated) VALUES (?, ?, ?)', info.id, JSON.stringify(info), info.updated);
    this.pushRooms();
  }

  // ---------------------------------------------------------------- live front page
  async fetch(request) {
    const user = JSON.parse(request.headers.get('X-Games-User') || 'null');
    if (!user || request.headers.get('Upgrade') !== 'websocket') return new Response('Expected websocket', { status: 426 });
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment(user);
    server.send(JSON.stringify(this.lobbyMessage(user)));
    return new Response(null, { status: 101, webSocket: client });
  }
  lobbyMessage(user) {
    const msg = { t: 'rooms', rooms: this.rooms() };
    if (user.admin) msg.pending = this.sql.exec(`SELECT COUNT(*) AS n FROM users WHERE status = 'pending'`).one().n;
    return msg;
  }
  pushRooms() {
    const rooms = this.rooms();
    let pending = null;
    for (const ws of this.ctx.getWebSockets()) {
      const u = ws.deserializeAttachment();
      const msg = { t: 'rooms', rooms };
      if (u?.admin) msg.pending = pending ??= this.sql.exec(`SELECT COUNT(*) AS n FROM users WHERE status = 'pending'`).one().n;
      try { ws.send(JSON.stringify(msg)); } catch { /* closed */ }
    }
  }
  pushAdmins() {
    const pending = this.sql.exec(`SELECT COUNT(*) AS n FROM users WHERE status = 'pending'`).one().n;
    for (const ws of this.ctx.getWebSockets()) {
      if (ws.deserializeAttachment()?.admin) try { ws.send(JSON.stringify({ t: 'pending', pending })); } catch { /* closed */ }
    }
  }
  webSocketMessage(ws, msg) { if (msg === 'ping') ws.send('pong'); }
  webSocketClose(ws) { try { ws.close(1000); } catch { /* already closed */ } }
  webSocketError() {}
}
