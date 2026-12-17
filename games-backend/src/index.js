// Game Night API (Cloudflare Worker). Routes:
//   POST /api/register {name,password,avatar}    → request access (admin must approve)
//   POST /api/login    {name,password}           → {token} once approved
//   GET  /api/me · POST /api/me/avatar · POST /api/logout
//   GET  /api/games                               → available games and their settings
//   GET  /api/rooms · POST /api/rooms {game,settings,seats,title} · DELETE /api/rooms/:id
//   GET  /api/admin/users · POST /api/admin/approve|remove {name}
//   GET  /api/lobby/ws?token=… · GET /api/rooms/:id/ws?token=…   (WebSockets)
import { Lobby, HttpError, AVATARS, parseError } from './lobby.js';
import { Room } from './room.js';
import { GAME_LIST } from '../../games/registry.js';

export { Lobby, Room };

function cors(request, env) {
  const origin = request.headers.get('Origin');
  const allowed = String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim());
  const h = { 'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
  if (origin && allowed.includes(origin)) h['Access-Control-Allow-Origin'] = origin;
  return h;
}

const json = (data, status, headers) => new Response(JSON.stringify(data), { status, headers: { ...headers, 'Content-Type': 'application/json' } });

export default {
  async fetch(request, env) {
    const headers = cors(request, env);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    try {
      return await route(request, env, headers);
    } catch (e) {
      const known = parseError(e);
      if (known) return json({ error: known.message }, known.status, headers);
      console.log('worker error', e.stack);
      return json({ error: 'Server error — try again' }, 500, headers);
    }
  },
};

async function route(request, env, headers) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '');
  const method = request.method;
  const lobby = env.LOBBY.get(env.LOBBY.idFromName('main'));
  const body = async () => { try { return await request.json(); } catch { return {}; } };
  const ok = data => json(data, 200, headers);

  if (!path.startsWith('/api')) return new Response('Game Night API', { headers });

  // ---- public
  if (path === '/api/register' && method === 'POST') {
    const b = await body();
    return ok(await lobby.register(b.name, b.password, b.avatar));
  }
  if (path === '/api/login' && method === 'POST') {
    const b = await body();
    return ok(await lobby.login(b.name, b.password));
  }
  if (path === '/api/games' && method === 'GET') {
    return ok({ avatars: AVATARS, games: GAME_LIST.map(g => ({ id: g.id, name: g.name, emoji: g.emoji, blurb: g.blurb, minPlayers: g.minPlayers, maxPlayers: g.maxPlayers })) });
  }

  // ---- everything else needs a signed-in, approved user
  const ws = request.headers.get('Upgrade') === 'websocket';
  if (ws) {
    const origin = request.headers.get('Origin');
    const allowed = String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim());
    if (origin && !allowed.includes(origin)) return new Response('Origin not allowed', { status: 403 });
  }
  const token = ws ? url.searchParams.get('token') : (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  const user = await lobby.auth(token);
  if (!user) {
    if (ws) return new Response('Unauthorized', { status: 401 });
    throw new HttpError(401, 'Please sign in again');
  }
  const forward = target => {
    const h = new Headers(request.headers);
    h.set('X-Games-User', JSON.stringify(user));
    return target.fetch(new Request(request.url, { headers: h }));
  };

  if (path === '/api/me' && method === 'GET') return ok({ user });
  if (path === '/api/me/avatar' && method === 'POST') return ok({ user: await lobby.setAvatar(user.name, (await body()).avatar) });
  if (path === '/api/logout' && method === 'POST') return ok(await lobby.logout(token));

  if (path === '/api/lobby/ws' && ws) return forward(lobby);

  if (path === '/api/rooms' && method === 'GET') return ok({ rooms: await lobby.rooms() });
  if (path === '/api/rooms' && method === 'POST') {
    const b = await body();
    return ok(await lobby.createRoom(user, b.game, b.settings, b.seats, b.title));
  }
  const m = path.match(/^\/api\/rooms\/([a-z0-9]{4,12})(\/ws)?$/);
  if (m) {
    const stub = env.ROOM.get(env.ROOM.idFromName(m[1]));
    if (m[2] && ws) return forward(stub);
    if (!m[2] && method === 'DELETE') {
      if (!user.admin) throw new HttpError(403, 'Only the admin can reset games');
      await stub.adminDelete();
      await lobby.removeRoom(m[1]);
      return ok({ ok: true });
    }
  }

  if (path.startsWith('/api/admin/')) {
    if (!user.admin) throw new HttpError(403, 'Admins only');
    if (path === '/api/admin/users' && method === 'GET') return ok({ users: await lobby.listUsers() });
    if (path === '/api/admin/approve' && method === 'POST') return ok(await lobby.approve((await body()).name));
    if (path === '/api/admin/remove' && method === 'POST') return ok(await lobby.removeUser((await body()).name));
  }

  throw new HttpError(404, 'Not found');
}
