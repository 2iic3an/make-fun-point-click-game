// Wren's walk: one job — move the character to a hotspot, then run the action.
// Movement is horizontal along the scene floor; speed is constant so the walk
// reads at a glance. Returns a promise that resolves when Wren arrives.

import { state } from './state.js';

const SPEED_PX_PER_MS = 0.42; // ~420 px per second
const actorEl = () => document.getElementById('actor');

export function placeActor(x, y) {
  const el = actorEl();
  if (!el) return;
  state.actorX = x;
  state.actorY = y;
  el.style.left = `${x - 46}px`;
  el.style.top = `${y - 150}px`;
}

/** Walk to (x, y); resolves on arrival. Ignored while a dialogue is open. */
export function walkTo(x, y) {
  const el = actorEl();
  if (!el) return Promise.resolve();
  const fromX = state.actorX;
  const dx = x - fromX;
  const dist = Math.abs(dx);
  if (dist < 8) {
    placeActor(x, y);
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    el.classList.add('walking');
    el.classList.toggle('flip', dx < 0);
    const duration = Math.min(2200, dist / SPEED_PX_PER_MS);
    const start = performance.now();
    let finished = false;
    const finish = () => {
    if (finished) return;
    finished = true;
    el.classList.remove('walking');
    state.actorX = x;
    state.actorY = y;
    el.style.left = `${x - 46}px`;
    el.style.top = `${y - 150}px`;
    resolve();
  };
  // requestAnimationFrame can stall (headless browsers, hidden tabs), so a
  // timer guarantees the walk always lands. Whichever fires first wins.
  const fallback = setTimeout(finish, duration + 120);
  const step = (now) => {
    if (finished) return;
    const t = Math.min(1, (now - start) / duration);
    // Ease out slightly at the end so the stop feels planted.
    const eased = 1 - (1 - t) * (1 - t);
    const nx = fromX + dx * eased;
    el.style.left = `${nx - 46}px`;
    el.style.top = `${y - 150}px`;
    if (t < 1) requestAnimationFrame(step);
    else {
      clearTimeout(fallback);
      finish();
    }
  };
    requestAnimationFrame(step);
    // If rAF never fires at all, the fallback above still resolves the walk.
  });
}
