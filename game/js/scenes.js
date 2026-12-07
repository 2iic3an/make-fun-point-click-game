// Scenes and puzzles: one job — define each place, its hotspots, and what
// happens when Wren uses them. The puzzle chain:
//   cottage: take oil, matches, cloth -> oil the stuck drawer -> brass key
//   cliff:   wave the cloth at the gull -> spare wick; key unlocks the tower
//   lamp room: fit the wick -> oil the lamp -> raise the wick (crank)
//            -> strike a match -> the light is back.

import { cottageArt, cliffArt, lampRoomArt } from './art.js';
import { addItem, flag, hasItem, removeItem, setFlag, state } from './state.js';
import { bramLines, narrator, pipLines, say } from './dialogue.js';
import { sfx } from './audio.js';

function wrongUse(ctx, text) {
  sfx.nope();
  ctx.toast(text || 'That does not work here.');
}

export const SCENES = {
  cottage: {
    id: 'cottage',
    name: 'The Keeper’s Cottage',
    art: () => cottageArt(),
    floorY: 560,
    actorStart: { x: 300, y: 560 },
    rain: true,
    hotspots: [
      {
        id: 'door', label: 'Door to the cliff', x: 18, y: 280, w: 108, h: 300, tx: 80,
        use(ctx) {
          sfx.door();
          narrator('You push the door open. Rain hammers the cliff path, and the dark tower waits above the sea.');
          setTimeout(() => ctx.goScene('cliff'), 900);
        },
      },
      {
        id: 'fireplace', label: 'Fireplace', x: 170, y: 300, w: 180, h: 180, tx: 260,
        use(ctx) {
          sfx.talk();
          narrator('The fire is the only warm thing in the cottage tonight. It pops and hisses at the storm.');
        },
      },
      {
        id: 'window', label: 'Storm window', x: 420, y: 120, w: 140, h: 180, tx: 490,
        use(ctx) {
          sfx.thunder();
          narrator('Through the rain you can just make out a light on the water — the ship, feeling its way toward the rocks. There is no time to waste.');
        },
      },
      {
        id: 'drawer', label: 'Desk drawer', x: 660, y: 410, w: 160, h: 90, tx: 740,
        use(ctx) {
          if (flag('drawerOpen')) {
            narrator('The drawer stands open and empty now, except for dust and one bent nail.');
            return;
          }
          if (ctx.selected() === 'oil' && !flag('drawerOiled')) {
            setFlag('drawerOiled');
            ctx.clearSelection();
            sfx.use();
            say([
              { who: 'Wren', text: 'A drop of oil on each hinge, a drop on the runners… there. The drawer gives way at last.' },
              { who: 'Wren', text: 'Inside, wrapped in oilcloth: the brass tower key, stamped with a gull.' },
            ]);
            addItem('key');
            setFlag('drawerOpen');
            setFlag('keyTaken');
            ctx.renderInventory();
            return;
          }
          if (flag('drawerOiled')) {
            setFlag('drawerOpen');
            sfx.use();
            say([
              { who: 'Wren', text: 'The drawer slides open. Inside, wrapped in oilcloth: the brass tower key, stamped with a gull.' },
            ]);
            addItem('key');
            setFlag('keyTaken');
            ctx.renderInventory();
            return;
          }
          sfx.nope();
          narrator('The desk drawer is stuck fast — ten years of damp and salt. It will not budge. Something to loosen it would help… oil, perhaps.');
        },
      },
      {
        id: 'oilcan', label: 'Oil can', x: 962, y: 130, w: 90, h: 80, tx: 1000,
        use(ctx) {
          if (hasItem('oil')) {
            narrator('The shelf holds jars of nails and a tin of tea. The oil can is already in your pack.');
            return;
          }
          addItem('oil');
          sfx.pickup();
          ctx.renderInventory();
          ctx.toast('Picked up: Oil Can');
          narrator('A brass oil can, still half full. The lamp will drink it gladly.');
        },
      },
      {
        id: 'matches', label: 'Box of matches', x: 288, y: 110, w: 60, h: 40, tx: 300,
        use(ctx) {
          if (hasItem('matches')) {
            narrator('The mantel is bare now, except for a chipped blue vase.');
            return;
          }
          addItem('matches');
          sfx.pickup();
          ctx.renderInventory();
          ctx.toast('Picked up: Matches');
          narrator('A box of dry matches, kept high above the damp. One spark is all the lamp will need.');
        },
      },
      {
        id: 'cloth', label: 'Soft cloth', x: 1124, y: 200, w: 80, h: 130, tx: 1160,
        use(ctx) {
          if (hasItem('cloth')) {
            narrator('The hook is empty. The cloth is in your pack.');
            return;
          }
          addItem('cloth');
          sfx.pickup();
          ctx.renderInventory();
          ctx.toast('Picked up: Soft Cloth');
          narrator('A soft, clean cloth. Good for glass — and for waving at thieving gulls, perhaps.');
        },
      },
      {
        id: 'bram', label: 'Old Bram', x: 990, y: 380, w: 190, h: 170, tx: 1090,
        use(ctx) {
          const lines = bramLines();
          setFlag('metBram');
          say(lines);
        },
      },
      {
        id: 'pip', label: 'Pip the cat', x: 372, y: 480, w: 100, h: 70, tx: 420,
        use(ctx) {
          sfx.meow();
          setFlag('metPip');
          say(pipLines());
        },
      },
    ],
  },

  cliff: {
    id: 'cliff',
    name: 'The Cliff Path',
    art: () => cliffArt(),
    floorY: 580,
    actorStart: { x: 200, y: 580 },
    rain: true,
    hotspots: [
      {
        id: 'towerdoor', label: 'Tower door', x: 852, y: 420, w: 96, h: 140, tx: 900,
        use(ctx) {
          if (flag('doorUnlocked')) {
            sfx.door();
            narrator('The tower door stands open. The spiral stair climbs into the dark, toward the lamp room.');
            setTimeout(() => ctx.goScene('lamp'), 900);
            return;
          }
          if (ctx.selected() === 'key') {
            setFlag('doorUnlocked');
            ctx.clearSelection();
            sfx.unlock();
            say([
              { who: 'Wren', text: 'The brass key turns with a sound like a sigh. The tower door is open.' },
              { who: 'Wren', text: 'Up the stair, then. The lamp room is waiting.' },
            ], () => ctx.goScene('lamp'));
            return;
          }
          if (ctx.selected()) { wrongUse(ctx, 'That will not open the tower door.'); return; }
          sfx.nope();
          narrator('Locked. The keyhole is shaped like a gull — Bram’s brass key, surely. Where would he keep it?');
        },
      },
      {
        id: 'winch', label: 'Winch crank', x: 1070, y: 420, w: 120, h: 140, tx: 1130,
        use(ctx) {
          narrator('The winch that hauls oil drums up the tower. It is not what the lamp needs tonight.');
        },
      },
      {
        id: 'gull', label: 'The gull', x: 320, y: 140, w: 130, h: 80, tx: 380,
        use(ctx) {
          if (hasItem('wick') || flag('wickInstalled')) {
            sfx.gull();
            narrator('The gull has gone back to its rock, empty-beaked, watching you with one bright, thieving eye.');
            return;
          }
          if (ctx.selected() === 'cloth') {
            ctx.clearSelection();
            sfx.gull();
            sfx.pickup();
            addItem('wick');
            setFlag('gullFed');
            ctx.renderInventory();
            say([
              { who: 'Wren', text: 'You wave the cloth — the gull shrieks, startled, and drops its prize!' },
              { who: 'Wren', text: 'A spare lamp wick, pale and stringy, lands at your feet. Just what the lamp needs.' },
            ]);
            return;
          }
          sfx.gull();
          narrator('A gull circles the tower through the rain, something pale and stringy in its beak — a lamp wick! It will not come down while you just stand here.');
        },
      },
      {
        id: 'ship', label: 'The ship', x: 140, y: 260, w: 150, h: 60, tx: 210,
        use(ctx) {
          narrator('The ship’s light bobs on the black water, closer than it was. It is counting on a light that is not there.');
        },
      },
      {
        id: 'lampglass', label: 'Lamp room, dark', x: 818, y: 86, w: 164, h: 52, tx: 900,
        use(ctx) {
          narrator('The lamp room is dark at the top of the tower — a black eye in the storm. That is the whole of the trouble.');
        },
      },
      {
        id: 'path', label: 'Path to the cottage', x: 20, y: 560, w: 280, h: 80, tx: 150,
        use(ctx) {
          sfx.door();
          narrator('You hurry back down the path to the cottage, rain needling your hood.');
          setTimeout(() => ctx.goScene('cottage'), 700);
        },
      },
    ],
  },

  lamp: {
    id: 'lamp',
    name: 'The Lamp Room',
    art: () => lampRoomArt(flag('lampLit')),
    floorY: 580,
    actorStart: { x: 300, y: 580 },
    rain: false,
    hotspots: [
      {
        id: 'lens', label: 'The great lens', x: 480, y: 110, w: 320, h: 300, tx: 640,
        use(ctx) {
          if (flag('lensClean')) {
            narrator('The great lens is clear as seawater now. When the lamp burns, the whole sea will see it.');
            return;
          }
          if (ctx.selected() === 'cloth') {
            setFlag('lensClean');
            sfx.wipe();
            ctx.toast('The lens is clean.');
            say([
              { who: 'Wren', text: 'Gently, in slow circles, until the salt and soot are gone and the glass shines like seawater.' },
              { who: 'Wren', text: 'A dirty lens swallows half the light, Bram always says. Not tonight.' },
            ]);
            return;
          }
          if (ctx.selected()) { wrongUse(ctx, 'The lens needs a soft cloth, gently.'); return; }
          narrator('The great lens is filmed with salt and soot. Even a burning lamp would look dim through that.');
        },
      },
      {
        id: 'lamp', label: 'The lamp', x: 560, y: 400, w: 160, h: 140, tx: 640,
        use(ctx) {
          if (flag('lampLit')) {
            narrator('The lamp burns bright and steady behind the clean lens. The beam sweeps the sea like a slow, sure hand.');
            return;
          }
          if (!flag('wickInstalled')) {
            if (ctx.selected() === 'wick') {
              setFlag('wickInstalled');
              removeItem('wick');
              ctx.clearSelection();
              sfx.use();
              ctx.renderInventory();
              say([
                { who: 'Wren', text: 'You thread the fresh wick into the burner and trim it square, the way Bram taught you.' },
                { who: 'Wren', text: 'Now it needs oil — and then the crank, to raise it into place.' },
              ]);
              return;
            }
            if (ctx.selected()) { wrongUse(ctx, 'The lamp needs a fresh wick first.'); return; }
            narrator('The lamp’s wick has burned down to a stub. You need a fresh one — and something pale was circling the tower with one in its beak.');
            return;
          }
          if (!flag('lampOiled')) {
            if (ctx.selected() === 'oil') {
              setFlag('lampOiled');
              sfx.use();
              ctx.toast('The reservoir is full.');
              say([
                { who: 'Wren', text: 'You pour the oil in, slow and steady, until the reservoir is full and the wick drinks dark.' },
                { who: 'Wren', text: 'Now the crank — raise the wick — and then, only then, a match.' },
              ]);
              return;
            }
            if (ctx.selected()) { wrongUse(ctx, 'The reservoir is dry. It needs oil.'); return; }
            narrator('The lamp’s reservoir is dry as bone. It needs oil before anything will burn.');
            return;
          }
          if (!flag('wickRaised')) {
            if (ctx.selected()) { wrongUse(ctx, 'Not yet — the wick sits too low. Turn the brass crank first.'); return; }
            narrator('The fresh wick sits too low in the burner to catch. The brass crank beside the lamp raises it.');
            return;
          }
          if (ctx.selected() === 'matches') {
            ctx.clearSelection();
            setFlag('lampLit');
            sfx.strike();
            setTimeout(() => {
              sfx.light();
              ctx.renderScene();
              say([
                { who: 'Wren', text: 'The match flares — the wick catches — and the great lens wakes with a sound like sunrise.' },
                { who: 'Wren', text: 'Light pours out over the sea, gold and steady. Out on the water, the ship turns toward it.' },
              ], () => ctx.endGame());
            }, 600);
            return;
          }
          if (ctx.selected()) { wrongUse(ctx, 'Everything is ready. Strike a match.'); return; }
          narrator('Everything is ready: a clean lens, a full lamp, a raised wick. Strike a match and bring the light back.');
        },
      },
      {
        id: 'crank', label: 'Brass crank', x: 980, y: 400, w: 130, h: 140, tx: 1040,
        use(ctx) {
          if (flag('lampLit')) {
            narrator('No need for the crank now — the lamp is burning, and the wick is exactly where it should be.');
            return;
          }
          if (!flag('wickInstalled')) {
            narrator('The crank turns, but the old wick is gone — there is nothing in the burner to raise.');
            return;
          }
          if (flag('wickRaised')) {
            narrator('The wick is up as far as it will go, trimmed and ready.');
            return;
          }
          setFlag('wickRaised');
          sfx.crank();
          say([
            { who: 'Wren', text: 'With a ratchet of brass teeth, the fresh wick rises into place, pale against the dark burner.' },
            { who: 'Wren', text: 'One thing left: a match.' },
          ]);
        },
      },
      {
        id: 'window', label: 'Window on the sea', x: 90, y: 130, w: 180, h: 220, tx: 180,
        use(ctx) {
          if (flag('lampLit')) {
            narrator('Through the glass the beam sweeps the sea, and the ship’s light answers it, steady and safe. You did that.');
          } else {
            narrator('The sea is black below, and the ship’s light is small and alone out there. Hurry.');
          }
        },
      },
      {
        id: 'stairs', label: 'Stairs down', x: 60, y: 500, w: 160, h: 140, tx: 140,
        use(ctx) {
          sfx.door();
          narrator('You clatter down the spiral stair, back to the cliff path.');
          setTimeout(() => ctx.goScene('cliff'), 700);
        },
      },
    ],
  },
};

export function getScene(id) {
  return SCENES[id];
}

/** All hotspots of the current scene, in definition order. */
export function sceneHotspots(id) {
  return SCENES[id].hotspots;
}
