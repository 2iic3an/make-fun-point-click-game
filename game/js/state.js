// Game state: one object, one job — hold the night's facts.
// Flags remember what the player did; scenes and dialogue read them.

export const ITEMS = {
  oil:    { id: 'oil',    name: 'Oil Can',    icon: '🛢️', desc: 'A brass oil can, still half full.' },
  matches:{ id: 'matches',name: 'Matches',    icon: '🔥', desc: 'A box of dry matches. Strike carefully.' },
  cloth:  { id: 'cloth',  name: 'Soft Cloth', icon: '🧣', desc: 'A soft, clean cloth. Good for glass.' },
  key:    { id: 'key',    name: 'Brass Key',  icon: '🗝️', desc: 'A heavy brass key, stamped with a gull.' },
  wick:   { id: 'wick',   name: 'Spare Wick', icon: '🕯️', desc: 'A fresh lamp wick, still in its paper.' },
};

export function freshState() {
  return {
    scene: 'cottage',
    startedAt: Date.now(),
    moves: 0,
    inventory: [],          // item ids, in pickup order
    selected: null,         // id of the held item, or null
    flags: {
      drawerOiled: false,
      drawerOpen: false,
      keyTaken: false,
      doorUnlocked: false,
      lensClean: false,
      lampOiled: false,
      wickRaised: false,
      lampLit: false,
      metBram: false,
      metPip: false,
      gullFed: false,
      ended: false,
    },
    actorX: 300,            // Wren's horizontal position in the scene
    actorY: 470,
    objective: 'Relight the great lamp before the ship reaches the rocks.',
  };
}

export const state = freshState();

export function resetState() {
  const next = freshState();
  // Keep the same object identity so every module keeps its reference.
  for (const k of Object.keys(state)) delete state[k];
  Object.assign(state, next);
}

export function hasItem(id) {
  return state.inventory.includes(id);
}

export function addItem(id) {
  if (!hasItem(id)) state.inventory.push(id);
}

export function removeItem(id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selected === id) state.selected = null;
}

export function setFlag(name, value = true) {
  state.flags[name] = value;
}

export function flag(name) {
  return !!state.flags[name];
}

/** Short human summary of progress, for the ending screen. */
export function elapsedSeconds() {
  return Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
}
