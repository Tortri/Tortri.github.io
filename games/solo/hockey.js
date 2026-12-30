// Table Hockey — air hockey on one phone. Two players hold the phone between them and each drags the
// paddle on their own half (multi-touch), or play the bottom paddle against a bot. Runs offline.
const PREFS = 'solo_hockey';
const load = () => { try { return JSON.parse(localStorage.getItem(PREFS)) || {}; } catch { return {}; } };
const save = v => { try { localStorage.setItem(PREFS, JSON.stringify(v)); } catch { /* full */ } };

// table in its own units: 100 wide, 170 long; the bottom player is Blue, the top player Red
const W = 100, H = 170, GOAL = 34, PR = 7.6, KR = 4.4, MAXV = 330;
const BOT = { easy: { speed: 115, jitter: 12, aggro: 0.55 }, normal: { speed: 205, jitter: 5, aggro: 0.8 }, hard: { speed: 320, jitter: 1.5, aggro: 1 } };
const COL = { blue: '#3FA9F5', blueD: '#1D6FC2', red: '#FF5A4E', redD: '#C7362C', ink: '#2B2840' };

export function mount(root, kit) {
  const { sound, fx, esc } = kit;
  let prefs = { mode: 'two', level: 'normal', to: 7, ...load() };
  let raf = 0, game = null, gone = false;

  // ---------------------------------------------------------------- menu
  function menu() {
    cancelAnimationFrame(raf); game = null;
    root.innerHTML = `<div class="solo hk-menu">
      <div class="hk-hero">🏒</div>
      <h2>Table Hockey</h2>
      <p class="muted">Drag your paddle and knock the puck into the other goal.</p>
      <div class="card hk-opts">
        <div class="hk-row"><span>Players</span><div class="seg" data-k="mode"><button data-v="two">👥 Two on one phone</button><button data-v="bot">🤖 Against a bot</button></div></div>
        <div class="hk-row" data-botrow><span>Bot</span><div class="seg" data-k="level"><button data-v="easy">Easy</button><button data-v="normal">Normal</button><button data-v="hard">Hard</button></div></div>
        <div class="hk-row"><span>First to</span><div class="seg" data-k="to"><button data-v="5">5</button><button data-v="7">7</button><button data-v="10">10</button></div></div>
      </div>
      <button class="btn primary big block" data-start>Start</button>
      <p class="dock-hint">Two players: put the phone flat on the table between you. Each of you drags the paddle on your own side.</p>
    </div>`;
    const draw = () => {
      root.querySelectorAll('.seg[data-k]').forEach(seg => seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(prefs[seg.dataset.k]) === b.dataset.v)));
      root.querySelector('[data-botrow]').hidden = prefs.mode !== 'bot';
    };
    draw();
    root.querySelector('.hk-opts').onclick = e => {
      const b = e.target.closest('[data-v]'); if (!b) return;
      const k = b.closest('[data-k]').dataset.k;
      prefs[k] = k === 'to' ? Number(b.dataset.v) : b.dataset.v;
      save(prefs); sound.play('tap'); draw();
    };
    root.querySelector('[data-start]').onclick = () => { sound.play('pop'); play(); };
  }

  // ---------------------------------------------------------------- the game
  function play() {
    root.innerHTML = `<div class="hk">
      <div class="hk-table"><canvas aria-label="Hockey table"></canvas>
        <button class="hk-pause" data-pause aria-label="Pause">⏸</button>
        <div class="hk-over hidden" data-over></div></div></div>`;
    const wrap = root.querySelector('.hk-table'), cv = root.querySelector('canvas'), cx = cv.getContext('2d');
    const over = root.querySelector('[data-over]');
    const g = game = {
      puck: { x: W / 2, y: H / 2, vx: 0, vy: 0 },
      pads: { blue: { x: W / 2, y: H - 22, vx: 0, vy: 0, tx: W / 2, ty: H - 22 }, red: { x: W / 2, y: 22, vx: 0, vy: 0, tx: W / 2, ty: 22 } },
      score: { blue: 0, red: 0 }, hold: 1.2, paused: false, done: false, trail: [], sparks: [], flash: 0, lastWall: 0, t: 0,
      bot: prefs.mode === 'bot' ? BOT[prefs.level] : null,
    };
    let scale = 1, last = performance.now();
    const pointers = new Map();

    function size() {
      const top = wrap.getBoundingClientRect().top;
      const availH = (window.visualViewport?.height || innerHeight) - top - 12;
      const w = Math.min(wrap.parentElement.clientWidth, availH * W / H);
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      cv.style.width = `${w}px`; cv.style.height = `${w * H / W}px`;
      cv.width = Math.round(w * dpr); cv.height = Math.round(w * H / W * dpr);
      scale = cv.width / W;
    }
    size();
    const onResize = () => size();
    addEventListener('resize', onResize);
    g.cleanup = () => removeEventListener('resize', onResize);

    // touch: each finger drives the paddle on the half where it went down
    const toTable = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };
    cv.addEventListener('pointerdown', e => {
      e.preventDefault();
      const p = toTable(e);
      const side = g.bot || p.y > H / 2 ? 'blue' : 'red';
      for (const [id, s] of pointers) if (s === side) pointers.delete(id);
      pointers.set(e.pointerId, side);
      try { cv.setPointerCapture(e.pointerId); } catch { /* old browsers */ }
      aim(side, p);
      if (g.paused && !g.done) resume();
    });
    cv.addEventListener('pointermove', e => { const side = pointers.get(e.pointerId); if (side) aim(side, toTable(e)); });
    const up = e => pointers.delete(e.pointerId);
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    function aim(side, p) {
      const pad = g.pads[side];
      pad.tx = clamp(p.x, PR, W - PR);
      pad.ty = side === 'blue' ? clamp(p.y - 6, H / 2 + PR, H - PR) : clamp(p.y + 6, PR, H / 2 - PR);   // a little above the finger so you can see it
    }
    root.querySelector('[data-pause]').onclick = () => { sound.play('tap'); g.paused ? resume() : pause(); };
    function pause() { if (g.done) return; g.paused = true; showOver(`<b>Paused</b><small>Tap to keep playing</small>`, false); }
    function resume() { g.paused = false; over.classList.add('hidden'); last = performance.now(); }
    g.onHide = () => { if (document.hidden) pause(); };
    document.addEventListener('visibilitychange', g.onHide);

    function showOver(html, buttons) {
      over.innerHTML = `<div class="hk-card">${html}${buttons ? '<div class="row"><button class="btn primary big" data-again>Play again</button><button class="btn big" data-menu>Menu</button></div>' : ''}</div>`;
      over.classList.remove('hidden');
      over.onclick = e => {
        if (e.target.closest('[data-again]')) { sound.play('pop'); stop(); play(); }
        else if (e.target.closest('[data-menu]')) { sound.play('tap'); stop(); menu(); }
        else if (!buttons) resume();
      };
    }
    function stop() { cancelAnimationFrame(raf); g.cleanup(); document.removeEventListener('visibilitychange', g.onHide); }
    g.stop = stop;

    // ---------------------------------------------------------------- physics
    function stepPad(pad, dt, maxSpeed) {
      const dx = pad.tx - pad.x, dy = pad.ty - pad.y, d = Math.hypot(dx, dy), m = maxSpeed * dt;
      const k = d > m ? m / d : 1;
      const nx = pad.x + dx * k, ny = pad.y + dy * k;
      pad.vx = (nx - pad.x) / dt; pad.vy = (ny - pad.y) / dt;
      pad.x = nx; pad.y = ny;
    }
    function botThink() {
      const b = g.bot, pad = g.pads.red, pk = g.puck;
      const jitter = (Math.sin(g.t * 2.3) + Math.sin(g.t * 3.7)) * b.jitter * 0.5;
      const mine = pk.y < H / 2;
      if (mine && (pk.vy > -40 || pk.y < pad.y + 25) && pk.y > pad.y - 4 && Math.random() < b.aggro + 0.2) {
        // get behind the puck and push it towards Blue's goal
        const gx = W / 2 + jitter, gy = H, dx = pk.x - gx, dy = pk.y - gy, d = Math.hypot(dx, dy) || 1;
        pad.tx = clamp(pk.x + dx / d * (PR + KR - 2), PR, W - PR);
        pad.ty = clamp(pk.y + dy / d * (PR + KR - 2), PR, H / 2 - PR);
      } else if (mine && pk.y < pad.y) {
        pad.tx = clamp(pk.x + (pk.x < W / 2 ? 9 : -9), PR, W - PR); pad.ty = clamp(pk.y - 12, PR, H / 2 - PR);   // puck behind it: get back
      } else {
        // defend: stand between the puck and the goal
        let x = pk.x;
        if (pk.vy < 0) { const t = (pk.y - 24) / -pk.vy; x = pk.x + pk.vx * Math.min(t, 1.2); x = Math.abs(((x % (2 * W)) + 2 * W) % (2 * W)); if (x > W) x = 2 * W - x; }
        pad.tx = clamp(W / 2 + (x - W / 2) * 0.6 + jitter, PR, W - PR);
        pad.ty = 20 + Math.min(14, Math.max(0, (H / 2 - pk.y) * 0.1));
      }
    }
    function hitPad(pad, side) {
      const pk = g.puck, dx = pk.x - pad.x, dy = pk.y - pad.y, d = Math.hypot(dx, dy), min = PR + KR;
      if (d >= min || d === 0) return;
      const nx = dx / d, ny = dy / d;
      pk.x = pad.x + nx * min; pk.y = pad.y + ny * min;
      const rvx = pk.vx - pad.vx, rvy = pk.vy - pad.vy, vn = rvx * nx + rvy * ny;
      if (vn < 0) {
        pk.vx -= 1.85 * vn * nx; pk.vy -= 1.85 * vn * ny;
        limit(pk);
        if (Math.hypot(rvx, rvy) > 40) { sound.play('pop'); spark(pk.x - nx * KR, pk.y - ny * KR, side === 'blue' ? COL.blue : COL.red); }
      }
    }
    function step(dt) {
      g.t += dt;
      if (g.bot) botThink();
      stepPad(g.pads.blue, dt, 1400);
      stepPad(g.pads.red, dt, g.bot ? g.bot.speed : 1400);
      if (g.hold > 0) { g.hold -= dt; return; }
      const pk = g.puck;
      pk.vx *= Math.exp(-0.32 * dt); pk.vy *= Math.exp(-0.32 * dt);
      pk.x += pk.vx * dt; pk.y += pk.vy * dt;
      hitPad(g.pads.blue, 'blue'); hitPad(g.pads.red, 'red');
      // side rails
      if (pk.x < KR) { pk.x = KR; pk.vx = Math.abs(pk.vx) * 0.9; wall(); }
      if (pk.x > W - KR) { pk.x = W - KR; pk.vx = -Math.abs(pk.vx) * 0.9; wall(); }
      const inMouth = Math.abs(pk.x - W / 2) < GOAL / 2;
      for (const [end, sign] of [[0, 1], [H, -1]]) {
        const dist = (pk.y - end) * sign;
        if (dist < KR && !inMouth) { pk.y = end + KR * sign; pk.vy = Math.abs(pk.vy) * 0.9 * sign; wall(); }
        // goal posts
        for (const px of [W / 2 - GOAL / 2, W / 2 + GOAL / 2]) {
          const dx = pk.x - px, dy = pk.y - end, d = Math.hypot(dx, dy);
          if (d < KR && d > 0) { const nx = dx / d, ny = dy / d, vn = pk.vx * nx + pk.vy * ny; pk.x = px + nx * KR; pk.y = end + ny * KR; if (vn < 0) { pk.vx -= 1.8 * vn * nx; pk.vy -= 1.8 * vn * ny; } wall(); }
        }
      }
      if (pk.y < -KR) goal('blue');
      else if (pk.y > H + KR) goal('red');
    }
    function wall() { if (g.t - g.lastWall > 0.08) { sound.play('tap'); g.lastWall = g.t; } }
    function goal(by) {
      g.score[by]++;
      sound.play('coin'); fx.haptic([60, 40, 60]);
      g.flash = 1; g.flashBy = by;
      const loser = by === 'blue' ? 'red' : 'blue';
      Object.assign(g.puck, { x: W / 2, y: loser === 'red' ? H / 2 - 22 : H / 2 + 22, vx: 0, vy: 0 });
      g.trail = [];
      g.hold = 1;
      if (g.score[by] >= prefs.to) {
        g.done = true;
        sound.play('win'); fx.confetti();
        const name = g.bot ? (by === 'blue' ? 'You win!' : 'The bot wins') : `${by === 'blue' ? 'Blue' : 'Red'} wins!`;
        setTimeout(() => !gone && game === g && showOver(`<b class="${by}">${esc(name)}</b><small>${g.score.blue} – ${g.score.red}</small>`, true), 700);
      }
    }
    function spark(x, y, color) { for (let k = 0; k < 8; k++) { const a = Math.random() * 6.28, v = 30 + Math.random() * 50; g.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.35, color }); } }

    // ---------------------------------------------------------------- drawing
    function render(dt) {
      const c = cx, s = scale;
      c.setTransform(s, 0, 0, s, 0, 0);
      c.fillStyle = '#EEF7FF'; c.fillRect(0, 0, W, H);
      // ice dots
      c.fillStyle = 'rgba(63,169,245,.12)';
      for (let y = 5; y < H; y += 8) for (let x = (y / 8) % 2 ? 5 : 9; x < W; x += 8) { c.beginPath(); c.arc(x, y, 0.45, 0, 6.28); c.fill(); }
      // lines
      c.lineWidth = 1.2; c.strokeStyle = COL.red;
      c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke();
      c.beginPath(); c.arc(W / 2, H / 2, 14, 0, 6.28); c.stroke();
      c.strokeStyle = COL.redD; c.globalAlpha = .5;
      c.beginPath(); c.arc(W / 2, 0, GOAL / 2 + 6, 0, Math.PI); c.stroke();
      c.strokeStyle = COL.blueD;
      c.beginPath(); c.arc(W / 2, H, GOAL / 2 + 6, Math.PI, 2 * Math.PI); c.stroke();
      c.globalAlpha = 1;
      // goals
      c.fillStyle = COL.ink;
      c.fillRect(W / 2 - GOAL / 2, -2, GOAL, 3.2); c.fillRect(W / 2 - GOAL / 2, H - 1.2, GOAL, 3.2);
      // scores (Red's is upside down so it reads from the top end)
      c.font = '700 22px "Lilita One", system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = 'rgba(63,169,245,.28)'; c.fillText(g.score.blue, W - 13, H / 2 + 16);
      c.save(); c.translate(W - 13, H / 2 - 16); c.rotate(Math.PI); c.fillStyle = 'rgba(255,90,78,.28)'; c.fillText(g.score.red, 0, 0); c.restore();
      if (g.flash > 0) {
        c.fillStyle = g.flashBy === 'blue' ? `rgba(63,169,245,${g.flash * 0.35})` : `rgba(255,90,78,${g.flash * 0.35})`;
        c.fillRect(0, 0, W, H);
        c.save(); c.translate(W / 2, g.flashBy === 'blue' ? H * 0.72 : H * 0.28); if (g.flashBy === 'red') c.rotate(Math.PI);
        c.fillStyle = `rgba(43,40,64,${Math.min(1, g.flash * 1.5)})`; c.font = '700 16px "Lilita One", system-ui'; c.fillText('GOAL!', 0, 0); c.restore();
        g.flash = Math.max(0, g.flash - dt * 1.1);
      }
      // trail
      const pk = g.puck;
      if (Math.hypot(pk.vx, pk.vy) > 120) g.trail.push({ x: pk.x, y: pk.y }); else g.trail.shift();
      if (g.trail.length > 8) g.trail.shift();
      g.trail.forEach((p, k) => { c.fillStyle = `rgba(43,40,64,${0.06 * (k + 1)})`; c.beginPath(); c.arc(p.x, p.y, KR * (0.5 + k / 16), 0, 6.28); c.fill(); });
      // sparks
      g.sparks = g.sparks.filter(p => (p.life -= dt) > 0);
      for (const p of g.sparks) { p.x += p.vx * dt; p.y += p.vy * dt; c.globalAlpha = p.life / 0.35; c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, 0.9, 0, 6.28); c.fill(); }
      c.globalAlpha = 1;
      // puck
      c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.arc(pk.x + 0.6, pk.y + 1, KR, 0, 6.28); c.fill();
      c.fillStyle = COL.ink; c.beginPath(); c.arc(pk.x, pk.y, KR, 0, 6.28); c.fill();
      c.strokeStyle = '#5A5578'; c.lineWidth = 0.8; c.beginPath(); c.arc(pk.x, pk.y, KR * 0.62, 0, 6.28); c.stroke();
      // paddles
      for (const [side, pad] of Object.entries(g.pads)) {
        const main = side === 'blue' ? COL.blue : COL.red, dark = side === 'blue' ? COL.blueD : COL.redD;
        c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.arc(pad.x + 0.8, pad.y + 1.3, PR, 0, 6.28); c.fill();
        c.fillStyle = main; c.strokeStyle = COL.ink; c.lineWidth = 1.1;
        c.beginPath(); c.arc(pad.x, pad.y, PR, 0, 6.28); c.fill(); c.stroke();
        c.fillStyle = dark; c.beginPath(); c.arc(pad.x, pad.y, PR * 0.55, 0, 6.28); c.fill();
        c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(pad.x - PR * 0.18, pad.y - PR * 0.22, PR * 0.22, 0, 6.28); c.fill();
      }
      if (g.hold > 0 && !g.done && g.score.blue + g.score.red === 0) {
        c.fillStyle = COL.ink; c.font = '700 13px "Lilita One", system-ui';
        c.fillText('Ready…', W / 2, H * 0.62);
        c.save(); c.translate(W / 2, H * 0.38); c.rotate(Math.PI); c.fillText('Ready…', 0, 0); c.restore();
      }
    }
    function frame(now) {
      if (gone || game !== g) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!g.paused && !g.done) { const n = Math.ceil(dt / (1 / 240)); for (let k = 0; k < n; k++) step(dt / n); }
      render(dt);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const limit = p => { const v = Math.hypot(p.vx, p.vy); if (v > MAXV) { p.vx *= MAXV / v; p.vy *= MAXV / v; } };

  menu();
  return { destroy() { gone = true; cancelAnimationFrame(raf); game?.stop?.(); } };
}
