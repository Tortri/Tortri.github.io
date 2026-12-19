// Hexland — island UI. The board is an SVG you can pinch/drag to zoom and pan (or use the + − ⤢
// buttons). The action bar with your cards and buttons stays fixed at the bottom of the screen.
import { RES, RES_ICON, RES_NAME, TILE_COLOR, TILE_ICON, HEXES, VERTS, EDGES, DEV_INFO, COST, LIMITS, pips } from './data.js';
import { legalSettlements, legalRoads, canPay, count, pieces, tradeRate, points } from './rules.js';

if (!document.querySelector('link[href$="hexland/ui.css"]')) {
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = new URL('./ui.css', import.meta.url).href;
  document.head.append(l);
}

const S = 50;                                    // svg units per hex size
// draw with x/y swapped: flat-topped hexes make the island taller than wide, which suits a phone
const VX = VERTS.map(v => ({ ...v, x: v.y, y: v.x }));
const HX = HEXES.map(h => ({ ...h, x: h.y, y: h.x }));
const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
const P = (x, y) => `${(x * S).toFixed(1)},${(y * S).toFixed(1)}`;
const SETTLE = 'M-9,5 L-9,-3 L0,-11 L9,-3 L9,5 Z';
const CITY = 'M-14,8 L-14,-3 L-6,-11 L2,-3 L2,-1 L14,-1 L14,8 Z';
const costHTML = c => RES.filter(r => c[r]).map(r => `${RES_ICON[r]}${c[r] > 1 ? `×${c[r]}` : ''}`).join(' ');

const resSteps = (sel, max, side = '') => `<div class="res-steps">${RES.map(r => `<div class="rs ${sel[r] ? 'on' : ''}">
  <span class="ic">${RES_ICON[r]}</span><b>${sel[r]}</b>${max ? `<small>of ${max[r]}</small>` : ''}
  <div class="pm"><button data-dec="${side}${r}" ${sel[r] ? '' : 'disabled'} aria-label="One less ${RES_NAME[r]}">−</button><button data-inc="${side}${r}" ${max && sel[r] >= max[r] ? 'disabled' : ''} aria-label="One more ${RES_NAME[r]}">+</button></div></div>`).join('')}</div>`;

export function mount(root, ctx) { return new HexlandUI(root, ctx); }

class HexlandUI {
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx; this.kit = ctx.kit;
    this.s = null; this.snap = null; this.mode = null; this.busy = false;
    this.cam = { k: 1, x: 0, y: 0 };
    root.innerHTML = `
      <div class="hx">
        <div class="hx-players"></div>
        <div class="hx-view">
          <div class="hx-world"><svg class="hx-svg" viewBox="-254 -270 508 540" preserveAspectRatio="xMidYMid meet"></svg></div>
          <div class="hx-dice"></div>
          <div class="hx-zoom"><button data-z="in" aria-label="Zoom in">＋</button><button data-z="out" aria-label="Zoom out">−</button><button data-z="fit" aria-label="Show whole board">⤢</button></div>
        </div>
        <div class="hx-spacer"></div>
        <div class="hx-bar">
          <div class="hx-msg" aria-live="polite"></div>
          <div class="hx-hand"></div>
          <div class="hx-actions"></div>
        </div>
      </div>`;
    this.view = root.querySelector('.hx-view');
    this.world = root.querySelector('.hx-world');
    this.svg = root.querySelector('.hx-svg');
    this.playersEl = root.querySelector('.hx-players');
    this.bar = root.querySelector('.hx-bar');
    this.msg = root.querySelector('.hx-msg');
    this.handEl = root.querySelector('.hx-hand');
    this.actions = root.querySelector('.hx-actions');
    this.dice = new this.kit.Dice(root.querySelector('.hx-dice'), { count: 2, size: 34 });
    this.dice.set([3, 4], true);
    this.initCamera();
    this.svg.addEventListener('click', e => this.onBoardTap(e));
    this.actions.onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) this.onAction(b); };
    this.playersEl.onclick = e => { const c = e.target.closest('[data-seat]'); if (c) this.playerSheet(Number(c.dataset.seat)); };
    root.querySelector('.hx-zoom').onclick = e => {
      const z = e.target.closest('[data-z]')?.dataset.z; if (!z) return;
      this.kit.sound.play('tap');
      if (z === 'fit') this.setCam({ k: 1, x: 0, y: 0 }, true);
      else this.zoomAt(z === 'in' ? 1.4 : 1 / 1.4, this.view.clientWidth / 2, this.view.clientHeight / 2, true);
    };
    this.layout = () => {
      const top = this.view.getBoundingClientRect().top + scrollY;
      const vh = visualViewport?.height || innerHeight;
      const barH = this.bar.offsetHeight;
      const W = this.view.clientWidth;
      this.view.style.height = `${Math.round(Math.max(Math.min(260, W), vh - top - barH - 10))}px`;
      root.querySelector('.hx-spacer').style.height = `${barH + 8}px`;
    };
    addEventListener('resize', this.layout);
    this.ro = new ResizeObserver(() => this.layout());
    this.ro.observe(this.bar);
    requestAnimationFrame(this.layout);
  }

  // ------------------------------------------------------------------ camera (pinch / drag / wheel)
  initCamera() {
    const pts = new Map();
    let start = null;
    this.dragged = false;
    const v = this.view;
    v.addEventListener('pointerdown', e => {
      if (e.target.closest('.hx-zoom')) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      start = { cam: { ...this.cam }, pts: new Map([...pts].map(([k, p]) => [k, { ...p }])) };
      if (pts.size === 1) this.dragged = false;
    });
    v.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId) || !start) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const r = v.getBoundingClientRect();
      if (pts.size === 1) {
        const p0 = start.pts.get(e.pointerId); if (!p0) return;
        const dx = e.clientX - p0.x, dy = e.clientY - p0.y;
        if (!this.dragged && Math.hypot(dx, dy) > 8) { this.dragged = true; try { v.setPointerCapture(e.pointerId); } catch {} }
        if (this.dragged) this.setCam({ k: start.cam.k, x: start.cam.x + dx, y: start.cam.y + dy });
      } else if (pts.size === 2) {
        const [a, b] = [...pts.values()], [a0, b0] = [...start.pts.values()];
        if (!a0 || !b0) return;
        const d0 = Math.hypot(a0.x - b0.x, a0.y - b0.y), d1 = Math.hypot(a.x - b.x, a.y - b.y);
        const m0 = { x: (a0.x + b0.x) / 2 - r.left, y: (a0.y + b0.y) / 2 - r.top }, m1 = { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top };
        if (!this.dragged) for (const id of pts.keys()) try { v.setPointerCapture(id); } catch {}
        const k = Math.min(3.5, Math.max(1, start.cam.k * d1 / (d0 || 1)));
        const f = k / start.cam.k;
        this.dragged = true;
        this.setCam({ k, x: m1.x - (m0.x - start.cam.x) * f, y: m1.y - (m0.y - start.cam.y) * f });
      }
    });
    const up = e => {
      pts.delete(e.pointerId);
      start = pts.size ? { cam: { ...this.cam }, pts: new Map([...pts].map(([k, p]) => [k, { ...p }])) } : null;
    };
    v.addEventListener('pointerup', up);
    v.addEventListener('pointercancel', up);
    v.addEventListener('wheel', e => {
      e.preventDefault();
      const r = v.getBoundingClientRect();
      this.zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    v.addEventListener('click', e => { if (this.dragged) { e.stopPropagation(); e.preventDefault(); this.dragged = false; } }, true);
    v.addEventListener('dblclick', e => { const r = v.getBoundingClientRect(); this.zoomAt(this.cam.k > 1.8 ? 0.5 : 1.8, e.clientX - r.left, e.clientY - r.top, true); });
  }
  zoomAt(f, px, py, animate = false) {
    const k = Math.min(3.5, Math.max(1, this.cam.k * f));
    const g = k / this.cam.k;
    this.setCam({ k, x: px - (px - this.cam.x) * g, y: py - (py - this.cam.y) * g }, animate);
  }
  setCam(c, animate = false) {
    const W = this.view.clientWidth, H = this.view.clientHeight;
    // keep the board on screen
    const minX = W - W * c.k, minY = H - H * c.k;
    c.x = Math.min(0, Math.max(minX, c.x)); c.y = Math.min(0, Math.max(minY, c.y));
    if (c.k === 1) { c.x = 0; c.y = 0; }
    this.cam = c;
    this.world.style.transition = animate ? 'transform .25s ease' : 'none';
    this.world.style.transform = `translate(${c.x}px,${c.y}px) scale(${c.k})`;
    this.view.classList.toggle('zoomed', c.k > 1.01);
  }

  // ------------------------------------------------------------------ helpers
  get my() { return this.s ? this.s.players.findIndex(p => same(p.name, this.ctx.me.name)) : -1; }
  get me() { return this.s?.players[this.my]; }
  chip(i) { return this.playersEl.querySelector(`[data-seat="${i}"]`); }
  anchorFor(name) { const i = this.s?.players.findIndex(p => same(p.name, name)); return i >= 0 ? this.chip(i) : null; }
  async act(move, btn) {
    if (this.busy) return false;
    this.busy = true;
    if (btn) btn.disabled = true;
    let ok = true;
    try { await this.ctx.send(move); } catch { ok = false; }
    this.busy = false;
    if (btn?.isConnected) btn.disabled = false;
    return ok;
  }
  myTurn() { return this.s && !this.s.over && this.s.turn === this.my; }

  // ------------------------------------------------------------------ updates
  async update(snap, events) {
    const first = !this.s;
    this.snap = snap; this.s = snap.state;
    this.holdNums = !first && events.some(e => e.type === 'reveal');
    if (first) this.drawStatic();
    if (!this.myTurn() || !['main', 'setup', 'roads'].includes(this.s.phase)) this.mode = null;
    if (first || !events.length) { this.render(); if (first && this.s.dice) this.dice.set(this.s.dice, true); this.autoSheets(); return; }
    const { sound, fx } = this.kit, my = this.my;
    for (const e of events) {
      switch (e.type) {
        case 'roll': this.render(); await this.dice.roll(e.dice); break;
        case 'reveal': this.renderNums(true); fx.banner('Numbers revealed!'); sound.play('whoosh'); await fx.sleep(1500); break;
        case 'produce':
          if (e.sum) this.flashNumber(e.sum);
          for (const g of e.got) fx.floatAt(this.chip(g.seat), RES.filter(r => g.res[r]).map(r => `+${g.res[r]}${RES_ICON[r]}`).join(' '), 'plus');
          if (e.got.some(g => g.seat === my)) sound.play('coin');
          await fx.sleep(500);
          break;
        case 'seven': fx.banner('7 — Robber!', { color: '#FF5A4E' }); sound.play('jail'); await fx.sleep(500); break;
        case 'build': this.render(); this.popPiece(e); sound.play(e.kind === 'road' ? 'pop' : 'build'); await fx.sleep(250); break;
        case 'relocate': if (e.seat === my) fx.toast('🏙️ City built! Now pick a new spot for the settlement.', 'good'); break;
        case 'robber': this.render(); sound.play('whoosh'); await fx.sleep(300); break;
        case 'steal':
          if (e.victim === my) fx.toast(`${this.s.players[e.thief].name} stole ${e.res ? RES_ICON[e.res] : 'a card'} from you`, 'bad');
          else if (e.thief === my) fx.toast(`You stole ${RES_ICON[e.res]} from ${this.s.players[e.victim].name}`, 'good');
          sound.play('pay');
          break;
        case 'buyDev': sound.play('card'); if (e.seat === my && e.card) fx.toast(`You got: ${DEV_INFO[e.card].icon} ${DEV_INFO[e.card].name}`, 'good'); break;
        case 'playDev': fx.banner(`${DEV_INFO[e.card].icon} ${DEV_INFO[e.card].name}!`); sound.play('gavel'); await fx.sleep(400); break;
        case 'monopoly': fx.toast(`${this.s.players[e.seat].name} took ${e.n} ${RES_ICON[e.res]}`); break;
        case 'longest': fx.toast(`🛣️ ${this.s.players[e.seat].name} has the Longest Road (+2)`); sound.play('buy'); break;
        case 'army': fx.toast(`⚔️ ${this.s.players[e.seat].name} has the Largest Army (+2)`); sound.play('buy'); break;
        case 'offer': if (e.to === my || (e.to < 0 && e.seat !== my)) { sound.play('turn'); fx.haptic(30); } break;
        case 'trade': case 'bankTrade': sound.play('coin'); break;
        case 'turn': if (e.seat === my) { this.render(); fx.banner('Your turn!'); sound.play('turn'); fx.haptic([30, 60, 30]); } break;
        case 'win': this.render(); fx.confetti(); sound.play('win'); fx.banner(`${this.s.players[e.seat].name} wins!`); break;
      }
    }
    this.render();
    this.autoSheets();
  }
  presence(online) { if (this.snap) { this.snap.room.online = online; this.renderPlayers(); } }
  menuItems() {
    const items = [{ label: '📜 Log', run: () => this.kit.sheet(`<h2>Log</h2><div class="log">${this.s.log.slice().reverse().map(l => `<p>${this.kit.esc(l)}</p>`).join('')}</div>`) },
      { label: '📖 How to play', run: () => this.helpSheet() }];
    const p = this.me;
    if (p && !this.s.over && !p.out) items.push({ label: '🏳️ Leave this game', cls: 'danger', run: async () => {
      if (await this.kit.fx.confirmSheet('Leave the game?', 'You’re out for good and the others carry on.', { yes: 'Leave', danger: true })) this.act({ type: 'resign' });
    } });
    return items;
  }
  destroy() { removeEventListener('resize', this.layout); this.ro.disconnect(); this.openSheet?.close(); }

  // ------------------------------------------------------------------ board drawing
  drawStatic() {
    const s = this.s;
    let h = '<defs><pattern id="hxWave" width="22" height="12" patternUnits="userSpaceOnUse"><path d="M0 6 Q5.5 0 11 6 T22 6" fill="none" stroke="#7FDBF7" stroke-width="2"/></pattern></defs>';
    h += '<rect x="-400" y="-400" width="800" height="800" fill="url(#hxWave)" opacity=".5"/>';
    // ports
    for (const p of s.ports) {
      const { a, b } = EDGES[p.edge];
      const A = VX[a], B = VX[b];
      const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, len = Math.hypot(mx, my);
      const px = mx + (mx / len) * 0.62, py = my + (my / len) * 0.62;
      h += `<g class="port"><line x1="${A.x * S}" y1="${A.y * S}" x2="${px * S}" y2="${py * S}"/><line x1="${B.x * S}" y1="${B.y * S}" x2="${px * S}" y2="${py * S}"/>
        <circle cx="${px * S}" cy="${py * S}" r="17"/><text x="${px * S}" y="${py * S - 2}" class="port-ic">${p.type === 'any' ? '?' : RES_ICON[p.type]}</text><text x="${px * S}" y="${py * S + 10}" class="port-r">${p.type === 'any' ? '3:1' : '2:1'}</text></g>`;
    }
    // tiles
    HX.forEach((hx, i) => {
      const t = s.hexes[i];
      const pts = hx.verts.map(v => P(VX[v].x, VX[v].y)).join(' ');
      h += `<g class="tile" data-h="${i}"><polygon points="${pts}" fill="${TILE_COLOR[t.res]}"/>
        <text x="${hx.x * S}" y="${hx.y * S - 21}" class="tile-ic">${TILE_ICON[t.res]}</text>
</g>`;
    });
    h += '<g class="lay-nums"></g><g class="lay-roads"></g><g class="lay-robber"></g><g class="lay-towns"></g><g class="lay-targets"></g>';
    this.svg.innerHTML = h;
    this.layNums = this.svg.querySelector('.lay-nums');
    this.numsKey = null;
    this.layRoads = this.svg.querySelector('.lay-roads');
    this.layTowns = this.svg.querySelector('.lay-towns');
    this.layRobber = this.svg.querySelector('.lay-robber');
    this.layTargets = this.svg.querySelector('.lay-targets');
  }

  // number tokens; hidden ones (during setup) show as "?" until the game starts
  renderNums(reveal = false) {
    if (this.holdNums && !reveal) return;               // wait for the reveal animation
    if (reveal) this.holdNums = false;
    const key = this.s.hexes.map(t => t.num).join(',');
    if (key === this.numsKey && !reveal) return;
    this.numsKey = key;
    let h = '', k = 0;
    HX.forEach((hx, i) => {
      const t = this.s.hexes[i], cx = hx.x * S, cy = hx.y * S + 6;
      if (t.res === 'desert') return;
      if (t.num == null) { h += `<g class="num hidden-num"><circle cx="${cx}" cy="${cy}" r="15"/><text x="${cx}" y="${cy + 5}">?</text></g>`; return; }
      h += `<g class="num ${t.num === 6 || t.num === 8 ? 'hot' : ''} ${reveal ? 'reveal' : ''}" data-num="${t.num}" style="--d:${(k++ * 70)}ms"><circle cx="${cx}" cy="${cy}" r="15"/>
        <text x="${cx}" y="${cy + 3}">${t.num}</text><text x="${cx}" y="${cy + 11}" class="pips">${'•'.repeat(pips(t.num))}</text></g>`;
    });
    this.layNums.innerHTML = h;
  }

  renderBoard() {
    const s = this.s;
    this.renderNums();
    let roads = '';
    for (const [e, o] of Object.entries(s.roads)) {
      const { a, b } = EDGES[e], A = VX[a], B = VX[b];
      const x1 = A.x + (B.x - A.x) * 0.16, y1 = A.y + (B.y - A.y) * 0.16, x2 = B.x - (B.x - A.x) * 0.16, y2 = B.y - (B.y - A.y) * 0.16;
      roads += `<g class="road" data-e="${e}" style="--c:var(--seat-${o})"><line x1="${x1 * S}" y1="${y1 * S}" x2="${x2 * S}" y2="${y2 * S}" class="r-out"/><line x1="${x1 * S}" y1="${y1 * S}" x2="${x2 * S}" y2="${y2 * S}" class="r-in"/></g>`;
    }
    this.layRoads.innerHTML = roads;
    let towns = '';
    for (const [v, b] of Object.entries(s.buildings)) {
      const V = VX[v];
      towns += `<path class="town" data-tv="${v}" d="${b.city ? CITY : SETTLE}" transform="translate(${V.x * S} ${V.y * S}) scale(1.25)" style="--c:var(--seat-${b.owner})"/>`;
    }
    this.layTowns.innerHTML = towns;
    const R = HX[s.robber];
    this.layRobber.innerHTML = `<g class="robber" transform="translate(${R.x * S + 20} ${R.y * S - 2})"><ellipse cx="0" cy="13" rx="9" ry="3" fill="rgba(0,0,0,.3)"/><path d="M-7,12 C-8,2 -5,-2 0,-2 C5,-2 8,2 7,12 Z" fill="#2B2840" stroke="#fff" stroke-width="1.5"/><circle cx="0" cy="-7" r="5.5" fill="#2B2840" stroke="#fff" stroke-width="1.5"/></g>`;
    this.renderTargets();
  }

  targets() {
    const s = this.s, my = this.my;
    if (!this.myTurn()) return null;
    if (s.phase === 'setup') {
      return s.setup.step === 'settlement' ? { kind: 'v', list: legalSettlements(s, my, true), move: v => ({ type: 'placeSettlement', v }) }
        : { kind: 'e', list: legalRoads(s, my, s.setup.last), move: e => ({ type: 'placeRoad', e }) };
    }
    if (s.phase === 'relocate') return { kind: 'v', list: legalSettlements(s, my), move: v => ({ type: 'placeSettlement', v }) };
    if (s.phase === 'robber') return { kind: 'h', list: HEXES.map((_, i) => i).filter(i => i !== s.robber), move: hex => ({ type: 'moveRobber', hex }) };
    if (s.phase === 'roads' || this.mode === 'road') return { kind: 'e', list: legalRoads(s, my), move: e => ({ type: 'build', kind: 'road', e }) };
    if (this.mode === 'settlement') return { kind: 'v', list: legalSettlements(s, my), move: v => ({ type: 'build', kind: 'settlement', v }) };
    if (this.mode === 'city') return { kind: 'v', list: Object.keys(s.buildings).map(Number).filter(v => s.buildings[v].owner === my && !s.buildings[v].city), move: v => ({ type: 'build', kind: 'city', v }) };
    return null;
  }
  renderTargets() {
    const t = this.targets();
    this.tgt = t;
    if (!t) { this.layTargets.innerHTML = ''; return; }
    let h = '';
    if (t.kind === 'v') for (const v of t.list) h += `<g class="tgt" data-tv="${v}"><circle cx="${VX[v].x * S}" cy="${VX[v].y * S}" r="16" class="hit"/><circle cx="${VX[v].x * S}" cy="${VX[v].y * S}" r="8.5" class="dot"/></g>`;
    if (t.kind === 'e') for (const e of t.list) {
      const { a, b } = EDGES[e], A = VX[a], B = VX[b];
      h += `<g class="tgt" data-te="${e}"><line x1="${A.x * S}" y1="${A.y * S}" x2="${B.x * S}" y2="${B.y * S}" class="hit"/><line x1="${(A.x * 0.8 + B.x * 0.2) * S}" y1="${(A.y * 0.8 + B.y * 0.2) * S}" x2="${(A.x * 0.2 + B.x * 0.8) * S}" y2="${(A.y * 0.2 + B.y * 0.8) * S}" class="dash"/></g>`;
    }
    if (t.kind === 'h') for (const i of t.list) {
      const pts = HX[i].verts.map(v => P(VX[v].x, VX[v].y)).join(' ');
      h += `<polygon class="tgt-h" data-th="${i}" points="${pts}"/>`;
    }
    this.layTargets.innerHTML = h;
  }
  onBoardTap(e) {
    const t = this.tgt;
    if (!t || this.busy) return;
    const el = e.target.closest('[data-tv],[data-te],[data-th]');
    if (!el) return;
    const id = Number(el.dataset.tv ?? el.dataset.te ?? el.dataset.th);
    if (!t.list.includes(id)) return;
    this.kit.sound.play('tap');
    this.act(t.move(id)).then(ok => { if (ok && this.mode && this.mode !== 'road') this.mode = null; if (ok && this.mode === 'road' && this.s.phase === 'main' && !canPay(this.me.res, COST.road)) this.mode = null; this.render(); });
  }
  popPiece(e) {
    const el = e.kind === 'road' ? this.layRoads.querySelector(`[data-e="${e.e}"]`) : this.layTowns.querySelector(`[data-tv="${e.v}"]`);
    el?.classList.add('pop');
  }
  flashNumber(n) {
    // the rolled number turns green for a few seconds
    clearTimeout(this.hitTimer);
    this.svg.querySelectorAll('.num.hit').forEach(g => g.classList.remove('hit'));
    this.svg.querySelectorAll(`.num[data-num="${n}"]`).forEach(g => g.classList.add('hit'));
    this.hitTimer = setTimeout(() => this.svg.querySelectorAll('.num.hit').forEach(g => g.classList.remove('hit')), 4000);
  }

  // ------------------------------------------------------------------ rest of the screen
  render() {
    if (!this.s) return;
    this.renderBoard(); this.renderPlayers(); this.renderBar();
    this.openSheet?.refresh?.();
  }
  renderPlayers() {
    const s = this.s, { esc } = this.kit;
    const active = new Set(s.over ? [] : s.phase === 'discard' ? Object.keys(s.discards).map(Number) : [s.turn]);
    const online = new Set((this.snap?.room?.online || []).map(n => String(n).toLowerCase()));
    this.playersEl.dataset.n = s.players.length;
    this.playersEl.innerHTML = s.players.map((p, i) => `<button class="hx-pl ${active.has(i) ? 'active' : ''} ${i === this.my ? 'me' : ''} ${p.out ? 'out' : ''}" data-seat="${i}" style="--c:var(--seat-${i})">
      <span class="av">${esc(p.avatar || '🙂')}</span><span class="nm">${esc(p.name)}</span><span class="vp">⭐ ${p.vp}</span>
      <span class="sub"><span title="Resource cards">🂠 ${p.resCount}</span>${p.devCount ? `<span title="Development cards">🃏 ${p.devCount}</span>` : ''}${p.knights ? `<span title="Knights">⚔️ ${p.knights}</span>` : ''}${s.longest === i ? '<b class="badge">🛣️ +2</b>' : ''}${s.army === i ? '<b class="badge">🛡️ +2</b>' : ''}</span></button>`).join('');
  }
  renderBar() {
    const s = this.s, my = this.my, me = this.me, { esc } = this.kit;
    const nm = i => esc(s.players[i]?.name || '');
    // hand
    this.handEl.innerHTML = me ? RES.map(r => `<span class="rc ${me.res[r] ? '' : 'zero'}" title="${RES_NAME[r]}"><i>${RES_ICON[r]}</i><b>${me.res[r]}</b></span>`).join('')
      + `<span class="rc vp" title="Your points"><i>⭐</i><b>${me.vp}</b></span>` : '<span class="hint">You’re watching.</span>';
    let msg = '', btns = '';
    const t = this.targets();
    if (s.over) {
      msg = `🏆 <b>${nm(s.over.winner)}</b> wins with ${s.over.ranking[0].vp} points!`;
      btns = `${my >= 0 ? '<button class="btn primary" data-a="rematch">Play again</button>' : ''}<button class="btn" data-a="lobby">Lobby</button>`;
    } else if (s.phase === 'discard') {
      if (s.discards[my]) { msg = `7 rolled: give back <b>${s.discards[my]}</b> cards.`; btns = `<button class="btn primary big" data-a="discard">Choose ${s.discards[my]} cards</button>`; }
      else msg = `Waiting for ${Object.keys(s.discards).map(i => nm(+i)).join(', ')} to give back cards…`;
    } else if (!this.myTurn()) {
      msg = s.phase === 'setup' ? `${nm(s.turn)} is placing a ${s.setup.step}…` : `${nm(s.turn)} is playing…`;
      const o = s.offer;
      if (o && o.from !== my && (o.to < 0 || o.to === my) && my >= 0 && !o.declined.includes(my)) {
        const can = canPay(me.res, o.get);
        msg = `<b>${nm(o.from)}</b> offers ${costHTML(o.give)} for your ${costHTML(o.get)}`;
        btns = `<button class="btn go" data-a="accept" ${can ? '' : 'disabled'}>Accept</button><button class="btn" data-a="decline">No thanks</button>`;
      }
    } else if (s.phase === 'setup') {
      msg = s.setup.step === 'settlement' ? `Tap a glowing corner to place a <b>settlement</b> (${s.setup.i < s.players.length ? 'first' : 'second'}).` : 'Now tap a glowing edge to place its <b>road</b>.';
    } else if (s.phase === 'roll') {
      msg = 'Your turn — roll the dice.';
      btns = `<button class="btn primary big" data-a="roll">🎲 Roll</button>${this.playable('knight') ? '<button class="btn" data-a="cards">⚔️ Knight</button>' : ''}`;
    } else if (s.phase === 'relocate') {
      msg = 'Your old settlement can move: tap a glowing corner on your roads to put it there.';
      btns = '<button class="btn" data-a="skipRelocate">Keep it for later</button>';
    } else if (s.phase === 'robber') {
      msg = 'Move the <b>robber</b>: tap a tile. You’ll steal a card from someone there.';
    } else if (s.phase === 'steal') {
      msg = 'Pick who to steal from.'; btns = '<button class="btn primary" data-a="steal">Choose</button>';
    } else if (s.phase === 'roads') {
      msg = `Place a free road (${s.freeRoads} left): tap a glowing edge.`; btns = '<button class="btn" data-a="endRoads">Done</button>';
    } else if (this.mode) {
      msg = `Tap a glowing spot to build a <b>${this.mode}</b>.${t && !t.list.length ? ' (No spot available.)' : ''}`;
      btns = '<button class="btn" data-a="cancel">✕ Cancel</button>';
    } else {
      msg = s.offer ? `Your offer: ${costHTML(s.offer.give)} for ${costHTML(s.offer.get)}${s.offer.declined.length ? ` (${s.offer.declined.map(nm).join(', ')} said no)` : ''}` : 'Build, trade or end your turn.';
      btns = `<button class="btn sky" data-a="build">🔨 Build</button><button class="btn" data-a="trade">🤝 Trade</button><button class="btn" data-a="cards">🃏 Cards</button><button class="btn primary" data-a="end">End ✓</button>`;
      if (s.offer) btns = '<button class="btn" data-a="cancelOffer">Withdraw offer</button>' + btns;
    }
    this.msg.innerHTML = msg;
    this.actions.innerHTML = btns;
    this.actions.dataset.n = this.actions.children.length;
  }
  playable(type) { const s = this.s; return this.myTurn() && !s.devPlayed && this.me.dev.some(d => d.type === type && !d.new); }

  onAction(b) {
    const a = b.dataset.a, s = this.s, { sound } = this.kit;
    sound.play('tap');
    switch (a) {
      case 'roll': this.dice.wiggle(); return this.act({ type: 'roll' }, b).then(() => this.dice.wiggle(false));
      case 'build': return this.buildSheet();
      case 'trade': return this.tradeSheet();
      case 'cards': return this.cardsSheet();
      case 'end': return this.act({ type: 'endTurn' }, b);
      case 'cancel': this.mode = null; return this.render();
      case 'discard': return this.discardSheet();
      case 'steal': return this.stealSheet();
      case 'endRoads': return this.act({ type: 'endRoads' }, b);
      case 'skipRelocate': return this.act({ type: 'skipRelocate' }, b);
      case 'accept': return this.act({ type: 'acceptOffer', id: s.offer.id }, b);
      case 'decline': return this.act({ type: 'declineOffer', id: s.offer.id }, b);
      case 'cancelOffer': return this.act({ type: 'cancelOffer' }, b);
      case 'rematch': return this.ctx.raw({ t: 'rematch' });
      case 'lobby': location.hash = '#/';
    }
  }
  // open the sheets that the game requires from me
  autoSheets() {
    const s = this.s;
    if (s.phase === 'discard' && s.discards[this.my] && !this.openSheet) this.discardSheet();
    if (s.phase === 'steal' && this.myTurn() && !this.openSheet) this.stealSheet();
  }

  // ------------------------------------------------------------------ sheets
  sheet(title, draw, onClick) {
    this.openSheet?.close();
    const { sheet } = this.kit;
    const sh = sheet(`<h2>${title}</h2><div data-x></div>`, { onClose: () => { if (this.openSheet === h) this.openSheet = null; } });
    const el = sh.body.querySelector('[data-x]');
    const h = { close: sh.close, refresh: () => { el.innerHTML = draw(); } };
    this.openSheet = h;
    h.refresh();
    el.onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) onClick(b, h); };
    return h;
  }
  buildSheet() {
    const s = this.s, my = this.my;
    const items = () => {
      const me = this.me, have = pieces(s, my);
      const row = (kind, label, cost, ok, why) => `<button class="build-row" data-k="${kind}" ${ok ? '' : 'disabled'}><b>${label}</b><span class="cost">${costHTML(cost)}</span><small>${why}</small></button>`;
      const spotsS = legalSettlements(s, my).length, roads = legalRoads(s, my).length;
      return `<div class="stack">
        ${row('road', '🛣️ Road', COST.road, canPay(me.res, COST.road) && roads && have.road < LIMITS.road, `${LIMITS.road - have.road} left`)}
        ${row('settlement', '🏠 Settlement', COST.settlement, canPay(me.res, COST.settlement) && spotsS && have.settlement < LIMITS.settlement, spotsS ? `${LIMITS.settlement - have.settlement} left, 1 point` : 'needs a free spot on your roads')}
        ${row('city', '🏙️ City', COST.city, canPay(me.res, COST.city) && have.settlement > 0 && have.city < LIMITS.city, 'upgrades a settlement, 2 points')}
        ${row('dev', '🃏 Development card', COST.dev, canPay(me.res, COST.dev) && s.devDeck > 0, `${s.devDeck} left in the deck`)}</div>`;
    };
    this.sheet('Build', items, (b, h) => {
      const k = b.dataset.k;
      if (k === 'dev') { h.close(); return this.act({ type: 'buyDev' }); }
      this.mode = k; h.close(); this.render();
      if (this.cam.k > 1.01) this.setCam({ k: 1, x: 0, y: 0 }, true);
    });
  }
  tradeSheet() {
    const s = this.s, my = this.my;
    let tab = 'bank', give = null, get = null;
    const off = { give: Object.fromEntries(RES.map(r => [r, 0])), get: Object.fromEntries(RES.map(r => [r, 0])), to: -1 };
    const draw = () => {
      const me = this.me;
      const tabs = `<div class="tabs" style="margin-bottom:12px"><button data-tab="bank" aria-selected="${tab === 'bank'}">🏦 Bank & ports</button><button data-tab="players" aria-selected="${tab === 'players'}">🤝 Players</button></div>`;
      if (tab === 'bank') {
        return `${tabs}<div class="hint">Give</div><div class="res-pick">${RES.map(r => { const rate = tradeRate(s, my, r); return `<button data-give="${r}" aria-pressed="${give === r}" ${me.res[r] >= rate ? '' : 'disabled'}>${RES_ICON[r]}<small>${rate}:1</small></button>`; }).join('')}</div>
          <div class="hint" style="margin-top:10px">Get</div><div class="res-pick">${RES.map(r => `<button data-get="${r}" aria-pressed="${get === r}" ${s.bank[r] && r !== give ? '' : 'disabled'}>${RES_ICON[r]}<small>${s.bank[r]} left</small></button>`).join('')}</div>
          <button class="btn primary big block" data-bank ${give && get ? '' : 'disabled'} style="margin-top:14px">${give && get ? `Trade ${tradeRate(s, my, give)} ${RES_ICON[give]} for 1 ${RES_ICON[get]}` : 'Pick what to give and get'}</button>`;
      }
      const others = s.players.map((p, i) => i).filter(i => i !== my && !s.players[i].out);
      return `${tabs}<div class="hint">You give</div>${resSteps(off.give, me.res, 'give:')}<div class="hint" style="margin-top:10px">You want</div>${resSteps(off.get, null, 'get:')}
        <div class="hint" style="margin-top:10px">Offer to</div><div class="seg"><button data-to="-1" aria-pressed="${off.to < 0}">Everyone</button>${others.map(i => `<button data-to="${i}" aria-pressed="${off.to === i}">${this.kit.esc(s.players[i].name)}</button>`).join('')}</div>
        <button class="btn primary big block" data-offer ${count(off.give) && count(off.get) ? '' : 'disabled'} style="margin-top:14px">Send offer</button>`;
    };
    this.sheet('Trade', draw, (b, h) => {
      const d = b.dataset;
      if (d.tab) { tab = d.tab; return h.refresh(); }
      if (d.give) { give = d.give; if (get === give) get = null; return h.refresh(); }
      if (d.get) { get = d.get; return h.refresh(); }
      if (b.hasAttribute('data-bank')) return this.act({ type: 'bankTrade', give, get }).then(ok => { if (ok) { give = null; get = null; h.refresh(); } });
      if (d.inc || d.dec) { const [side, r] = (d.inc || d.dec).split(':'); off[side][r] = Math.max(0, off[side][r] + (d.inc ? 1 : -1)); return h.refresh(); }
      if (d.to !== undefined) { off.to = Number(d.to); return h.refresh(); }
      if (b.hasAttribute('data-offer')) return this.act({ type: 'offer', give: off.give, get: off.get, to: off.to }).then(ok => ok && h.close());
    });
  }
  cardsSheet() {
    let chooser = null, pick = [];
    const draw = () => {
      const s = this.s, me = this.me;
      if (chooser) {
        const n = chooser === 'plenty' ? 2 : 1;
        return `<p class="muted" style="margin-top:0">${chooser === 'plenty' ? 'Pick 2 resources to take from the bank.' : 'Pick a resource: everyone gives you all of theirs.'}</p>
          <div class="res-pick">${RES.map(r => `<button data-pick="${r}" aria-pressed="${pick.includes(r)}">${RES_ICON[r]}<small>${RES_NAME[r]}${pick.filter(x => x === r).length > 1 ? ' ×2' : ''}</small></button>`).join('')}</div>
          <button class="btn primary big block" data-go ${pick.length === n ? '' : 'disabled'} style="margin-top:14px">Play ${DEV_INFO[chooser].name}</button>`;
      }
      if (!me.dev.length) return '<p class="muted">No development cards yet. Buy one from 🔨 Build.</p>';
      const groups = {};
      for (const d of me.dev) (groups[d.type] ||= []).push(d);
      return `<div class="stack">${Object.entries(groups).map(([t, ds]) => {
        const can = t !== 'vp' && this.myTurn() && !s.devPlayed && ds.some(d => !d.new) && (s.phase === 'main' || (s.phase === 'roll' && t === 'knight'));
        return `<div class="card dev-card"><div class="dev-h"><span class="dev-ic">${DEV_INFO[t].icon}</span><b>${DEV_INFO[t].name}${ds.length > 1 ? ` ×${ds.length}` : ''}</b>
          ${t === 'vp' ? '<span class="tagline good">counts automatically</span>' : `<button class="btn small ${can ? 'primary' : ''}" data-play="${t}" ${can ? '' : 'disabled'}>Play</button>`}</div>
          <small class="muted">${DEV_INFO[t].text}${ds.every(d => d.new) && t !== 'vp' ? ' (new — play it next turn)' : ''}</small></div>`;
      }).join('')}</div>${s.devPlayed ? '<p class="hint">You already played a card this turn.</p>' : ''}`;
    };
    this.sheet('Development cards', draw, (b, h) => {
      const d = b.dataset;
      if (d.play) {
        if (d.play === 'plenty' || d.play === 'monopoly') { chooser = d.play; pick = []; return h.refresh(); }
        h.close(); return this.act({ type: 'playDev', card: d.play });
      }
      if (d.pick) {
        const n = chooser === 'plenty' ? 2 : 1;
        if (n === 1) pick = [d.pick]; else { pick.push(d.pick); if (pick.length > 2) pick = pick.slice(-2); }
        return h.refresh();
      }
      if (b.hasAttribute('data-go')) { h.close(); return this.act({ type: 'playDev', card: chooser, res: pick[0], res2: pick[1] }); }
    });
  }
  discardSheet() {
    const sel = Object.fromEntries(RES.map(r => [r, 0]));
    const draw = () => {
      const need = this.s.discards[this.my] || 0, me = this.me;
      return `<p class="muted" style="margin-top:0">A 7 was rolled and you have more than 7 cards. Give back <b>${need}</b>.</p>
        ${resSteps(sel, me.res)}
        <button class="btn primary big block" data-ok ${count(sel) === need ? '' : 'disabled'} style="margin-top:14px">Give back ${count(sel)} / ${need}</button>`;
    };
    this.sheet('Give back cards', draw, (b, h) => {
      const d = b.dataset;
      if (d.inc) { sel[d.inc]++; return h.refresh(); }
      if (d.dec) { sel[d.dec] = Math.max(0, sel[d.dec] - 1); return h.refresh(); }
      if (b.hasAttribute('data-ok')) return this.act({ type: 'discard', res: sel }).then(ok => ok && h.close());
    });
  }
  stealSheet() {
    const draw = () => `<div class="stack">${this.s.victims.map(i => `<button class="btn block" data-v="${i}"><i class="dot" style="--c:var(--seat-${i})"></i> ${this.kit.esc(this.s.players[i].name)} (${this.s.players[i].resCount} cards)</button>`).join('')}</div>`;
    this.sheet('Steal from…', draw, (b, h) => { h.close(); this.act({ type: 'steal', from: Number(b.dataset.v) }); });
  }
  playerSheet(i) {
    const s = this.s, p = s.players[i], { esc } = this.kit, b = pieces(s, i);
    this.kit.sheet(`<div class="prop-head plain" style="display:flex;gap:10px;align-items:center"><i class="dot big" style="--c:var(--seat-${i})"></i><h2 style="margin:0">${esc(p.name)}</h2></div>
      <div class="pstats"><div><small>Points</small><b>${p.vp}</b></div><div><small>Cards</small><b>${p.resCount}</b></div><div><small>Dev cards</small><b>${p.devCount}</b></div></div>
      <div class="pstats"><div><small>Knights</small><b>${p.knights}</b></div><div><small>Road</small><b>${p.road}</b></div><div><small>Towns</small><b>${b.settlement}+${b.city}🏙️</b></div></div>
      ${s.longest === i ? '<p>🛣️ Longest Road (+2)</p>' : ''}${s.army === i ? '<p>⚔️ Largest Army (+2)</p>' : ''}`);
  }
  helpSheet() {
    this.kit.sheet(`<h2>How to play</h2><div class="help">
      <p><b>Goal:</b> first to ${this.s.settings.vp} points wins. Settlement = 1, city = 2, Longest Road (5+) = 2, Largest Army (3+ knights) = 2, some development cards = 1.</p>
      <p><b>Start:</b> everyone places a settlement and a road, then again in reverse order. Your second settlement gives you one card from each tile next to it.${this.s.settings.hiddenNumbers !== false ? ' The numbers stay hidden until everyone has placed.' : ''}</p>
      <p><b>Each turn:</b> roll. Every tile with that number pays its resource to the towns on its corners (cities get 2). Then build, trade, or buy development cards, and end your turn.</p>
      <p><b>Costs:</b> road ${costHTML(COST.road)} · settlement ${costHTML(COST.settlement)} · city ${costHTML(COST.city)} · card ${costHTML(COST.dev)}</p>
      <p><b>Rules for building:</b> settlements need 2 free corners between them and must touch your road. Roads connect to your roads or towns.${this.s.settings.moveTown ? ' When a settlement becomes a city, you can move that settlement to a free spot on your roads for free.' : ''}</p>
      <p><b>Rolling 7:</b> anyone with more than 7 cards gives back half. The roller moves the robber (that tile stops paying) and steals a card from someone there.</p>
      <p><b>Trading:</b> 4 of a kind for 1 at the bank, 3:1 or 2:1 if you have a town on a harbour. Or offer a trade to the others.</p>
      <p><b>Board:</b> pinch or use ＋ − to zoom, drag to move around, ⤢ to see it all.</p></div>`.replace(' · ', ', ').replace(' · ', ', ').replace(' · ', ', '));
  }
}
