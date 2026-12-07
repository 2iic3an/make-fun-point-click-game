// Bootstrap: one job — wire the stage together and run the night.
// Renders scenes and hotspots, walks Wren to what you click, keeps the
// objective honest, and hosts the title, help and ending screens.
// Also: `?shot=start|play|lamp|end` jumps to a screenshot state, and
// `?selftest=1` plays the whole game through its real handlers and reports
// PASS/FAIL in the document title (used for headless verification).

import { state, resetState, flag, setFlag, ITEMS } from './state.js';
import { getScene } from './scenes.js';
import { say, advance, isTalking, hideDialogue, setInstantMode, bramLines } from './dialogue.js';
import { renderInventory, toggleSelect, clearSelection, selectByIndex, initInventory } from './inventory.js';
import { sfx, startRain, stopRain, setMuted, isMuted } from './audio.js';
import { walkTo, placeActor } from './walk.js';
import { applyShot } from './shots.js';

const $ = (id) => document.getElementById(id);
const errors = [];
window.addEventListener('error', (e) => errors.push(String(e.message || e.error)));

let busy = false;
let toastTimer = null;

// ---------- scaling: the 1280x800 stage fits any window ----------
function fitStage() {
  const stage = $('stage');
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
  stage.style.transform = `scale(${scale})`;
  stage.style.marginLeft = `${(window.innerWidth - 1280 * scale) / 2}px`;
}
window.addEventListener('resize', fitStage);

// ---------- toast ----------
function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

// ---------- objective ----------
function updateObjective() {
  let text = state.objective;
  if (flag('lampLit')) text = 'The light is back — the ship is safe.';
  else if (flag('doorUnlocked')) text = 'Tend the lamp: clean lens, fit wick, oil, crank, match.';
  else if (flag('keyTaken')) text = 'Unlock the tower door with the brass key.';
  else if (flag('drawerOiled')) text = 'Open the desk drawer.';
  else if (state.inventory.length > 0) text = 'Find the tower key — the desk drawer is stuck fast.';
  $('objective').textContent = text;
}

// ---------- scene rendering ----------
function renderScene() {
  const scene = getScene(state.scene);
  $('scene').innerHTML = scene.art();
  $('stage').classList.toggle('no-rain', !scene.rain);
  document.title = `The Last Light of Gull Rock — ${scene.name}`;
  renderHotspots(scene);
  placeActor(state.actorX, state.actorY);
  updateObjective();
}

function renderHotspots(scene) {
  const layer = $('hotspots');
  layer.innerHTML = '';
  const tooltip = $('tooltip');
  for (const h of scene.hotspots) {
    const el = document.createElement('div');
    el.className = 'hotspot';
    el.dataset.hotspot = h.id;
    el.style.left = `${h.x}px`;
    el.style.top = `${h.y}px`;
    el.style.width = `${h.w}px`;
    el.style.height = `${h.h}px`;
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', h.label);
    el.addEventListener('mouseenter', () => {
      tooltip.textContent = h.label + (state.selected ? ` — use ${ITEMS[state.selected].name}` : '');
      tooltip.style.left = `${h.x + h.w / 2}px`;
      tooltip.style.top = `${h.y}px`;
      tooltip.style.display = 'block';
    });
    el.addEventListener('mouseleave', () => { tooltip.style.display = 'none'; });
    el.addEventListener('focus', () => {
      el.classList.add('kb-focus');
      tooltip.textContent = h.label + (state.selected ? ` — use ${ITEMS[state.selected].name}` : '');
      tooltip.style.left = `${h.x + h.w / 2}px`;
      tooltip.style.top = `${h.y}px`;
      tooltip.style.display = 'block';
    });
    el.addEventListener('blur', () => {
      el.classList.remove('kb-focus');
      tooltip.style.display = 'none';
    });
    el.addEventListener('click', () => useHotspot(h));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); useHotspot(h); }
    });
    layer.appendChild(el);
  }
}

// ---------- the game controller passed to scenes ----------
const G = {
  toast,
  renderInventory,
  renderScene,
  clearSelection,
  selected: () => state.selected,
  setFlag,
  flag,
  goScene(id, opts = {}) {
    if (state.scene === id && !opts.silent) return;
    state.scene = id;
    const scene = getScene(id);
    state.actorX = scene.actorStart.x;
    state.actorY = scene.actorStart.y;
    hideDialogue();
    renderScene();
  },
  placeActorAt(x, y) {
    placeActor(x, y);
  },
  endGame(opts = {}) {
    setFlag('ended');
    sfx.fanfare();
    const secs = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    const rating = secs < 180 ? 'Master Keeper' : secs < 360 ? 'True Keeper' : 'Keeper of the Light';
    $('endTitle').textContent = 'The light is back.';
    $('endStory').textContent =
      'The beam sweeps the sea, gold and steady, and the ship turns toward it, safe. ' +
      'In the cottage below, Old Bram laughs for the first time in years, and Pip purrs by the fire. ' +
      'The night is yours, Wren — and so is the light.';
    $('endStats').textContent =
      `Finished in ${mins > 0 ? `${mins}m ` : ''}${rem}s · ${state.moves} moves · Rank: ${rating}`;
    $('endScreen').classList.remove('hidden');
    updateObjective();
    if (!opts.silent) stopRain();
  },
};

// ---------- hotspot use: walk first, then act ----------
async function useHotspot(h) {
  if (busy) return;
  if (isTalking()) { advance(); return; }
  if (flag('ended')) return;
  busy = true;
  state.moves += 1;
  const scene = getScene(state.scene);
  $('tooltip').style.display = 'none';
  sfx.click();
  try {
    await walkTo(h.tx, scene.floorY);
    h.use(G);
  } finally {
    busy = false;
    updateObjective();
  }
}

// ---------- title / help / ending ----------
function beginNight() {
  $('titleScreen').classList.add('hidden');
  startRain();
  setFlag('metBram');
  say(bramLines());
}

function restartNight() {
  resetState();
  hideDialogue();
  $('endScreen').classList.add('hidden');
  $('helpScreen').classList.add('hidden');
  $('titleScreen').classList.remove('hidden');
  clearSelection();
  renderInventory();
  state.scene = 'cottage';
  const scene = getScene('cottage');
  state.actorX = scene.actorStart.x;
  state.actorY = scene.actorStart.y;
  renderScene();
  startRain();
}

// ---------- self-test: play the whole game through the real handlers ----------
async function selfTest() {
  const log = [];
  const step = (name, ok, extra = '') => log.push(`${ok ? 'OK  ' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const clickHotspot = async (id) => {
    const el = document.querySelector(`[data-hotspot="${id}"]`);
    if (!el) return false;
    el.click();
    await sleep(2600); // walk + action settle (virtual time fast-forwards this)
    await drainDialogue(); // pickups narrate a line; clear it before the next click
    return true;
  };
  const drainDialogue = async () => {
    for (let i = 0; i < 12 && isTalking(); i++) { advance(); await sleep(60); }
  };
  const holdItem = (id) => {
    const slot = [...document.querySelectorAll('.inv-slot')].find((s) => s.getAttribute('aria-label')?.startsWith(ITEMS[id].name));
    if (slot) slot.click();
    return state.selected === id;
  };
  try {
    setInstantMode(true);
    $('titleScreen').classList.add('hidden');
    step('title hidden', $('titleScreen').classList.contains('hidden'));
    // Cottage: collect oil, matches, cloth.
    await clickHotspot('oilcan');
    step('take oil can', state.inventory.includes('oil'));
    await clickHotspot('matches');
    step('take matches', state.inventory.includes('matches'));
    await clickHotspot('cloth');
    step('take cloth', state.inventory.includes('cloth'));
    // Talk to Bram.
    await clickHotspot('bram');
    await drainDialogue();
    step('Bram remembers meeting', flag('metBram') && !isTalking());
    // Oil the drawer, take the key.
    if (!holdItem('oil')) step('hold oil can', false);
    await clickHotspot('drawer');
    await drainDialogue();
    step('drawer oiled + key taken', flag('drawerOiled') && state.inventory.includes('key'));
    // Out to the cliff.
    await clickHotspot('door');
    await sleep(1200);
    step('reach cliff path', state.scene === 'cliff');
    // Wave the cloth at the gull for the wick.
    if (!holdItem('cloth')) step('hold cloth', false);
    await clickHotspot('gull');
    await drainDialogue();
    step('gull drops wick', state.inventory.includes('wick'));
    // Unlock the tower.
    if (!holdItem('key')) step('hold key', false);
    await clickHotspot('towerdoor');
    await drainDialogue();
    await sleep(1200);
    step('tower unlocked, lamp room reached', flag('doorUnlocked') && state.scene === 'lamp');
    // Lamp room: clean lens, fit wick, oil, crank, light.
    if (!holdItem('cloth')) step('hold cloth (lamp)', false);
    await clickHotspot('lens');
    await drainDialogue();
    step('lens clean', flag('lensClean'));
    if (!holdItem('wick')) step('hold wick', false);
    await clickHotspot('lamp');
    await drainDialogue();
    step('wick fitted', flag('wickInstalled'));
    if (!holdItem('oil')) step('hold oil', false);
    await clickHotspot('lamp');
    await drainDialogue();
    step('lamp oiled', flag('lampOiled'));
    await clickHotspot('crank');
    await drainDialogue();
    step('wick raised', flag('wickRaised'));
    if (!holdItem('matches')) step('hold matches', false);
    await clickHotspot('lamp');
    await sleep(900);
    await drainDialogue();
    await sleep(300);
    step('lamp lit, ending shown', flag('lampLit') && !$('endScreen').classList.contains('hidden'));
    step('no page errors', errors.length === 0, errors.length ? errors.join(' | ') : `${log.filter((l) => l.startsWith('OK')).length} checks passed`);
  } catch (err) {
    step('self-test crashed', false, String(err && err.message ? err.message : err));
  }
  const passed = log.filter((l) => l.startsWith('OK')).length;
  const failed = log.filter((l) => l.startsWith('FAIL'));
  const verdict = failed.length === 0 ? 'SELFTEST PASS' : 'SELFTEST FAIL';
  document.title = `${verdict} (${passed}/${log.length}) :: ${failed.join(' ;; ') || 'all checks passed'}`;
  $('status').textContent = [verdict, ...log].join('\n');
  // Also leave the report in the DOM for --dump-dom readers.
  const pre = document.createElement('pre');
  pre.id = 'selftest-report';
  pre.textContent = [verdict, ...log].join('\n');
  document.body.appendChild(pre);
}

// ---------- boot ----------
function boot() {
  fitStage();
  initInventory(() => { /* selection re-renders via toggleSelect */ });
  renderInventory();
  $('actor').innerHTML = '';
  const actorHost = $('actor');
  // Wren's sprite is injected once; walk.js moves the host element.
  import('./art.js').then(({ wrenSprite }) => { actorHost.innerHTML = wrenSprite(); });
  renderScene();

  $('dialogue').addEventListener('click', advance);
  $('beginBtn').addEventListener('click', beginNight);
  $('helpBtn').addEventListener('click', () => { $('helpScreen').classList.remove('hidden'); sfx.click(); });
  $('closeHelpBtn').addEventListener('click', () => { $('helpScreen').classList.add('hidden'); sfx.click(); });
  $('restartBtn').addEventListener('click', () => { sfx.click(); restartNight(); });
  $('againBtn').addEventListener('click', () => { sfx.click(); restartNight(); });
  $('soundBtn').addEventListener('click', () => {
    const muted = setMuted(!isMuted());
    $('soundBtn').textContent = muted ? '♪ Sound: off' : '♪ Sound: on';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { clearSelection(); $('helpScreen').classList.add('hidden'); return; }
    if (e.key === 'm' || e.key === 'M') {
      const muted = setMuted(!isMuted());
      $('soundBtn').textContent = muted ? '♪ Sound: off' : '♪ Sound: on';
      return;
    }
    if (/^[1-9]$/.test(e.key)) { selectByIndex(Number(e.key) - 1); return; }
    if ((e.key === 'Enter' || e.key === ' ') && isTalking()) { advance(); }
  });

  // First user gesture unlocks audio.
  document.addEventListener('pointerdown', () => { if (!isMuted()) startRain(); }, { once: true });

  const params = new URLSearchParams(window.location.search);
  if (params.has('selftest')) {
    void selfTest();
    return;
  }
  const shot = params.get('shot');
  if (shot) {
    setInstantMode(true);
    $('titleScreen').classList.add('hidden');
    if (!applyShot(shot, G)) $('titleScreen').classList.remove('hidden');
  }

  // Test hooks (also used by the self-test): the real state, read-only.
  window.__game = { state, errors, version: '1.0.0' };
}

boot();
