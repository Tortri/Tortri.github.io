// Reusable 3D dice. Any game can use it:
//   const dice = new Dice(container, { count: 2, size: 46 });
//   await dice.roll([3, 5]);   // tumbles, lands on 3 and 5, resolves when settled
//   dice.set([3, 5]);          // shows values without animation
import { sound } from './sound.js';

const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
// Rotation of the cube that brings each face to the front.
const FRONT = { 1: [0, 0], 6: [0, 180], 2: [0, -90], 5: [0, 90], 3: [-90, 0], 4: [90, 0] };

function face(n) {
  const pips = PIPS[n].map(p => `<i style="grid-area:${Math.ceil(p / 3)}/${((p - 1) % 3) + 1}"></i>`).join('');
  return `<div class="face f${n}">${pips}</div>`;
}

export class Dice {
  constructor(el, { count = 2, size = 44 } = {}) {
    this.el = el;
    el.classList.add('dice');
    el.innerHTML = Array.from({ length: count }, () => `<div class="die" style="--s:${size}px">${[1, 2, 3, 4, 5, 6].map(face).join('')}</div>`).join('');
    this.dice = [...el.querySelectorAll('.die')];
    this.rot = this.dice.map(() => [0, 0]);
    this.set(Array(count).fill(1), true);
  }

  set(values, idle = false) {
    this.dice.forEach((d, i) => {
      const [x, y] = FRONT[values[i] || 1];
      this.rot[i] = [x, y];
      d.style.transition = 'none';
      d.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
      d.classList.toggle('idle', idle);
    });
  }

  // Wobble while waiting for the server's result, so a tap feels instant.
  wiggle(on = true) { this.dice.forEach(d => { d.classList.toggle('wiggle', on); d.classList.remove('idle'); }); }

  roll(values, { duration = 720, silent = false } = {}) {
    this.wiggle(false);
    if (!silent) sound.play('dice');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.dice.forEach((d, i) => {
      const [fx, fy] = FRONT[values[i]];
      const [cx, cy] = this.rot[i];
      const spinsX = 2 + Math.floor(Math.random() * 2), spinsY = 1 + Math.floor(Math.random() * 2);
      const x = Math.ceil(cx / 360) * 360 + spinsX * 360 * (i % 2 ? -1 : 1) + fx;
      const y = Math.ceil(cy / 360) * 360 + spinsY * 360 + fy;
      this.rot[i] = [x, y];
      d.classList.remove('idle');
      d.style.transition = reduce ? 'none' : `transform ${duration}ms cubic-bezier(.15,.75,.25,1.05)`;
      d.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
      if (!reduce) d.animate([{ translate: '0 0' }, { translate: '0 -26px', offset: 0.3 }, { translate: '0 0', offset: 0.65 }, { translate: '0 -6px', offset: 0.82 }, { translate: '0 0' }],
        { duration, easing: 'ease-out', delay: i * 40 });
    });
    return new Promise(res => setTimeout(() => { if (!silent) sound.play('land'); res(); }, reduce ? 50 : duration + 40));
  }
}
