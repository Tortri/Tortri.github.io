// Playing cards for any card game: faces for French and Spanish decks, backs, and flying-card animation.
//   card('12h')                → HTML for the queen of hearts
//   card(null)                 → a face-down card
//   await flyCard(fromEl, toEl, card('5O'))  → animates a card between two elements
import { rankOf, suitOf, isJoker } from '../shared/cards.js';

const FR = { s: '♠', h: '♥', d: '♦', c: '♣' };
const FR_RANK = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' };
const FR_FACE = { 11: '💂', 12: '👸', 13: '🤴' };
const ES_FACE = { 10: '🧒', 11: '🐴', 12: '🤴' };
const ES_NAME = { O: 'oros', C: 'copas', E: 'espadas', B: 'bastos' };

// Spanish suit icons (simple cartoon SVGs).
const SVG = {
  O: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#FFC43D" stroke="#1A1446" stroke-width="2"/><circle cx="12" cy="12" r="4.6" fill="none" stroke="#1A1446" stroke-width="1.6"/><circle cx="12" cy="12" r="1.4" fill="#1A1446"/></svg>',
  C: '<svg viewBox="0 0 24 24"><path d="M4.5 3.5h15c0 5.5-3 8.8-7.5 8.8S4.5 9 4.5 3.5z" fill="#FF5A4E" stroke="#1A1446" stroke-width="2" stroke-linejoin="round"/><rect x="10.8" y="12" width="2.4" height="5.5" fill="#FFC43D" stroke="#1A1446" stroke-width="1.5"/><rect x="6.5" y="17.4" width="11" height="3.6" rx="1.8" fill="#FF5A4E" stroke="#1A1446" stroke-width="2"/></svg>',
  E: '<svg viewBox="0 0 24 24"><path d="M12 1.5l2.2 3.2v10.5h-4.4V4.7z" fill="#4CC9F0" stroke="#1A1446" stroke-width="1.8" stroke-linejoin="round"/><rect x="6.5" y="15" width="11" height="2.8" rx="1.4" fill="#FFC43D" stroke="#1A1446" stroke-width="1.6"/><rect x="10.9" y="17.6" width="2.2" height="3.6" fill="#A0613A" stroke="#1A1446" stroke-width="1.3"/><circle cx="12" cy="22" r="1.4" fill="#FFC43D" stroke="#1A1446" stroke-width="1.2"/></svg>',
  B: '<svg viewBox="0 0 24 24"><path d="M9.5 2.5c2.6-1.2 5.6.2 6.2 2.8l-1.8 14.6c-.3 2.2-4.2 2.2-4.4 0L7.9 6.2c-.2-1.6.3-3 1.6-3.7z" fill="#26C467" stroke="#1A1446" stroke-width="2" stroke-linejoin="round"/><circle cx="11.6" cy="8" r="1.1" fill="#1A1446"/><circle cx="12.4" cy="12.6" r="1" fill="#1A1446"/></svg>',
};

export function cardLabel(c) {
  if (!c) return 'face-down card';
  if (isJoker(c)) return 'joker';
  const s = suitOf(c), r = rankOf(c);
  if (FR[s]) return `${({ 1: 'ace', 11: 'jack', 12: 'queen', 13: 'king' })[r] || r} of ${({ s: 'spades', h: 'hearts', d: 'diamonds', c: 'clubs' })[s]}`;
  return `${({ 1: 'as', 10: 'sota', 11: 'caballo', 12: 'rey' })[r] || r} de ${ES_NAME[s]}`;
}

export function card(c, { cls = '', attrs = '' } = {}) {
  if (!c) return `<div class="pc back ${cls}" ${attrs} aria-label="face-down card"><span class="pc-back-art"></span></div>`;
  const label = cardLabel(c);
  if (isJoker(c)) {
    return `<div class="pc joker ${cls}" data-c="${c}" ${attrs} aria-label="${label}"><span class="pc-corner"><b>★</b></span><span class="pc-mid">🃏</span><span class="pc-corner br"><b>★</b></span></div>`;
  }
  const s = suitOf(c), r = rankOf(c);
  if (FR[s]) {
    const red = s === 'h' || s === 'd';
    const rk = FR_RANK[r] || r;
    const mid = FR_FACE[r] ? `<span class="pc-face">${FR_FACE[r]}</span><span class="pc-mini">${FR[s]}</span>` : `<span class="pc-pip">${FR[s]}</span>`;
    return `<div class="pc ${red ? 'red' : ''} ${cls}" data-c="${c}" ${attrs} aria-label="${label}"><span class="pc-corner"><b>${rk}</b><i>${FR[s]}</i></span><span class="pc-mid">${mid}</span><span class="pc-corner br"><b>${rk}</b><i>${FR[s]}</i></span></div>`;
  }
  const icon = SVG[s];
  const mid = ES_FACE[r] ? `<span class="pc-face">${ES_FACE[r]}</span><span class="pc-mini es">${icon}</span>` : `<span class="pc-pip es">${icon}</span>`;
  return `<div class="pc es-${s} ${cls}" data-c="${c}" ${attrs} aria-label="${label}"><span class="pc-corner"><b>${r}</b><i class="es">${icon}</i></span><span class="pc-mid">${mid}</span><span class="pc-corner br"><b>${r}</b><i class="es">${icon}</i></span></div>`;
}

// Fly a card from one element to another (fixed-position clone). Resolves when it lands.
export function flyCard(from, to, html, { duration = 420, delay = 0, rotate = 0 } = {}) {
  if (!from || !to || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  if (!a.width || !b.width) return Promise.resolve();
  const wrap = document.createElement('div');
  wrap.className = 'pc-fly';
  wrap.innerHTML = html;
  const w = Math.min(64, b.width || 56);
  wrap.style.cssText = `left:${a.left + a.width / 2 - w / 2}px;top:${a.top + a.height / 2 - w * 0.7}px;--cw:${w}px`;
  document.body.append(wrap);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = wrap.animate([
    { transform: 'translate(0,0) scale(.85) rotate(0deg)', opacity: 0.9 },
    { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 30}px) scale(1.12) rotate(${rotate / 2}deg)`, opacity: 1, offset: 0.5 },
    { transform: `translate(${dx}px,${dy}px) scale(1) rotate(${rotate}deg)`, opacity: 1 },
  ], { duration, delay, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'both' });
  return anim.finished.then(() => wrap.remove(), () => wrap.remove());
}
