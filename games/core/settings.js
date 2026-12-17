// Renders any game's settings list (from its rules.js) as a form. Supported types: 'choice', 'toggle'.
import { esc } from './fx.js';
import { sound } from './sound.js';

export function renderSettings(container, schema, values, { editable = true, onChange } = {}) {
  container.classList.add('settings');
  container.innerHTML = schema.map(s => {
    const v = values[s.key];
    if (s.type === 'toggle') {
      return `<div class="setting"><div class="label"><span>${esc(s.label)}</span>
        <button class="switch" role="switch" aria-checked="${!!v}" aria-label="${esc(s.label)}" data-key="${esc(s.key)}" ${editable ? '' : 'disabled'}></button></div>
        ${s.hint ? `<div class="hint">${esc(s.hint)}</div>` : ''}</div>`;
    }
    return `<div class="setting"><div class="label"><span>${esc(s.label)}</span></div>
      <div class="seg" role="group" aria-label="${esc(s.label)}">${s.options.map((o, i) =>
        `<button aria-pressed="${o.value === v}" data-key="${esc(s.key)}" data-i="${i}" ${editable ? '' : 'disabled'}>${esc(o.label)}</button>`).join('')}</div>
      ${s.hint ? `<div class="hint">${esc(s.hint)}</div>` : ''}</div>`;
  }).join('');
  if (!editable) return;
  container.onclick = e => {
    const b = e.target.closest('button[data-key]');
    if (!b) return;
    const def = schema.find(s => s.key === b.dataset.key);
    let value;
    if (def.type === 'toggle') { value = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', value); }
    else {
      value = def.options[Number(b.dataset.i)].value;
      b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    }
    sound.play('tap');
    onChange?.(def.key, value);
  };
}

// A − n + stepper. Returns the element; onChange(newValue).
export function stepper(value, min, max, onChange, { editable = true } = {}) {
  const el = document.createElement('div');
  el.className = 'stepper';
  const draw = () => { el.innerHTML = `<button aria-label="Fewer" ${!editable || value <= min ? 'disabled' : ''}>−</button><span>${value}</span><button aria-label="More" ${!editable || value >= max ? 'disabled' : ''}>+</button>`; };
  draw();
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    value += b.textContent === '+' ? 1 : -1;
    sound.play('tap'); draw(); onChange(value);
  };
  return el;
}
