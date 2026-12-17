// Talking to the backend: REST calls with the saved session, and auto-reconnecting live sockets.
import { API_BASE } from './config.js';

const TOKEN = 'games_token', USER = 'games_user';

export const auth = {
  token: localStorage.getItem(TOKEN),
  user: (() => { try { return JSON.parse(localStorage.getItem(USER)); } catch { return null; } })(),
  set(token, user) {
    if (token) { this.token = token; localStorage.setItem(TOKEN, token); }
    if (user) { this.user = user; localStorage.setItem(USER, JSON.stringify(user)); }
  },
  clear() { this.token = null; this.user = null; localStorage.removeItem(TOKEN); localStorage.removeItem(USER); },
};

export async function api(path, { method = 'GET', body } = {}) {
  let r;
  try {
    r = await fetch(`${API_BASE}/api${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(auth.token ? { Authorization: `Bearer ${auth.token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Can’t reach the game server — check your connection');
  }
  let data = null;
  try { data = await r.json(); } catch { /* empty */ }
  if (r.status === 401 && auth.token && path !== '/login') {
    auth.clear();
    dispatchEvent(new Event('games:signedout'));
  }
  if (!r.ok) throw new Error(data?.error || `Server error (${r.status})`);
  return data;
}

// Live connection that reconnects by itself (phones drop sockets when locked or switching apps).
export class Live {
  constructor(path, { onMessage, onStatus } = {}) {
    this.path = path; this.onMessage = onMessage; this.onStatus = onStatus;
    this.ws = null; this.closed = false; this.tries = 0; this.timer = null; this.ping = null;
    this.onVisible = () => { if (!document.hidden && !this.closed && (!this.ws || this.ws.readyState > 1)) this.connect(true); };
    document.addEventListener('visibilitychange', this.onVisible);
    addEventListener('online', this.onVisible);
    this.connect();
  }
  get open() { return this.ws?.readyState === 1; }
  connect(now = false) {
    clearTimeout(this.timer);
    if (this.closed) return;
    if (this.ws && this.ws.readyState <= 1) return;
    const url = `${API_BASE.replace(/^http/, 'ws')}/api${this.path}?token=${encodeURIComponent(auth.token || '')}`;
    const ws = this.ws = new WebSocket(url);
    let opened = false;
    ws.onopen = () => {
      opened = true; this.tries = 0; this.onStatus?.(true);
      clearInterval(this.ping);
      this.ping = setInterval(() => { if (ws.readyState === 1) ws.send('ping'); }, 25000);
    };
    ws.onmessage = e => {
      if (e.data === 'pong') return;
      let m; try { m = JSON.parse(e.data); } catch { return; }
      this.onMessage?.(m);
    };
    ws.onclose = async e => {
      clearInterval(this.ping);
      if (this.ws !== ws) return;
      this.onStatus?.(false);
      if (this.closed || e.code === 4000 || e.code === 4001) return;
      this.tries++;
      // a socket that never opened may mean the session is gone — check once
      if (!opened && this.tries === 2) { try { await api('/me'); } catch { /* handled by api() */ } }
      if (!auth.token) return;
      const wait = now ? 0 : Math.min(6000, 400 * 2 ** Math.min(this.tries, 4));
      this.timer = setTimeout(() => this.connect(), wait);
    };
  }
  send(obj) {
    if (this.open) { this.ws.send(JSON.stringify(obj)); return true; }
    this.connect(true);
    return false;
  }
  close() {
    this.closed = true;
    clearTimeout(this.timer); clearInterval(this.ping);
    document.removeEventListener('visibilitychange', this.onVisible);
    removeEventListener('online', this.onVisible);
    try { this.ws?.close(1000); } catch { /* closed */ }
  }
}
