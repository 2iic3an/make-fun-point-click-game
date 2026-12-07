// Screenshot presets: one job — put the game into a deterministic state for
// each `?shot=` value, so screenshots/ shows the real game at its best.
//   start — the cottage, Bram speaking, Wren home
//   play  — the cliff path, pack holding oil and matches, dialogue open
//   lamp  — the lamp room mid-puzzle, lens clean, wick in hand
//   end   — the lit lamp room and the ending screen

import { addItem, setFlag, state } from './state.js';
import { say } from './dialogue.js';

export function applyShot(name, G) {
  if (name === 'start') {
    G.goScene('cottage', { silent: true });
    G.placeActorAt(1020, 560);
    say([{ who: 'Old Bram', text: 'Wren! Thank the sea you are awake. The great lamp is dark and there is a ship out there, feeling its way toward our rocks.' }]);
    return true;
  }
  if (name === 'play') {
    setFlag('metBram');
    addItem('oil');
    addItem('matches');
    G.goScene('cliff', { silent: true });
    G.placeActorAt(820, 580);
    G.renderInventory();
    say([{ who: 'Wren', text: 'Locked. The keyhole is shaped like a gull — Bram’s brass key, surely. Where would he keep it?' }]);
    return true;
  }
  if (name === 'lamp') {
    setFlag('metBram');
    setFlag('doorUnlocked');
    setFlag('lensClean');
    addItem('matches');
    addItem('cloth');
    addItem('wick');
    G.goScene('lamp', { silent: true });
    G.placeActorAt(560, 580);
    G.renderInventory();
    say([{ who: 'Wren', text: 'The lamp’s reservoir is dry as bone. It needs oil before anything will burn.' }]);
    return true;
  }
  if (name === 'end') {
    // Stage the ending as a finished night: a realistic run's time and moves,
    // so the ending panel reads as a real playthrough, not a fresh load.
    state.startedAt = Date.now() - (7 * 60 + 12) * 1000;
    state.moves = 23;
    setFlag('metBram');
    setFlag('doorUnlocked');
    setFlag('lensClean');
    setFlag('wickInstalled');
    setFlag('lampOiled');
    setFlag('wickRaised');
    setFlag('lampLit');
    G.goScene('lamp', { silent: true });
    G.placeActorAt(640, 580);
    G.endGame({ silent: true });
    return true;
  }
  return false;
}
