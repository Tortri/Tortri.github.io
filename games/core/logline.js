// The latest log line of a game, shown under the header. New lines step through one by one,
// and tapping it opens the whole log. Used by online rooms and pass-and-play games.
import { sound } from './sound.js';
import { sheet, esc } from './fx.js';

export const LOGLINE_HTML = '<button class="logline hidden" data-logline aria-label="Latest move. Tap to see the whole game log"><span class="ll-ic" aria-hidden="true">📜</span><span class="ll-txt" aria-live="polite"></span></button>';

function fresh(prev, next) {
  if (!prev) return next.slice(-1);
  for (let d = 0; d <= prev.length; d++) {                // logs get trimmed at the front, so find the overlap
    const tail = prev.slice(d);
    if (tail.length <= next.length && tail.every((l, i) => l === next[i])) return next.slice(tail.length);
  }
  return next.slice(-1);
}

export function logLine(el, getLog) {
  const txt = el.querySelector('.ll-txt');
  let seen = null, timer = 0;
  el.onclick = () => {
    const log = getLog() || [];
    sound.play('tap');
    sheet(`<h2>Game log</h2><div class="log">${log.slice().reverse().map(l => `<p>${esc(l)}</p>`).join('') || '<p class="muted">Nothing yet.</p>'}</div>`);
  };
  return {
    reserve() { el.classList.remove('hidden'); },
    reset() { el.classList.add('hidden'); txt.textContent = ''; seen = null; clearTimeout(timer); },
    show(state, { instant = false } = {}) {
      const log = Array.isArray(state?.log) ? state.log : null;
      el.classList.toggle('hidden', !log);
      if (!log) return;
      const lines = fresh(seen, log).slice(-3);
      seen = log.slice();
      clearTimeout(timer);
      if (!lines.length) { if (!txt.textContent && log.length) txt.textContent = log[log.length - 1]; return; }
      const step = i => {
        txt.textContent = lines[i];
        if (!instant) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
        if (i + 1 < lines.length) timer = setTimeout(() => step(i + 1), 1100);
      };
      step(instant ? lines.length - 1 : 0);
    },
  };
}
