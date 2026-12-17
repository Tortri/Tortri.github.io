// Visual effects and small UI helpers shared by every game: toasts, banners, floating numbers,
// confetti, haptics, bottom sheets, money formatting and HTML escaping.

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const money = n => (n < 0 ? '−$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
export const sleep = ms => new Promise(r => setTimeout(r, ms));

let toastBox;
export function toast(text, kind = '') {
  if (!toastBox) { toastBox = document.createElement('div'); toastBox.id = 'toasts'; document.body.append(toastBox); }
  const t = document.createElement('div');
  t.className = `toast ${kind}`;
  t.textContent = text;
  toastBox.append(t);
  while (toastBox.children.length > 3) toastBox.firstChild.remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 250); }, kind === 'bad' ? 3200 : 2600);
}

export function banner(text, { color } = {}) {
  const b = document.createElement('div');
  b.className = 'banner';
  b.textContent = text;
  if (color) b.style.color = color;
  document.body.append(b);
  setTimeout(() => b.remove(), 1450);
}

export function floatAt(el, text, kind = 'plus') {
  if (!el || !el.getBoundingClientRect) return;
  const r = el.getBoundingClientRect();
  if (!r.width) return;
  const f = document.createElement('div');
  f.className = `floater ${kind}`;
  f.textContent = text;
  f.style.left = `${r.left + r.width / 2}px`;
  f.style.top = `${r.top + r.height * 0.2}px`;
  document.body.append(f);
  setTimeout(() => f.remove(), kind === 'emoji' ? 1650 : 1150);
}

export function haptic(ms = 12) { try { navigator.vibrate?.(ms); } catch { /* unsupported */ } }

export function shake(el) {
  if (!el) return;
  el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
}

export function confetti({ duration = 2600, colors = ['#FFC43D', '#FF5A4E', '#2ED3A0', '#4CC9F0', '#FF7AC6', '#8B5CF6'] } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas');
  c.className = 'confetti';
  const dpr = Math.min(2, devicePixelRatio || 1);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  document.body.append(c);
  const g = c.getContext('2d');
  g.scale(dpr, dpr);
  const parts = Array.from({ length: 140 }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 80, y: innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 13, vy: -Math.random() * 13 - 4,
    w: 7 + Math.random() * 7, h: 4 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
    col: colors[Math.floor(Math.random() * colors.length)],
  }));
  const start = performance.now();
  (function frame(now) {
    const t = now - start;
    g.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of parts) {
      p.vy += 0.32; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r);
      g.globalAlpha = Math.max(0, 1 - t / duration);
      g.fillStyle = p.col; g.strokeStyle = '#1A1446'; g.lineWidth = 1.5;
      g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
      g.restore();
    }
    if (t < duration) requestAnimationFrame(frame); else c.remove();
  })(start);
}

// Bottom sheet. Returns { el, body, close }. content: HTML string or element.
export function sheet(content, { onClose } = {}) {
  const back = document.createElement('div');
  back.className = 'sheet-back';
  const s = document.createElement('div');
  s.className = 'sheet';
  s.setAttribute('role', 'dialog');
  s.innerHTML = '<div class="grab"></div><div class="sheet-body"></div>';
  const body = s.querySelector('.sheet-body');
  if (typeof content === 'string') body.innerHTML = content; else if (content) body.append(content);
  document.body.append(back, s);
  requestAnimationFrame(() => { back.classList.add('open'); s.classList.add('open'); });
  let closed = false;
  const close = () => {
    if (closed) return; closed = true;
    back.classList.remove('open'); s.classList.remove('open');
    setTimeout(() => { back.remove(); s.remove(); }, 260);
    removeEventListener('keydown', onKey);
    onClose?.();
  };
  const onKey = e => { if (e.key === 'Escape') close(); };
  addEventListener('keydown', onKey);
  back.addEventListener('click', close);
  // drag the grab handle down to close
  let y0 = null;
  s.addEventListener('touchstart', e => { if (s.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
  s.addEventListener('touchmove', e => {
    if (y0 === null) return;
    const dy = e.touches[0].clientY - y0;
    if (dy > 0) { s.style.transition = 'none'; s.style.transform = `translate(-50%, ${dy}px)`; }
  }, { passive: true });
  s.addEventListener('touchend', e => {
    if (y0 === null) return;
    const dy = e.changedTouches[0].clientY - y0; y0 = null;
    s.style.transition = ''; s.style.transform = '';
    if (dy > 110) close();
  });
  return { el: s, body, close };
}

export function confirmSheet(title, text, { yes = 'Yes', no = 'Cancel', danger = false } = {}) {
  return new Promise(resolve => {
    let answered = false;
    const sh = sheet(`<h2>${esc(title)}</h2><p class="muted" style="margin:0 0 18px">${esc(text)}</p>
      <div class="row"><button class="btn" data-no>${esc(no)}</button><button class="btn ${danger ? 'danger' : 'primary'}" data-yes>${esc(yes)}</button></div>`,
      { onClose: () => { if (!answered) resolve(false); } });
    sh.body.querySelector('[data-yes]').onclick = () => { answered = true; resolve(true); sh.close(); };
    sh.body.querySelector('[data-no]').onclick = () => { answered = true; resolve(false); sh.close(); };
  });
}
