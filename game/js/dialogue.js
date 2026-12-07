// Dialogue bar: one job — show lines one at a time, with a typewriter.
// Bram and Pip remember the player's flags, so their lines change as the
// night goes on. Clicking the bar (or pressing Enter/Space) advances.

import { flag, state } from './state.js';
import { sfx } from './audio.js';

let queue = [];
let current = null;
let typingTimer = null;
let instant = false; // screenshots: show the whole line at once
let onDone = null;

export function setInstantMode(value) {
  instant = !!value;
}

function els() {
  return {
    box: document.getElementById('dialogue'),
    speaker: document.getElementById('speaker'),
    line: document.getElementById('line'),
    status: document.getElementById('status'),
  };
}

export function isTalking() {
  return queue.length > 0 || current !== null;
}

/** Say a list of {who, text} lines, then call done() (optional). */
export function say(lines, done) {
  queue = [...lines];
  onDone = typeof done === 'function' ? done : null;
  showNext();
}

function showNext() {
  const { box, speaker, line, status } = els();
  if (queue.length === 0) {
    current = null;
    box.classList.add('hidden');
    const cb = onDone;
    onDone = null;
    if (cb) cb();
    return;
  }
  current = queue.shift();
  box.classList.remove('hidden');
  speaker.textContent = current.who;
  status.textContent = `${current.who}: ${current.text}`;
  if (typingTimer) clearInterval(typingTimer);
  if (instant) {
    line.textContent = current.text;
    return;
  }
  line.textContent = '';
  let i = 0;
  const text = current.text;
  typingTimer = setInterval(() => {
    i += 2;
    line.textContent = text.slice(0, i);
    if (i >= text.length) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }, 18);
  sfx.talk();
}

/** Advance: finish typing, or move to the next line. */
export function advance() {
  const { line } = els();
  if (!current) return;
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
    line.textContent = current.text;
    return;
  }
  showNext();
}

export function hideDialogue() {
  if (typingTimer) clearInterval(typingTimer);
  typingTimer = null;
  queue = [];
  current = null;
  onDone = null;
  els().box.classList.add('hidden');
}

// ---- NPC memory: what Bram and Pip say depends on what you have done. ----

export function bramLines() {
  if (flag('lampLit')) {
    return [
      { who: 'Old Bram', text: 'There she burns! Look at her, Wren — the whole sea can see us now. You did what I could not tonight.' },
      { who: 'Old Bram', text: 'Your grandmother kept this light for forty years. Tonight, it is yours.' },
    ];
  }
  if (flag('doorUnlocked')) {
    return [
      { who: 'Old Bram', text: 'You are inside the tower, then. Mind the lens — it has not been cleaned since the spring gales. A dirty lens swallows half the light.' },
      { who: 'Old Bram', text: 'Oil the lamp, raise the wick with the crank, and only then strike your match. A lamp lit in the wrong order is a lamp wasted.' },
    ];
  }
  if (flag('drawerOpen')) {
    return [
      { who: 'Old Bram', text: 'The brass key! Yes — the tower door takes it. Go on, the ship will not wait for my leg to heal.' },
    ];
  }
  if (flag('drawerOiled')) {
    return [
      { who: 'Old Bram', text: 'The drawer moves now? Pull it open, quick. What my father kept in there is yours to use tonight.' },
    ];
  }
  if (flag('metBram')) {
    return [
      { who: 'Old Bram', text: 'The tower key is in my desk drawer, but the drawer has stuck fast these ten years. Oil would free it — you have the oil can, do you not?' },
      { who: 'Old Bram', text: 'And take the matches from the mantel, and the cloth from its hook. The lens will need both a clean and a flame.' },
    ];
  }
  return [
    { who: 'Old Bram', text: 'Wren! Thank the sea you are awake. The great lamp is dark and there is a ship out there, feeling its way toward our rocks.' },
    { who: 'Old Bram', text: 'My leg will not carry me up the tower tonight. It has to be you. The oil can, the matches — gather what the lamp needs, and go.' },
  ];
}

export function pipLines() {
  if (flag('lampLit')) {
    return [{ who: 'Pip the cat', text: 'Pip winds around your ankles, purring loud enough to drown the storm. The light is back, and so is his favourite warm spot by the lamp.' }];
  }
  if (flag('gullFed')) {
    return [{ who: 'Pip the cat', text: 'Pip watches the gull with narrowed eyes, then looks at you — a slow blink that means, in cat, well done.' }];
  }
  if (flag('metPip')) {
    return [{ who: 'Pip the cat', text: 'Pip kneads the rug and mews at the window. Something white is circling the tower out there — a gull, out in this weather. Odd.' }];
  }
  return [{ who: 'Pip the cat', text: 'Pip the cat is curled by the fire, one ear on the storm. He opens one green eye at you, unimpressed, and goes back to sleep.' }];
}

export function narrator(text) {
  say([{ who: 'Wren', text }]);
}
