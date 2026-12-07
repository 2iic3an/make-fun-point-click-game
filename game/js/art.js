// Painted art: one job — the SVG scenes and the Wren sprite.
// Every background is hand-drawn inline SVG (gradients, layered shapes,
// soft light), so the game needs no image files and no network.

export function wrenSprite() {
  return `<svg viewBox="0 0 92 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wren, the keeper's apprentice">
  <defs>
    <linearGradient id="cloak" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3d6b7a"/><stop offset="1" stop-color="#1d323e"/>
    </linearGradient>
    <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffd98a" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#ffd98a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <circle cx="74" cy="86" r="26" fill="url(#lampGlow)"/>
  <path d="M46 8 C30 8 24 24 26 40 L20 78 L14 138 Q46 148 78 138 L72 78 L66 40 C68 24 62 8 46 8 Z" fill="url(#cloak)" stroke="#12242e" stroke-width="2"/>
  <path d="M46 8 C36 8 30 18 31 30 L36 44 Q46 50 56 44 L61 30 C62 18 56 8 46 8 Z" fill="#2a4a58" stroke="#12242e" stroke-width="2"/>
  <ellipse cx="46" cy="30" rx="10" ry="12" fill="#e8c9a0"/>
  <path d="M36 26 Q46 18 56 26 L54 20 Q46 14 38 20 Z" fill="#2a4a58"/>
  <circle cx="42" cy="30" r="1.8" fill="#1a1a1a"/><circle cx="50" cy="30" r="1.8" fill="#1a1a1a"/>
  <path d="M20 78 L8 96" stroke="#1d323e" stroke-width="7" stroke-linecap="round"/>
  <path d="M72 78 L82 92" stroke="#1d323e" stroke-width="7" stroke-linecap="round"/>
  <rect x="78" y="88" width="12" height="16" rx="3" fill="#3a2c14" stroke="#ffd98a" stroke-width="1.5"/>
  <rect x="81" y="92" width="6" height="8" fill="#ffd98a"/>
  <path d="M30 138 L28 148 M62 138 L64 148" stroke="#12242e" stroke-width="6" stroke-linecap="round"/>
  <path d="M26 60 Q46 70 66 60" stroke="#ffd98a" stroke-width="2" fill="none" opacity="0.5"/>
</svg>`;
}

export function cottageArt() {
  return `<svg viewBox="0 0 1280 640" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a3423"/><stop offset="1" stop-color="#2e2013"/>
    </linearGradient>
    <linearGradient id="cFloor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a4028"/><stop offset="1" stop-color="#332412"/>
    </linearGradient>
    <radialGradient id="cFire" cx="0.5" cy="0.6" r="0.6">
      <stop offset="0" stop-color="#ffb347" stop-opacity="0.85"/>
      <stop offset="0.6" stop-color="#ff7b2f" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#ff7b2f" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cStorm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1b2745"/><stop offset="1" stop-color="#3a4a6e"/>
    </linearGradient>
    <linearGradient id="cLampLight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd98a" stop-opacity="0.5"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="640" fill="url(#cWall)"/>
  <g opacity="0.35" stroke="#1d130a" stroke-width="3">
    <line x1="0" y1="120" x2="1280" y2="120"/><line x1="0" y1="240" x2="1280" y2="240"/>
    <line x1="0" y1="360" x2="1280" y2="360"/><line x1="0" y1="470" x2="1280" y2="470"/>
  </g>
  <rect y="470" width="1280" height="170" fill="url(#cFloor)"/>
  <g opacity="0.4" stroke="#241708" stroke-width="2">
    <line x1="120" y1="470" x2="60" y2="640"/><line x1="420" y1="470" x2="380" y2="640"/>
    <line x1="720" y1="470" x2="740" y2="640"/><line x1="1020" y1="470" x2="1080" y2="640"/>
  </g>
  <!-- Door to the cliff -->
  <g>
    <rect x="18" y="280" width="108" height="300" rx="6" fill="#3a2812" stroke="#1d130a" stroke-width="4"/>
    <rect x="30" y="296" width="84" height="120" rx="4" fill="#4a3420"/>
    <rect x="30" y="428" width="84" height="120" rx="4" fill="#4a3420"/>
    <circle cx="108" cy="440" r="7" fill="#c9a227"/>
    <path d="M18 280 L126 280 L126 300 L18 300 Z" fill="#241708"/>
  </g>
  <!-- Fireplace -->
  <g>
    <rect x="160" y="150" width="200" height="330" rx="8" fill="#5c5648" stroke="#3a3428" stroke-width="3"/>
    <rect x="150" y="140" width="220" height="26" rx="6" fill="#6e675a" stroke="#3a3428" stroke-width="2"/>
    <rect x="200" y="330" width="120" height="150" fill="#17100a"/>
    <ellipse cx="260" cy="470" rx="120" ry="110" fill="url(#cFire)"/>
    <g class="flicker">
      <path d="M260 460 C240 430 245 400 260 375 C275 400 282 425 272 445 C282 435 285 455 275 465 C268 472 262 468 260 460 Z" fill="#ff9d2e"/>
      <path d="M260 462 C250 445 252 428 260 415 C268 428 270 445 263 458 Z" fill="#ffd76a"/>
    </g>
    <rect x="186" y="462" width="148" height="14" fill="#2a2016"/>
    <!-- matches on the mantel -->
    <rect x="292" y="118" width="34" height="22" rx="3" fill="#b3392e" stroke="#5c1a12" stroke-width="2"/>
    <rect x="292" y="118" width="34" height="8" rx="3" fill="#d8c9a3"/>
    <circle cx="332" cy="129" r="4" fill="#ffd76a"/>
  </g>
  <!-- Storm window -->
  <g>
    <rect x="420" y="120" width="140" height="180" rx="8" fill="url(#cStorm)" stroke="#1d130a" stroke-width="5"/>
    <line x1="490" y1="120" x2="490" y2="300" stroke="#1d130a" stroke-width="4"/>
    <line x1="420" y1="210" x2="560" y2="210" stroke="#1d130a" stroke-width="4"/>
    <path d="M450 260 L470 200 L480 230 L500 170" stroke="#ffe9ad" stroke-width="3" fill="none" opacity="0.8"/>
    <path d="M440 285 Q490 260 540 285" stroke="#7d90b5" stroke-width="4" fill="none" opacity="0.7"/>
    <path d="M445 150 L455 170 L445 185" stroke="#aebfe0" stroke-width="2" fill="none" opacity="0.5"/>
  </g>
  <!-- Pip the cat by the fire -->
  <g>
    <ellipse cx="420" cy="528" rx="46" ry="26" fill="#3a3a3a"/>
    <circle cx="452" cy="500" r="18" fill="#3a3a3a"/>
    <path d="M440 486 L436 470 L448 482 Z M458 484 L464 468 L466 484 Z" fill="#3a3a3a"/>
    <circle cx="446" cy="498" r="2.4" fill="#9fe870"/><circle cx="458" cy="498" r="2.4" fill="#9fe870"/>
    <path d="M372 528 Q350 520 344 500" stroke="#3a3a3a" stroke-width="8" fill="none" stroke-linecap="round"/>
  </g>
  <!-- Desk with the stuck drawer -->
  <g>
    <rect x="600" y="380" width="280" height="20" rx="4" fill="#6b4a2a" stroke="#2e2013" stroke-width="3"/>
    <rect x="616" y="400" width="14" height="160" fill="#4a3018"/>
    <rect x="850" y="400" width="14" height="160" fill="#4a3018"/>
    <rect x="630" y="400" width="220" height="130" rx="4" fill="#5a3d22" stroke="#2e2013" stroke-width="3"/>
    <rect x="668" y="424" width="144" height="56" rx="4" fill="#6b4a2a" stroke="#2e2013" stroke-width="2"/>
    <circle cx="740" cy="452" r="8" fill="#c9a227"/>
    <rect x="660" y="400" width="160" height="10" fill="#2e2013" opacity="0.6"/>
    <path d="M620 372 L860 372 L860 380 L620 380 Z" fill="#8a713a" opacity="0.5"/>
    <rect x="640" y="340" width="60" height="40" rx="3" fill="#d8c9a3" stroke="#8a713a" stroke-width="2"/>
    <path d="M648 352 L692 352 M648 362 L684 362 M648 372 L690 372" stroke="#5a4a30" stroke-width="2"/>
    <circle cx="820" cy="360" r="14" fill="#ffd98a" opacity="0.85"/>
    <rect x="812" y="372" width="16" height="10" fill="#3a2c14"/>
  </g>
  <!-- Shelf with the oil can -->
  <g>
    <rect x="920" y="196" width="170" height="12" rx="3" fill="#6b4a2a" stroke="#2e2013" stroke-width="2"/>
    <path d="M990 196 L990 150 L1000 138 L1010 150 L1010 196 Z" fill="#8a6d2f" stroke="#4a3a12" stroke-width="2"/>
    <rect x="972" y="150" width="46" height="46" rx="6" fill="#b08a2e" stroke="#4a3a12" stroke-width="2"/>
    <path d="M1018 160 L1040 148 L1042 158 L1020 172 Z" fill="#8a6d2f" stroke="#4a3a12" stroke-width="2"/>
    <circle cx="1046" cy="172" r="5" fill="#ffd98a"/>
    <rect x="934" y="168" width="26" height="28" rx="3" fill="#7a5a3a" stroke="#4a3018" stroke-width="2"/>
    <rect x="1050" y="172" width="22" height="24" rx="3" fill="#5a6b4a" stroke="#2e3a22" stroke-width="2"/>
  </g>
  <!-- Cloth on its hook -->
  <g>
    <circle cx="1160" cy="206" r="6" fill="#c9a227"/>
    <path d="M1160 212 L1130 320 L1190 320 Z" fill="#c9b8a3" stroke="#8a7a68" stroke-width="2"/>
    <path d="M1140 250 L1180 250 M1136 280 L1184 280" stroke="#8a7a68" stroke-width="2"/>
  </g>
  <!-- Old Bram in his armchair -->
  <g>
    <rect x="950" y="400" width="250" height="160" rx="18" fill="#6e3a2e" stroke="#3a1e16" stroke-width="3"/>
    <rect x="950" y="380" width="250" height="60" rx="18" fill="#7d4436" stroke="#3a1e16" stroke-width="3"/>
    <circle cx="1075" cy="400" r="34" fill="#e8c9a0" stroke="#c9a227" stroke-width="2"/>
    <path d="M1045 392 Q1075 350 1105 392 L1100 372 Q1075 356 1050 372 Z" fill="#e8e8e8"/>
    <circle cx="1064" cy="400" r="3" fill="#1a1a1a"/><circle cx="1086" cy="400" r="3" fill="#1a1a1a"/>
    <path d="M1064 420 Q1075 428 1086 420" stroke="#8a5a3a" stroke-width="2" fill="none"/>
    <path d="M1040 430 Q1075 415 1110 430 L1115 480 L1035 480 Z" fill="#3d5a6e"/>
    <rect x="1010" y="470" width="130" height="14" rx="6" fill="#c9a227" opacity="0.7"/>
    <rect x="1030" y="484" width="90" height="60" rx="6" fill="#d8c9a3" stroke="#8a713a" stroke-width="2"/>
    <path d="M1040 500 L1110 500 M1040 514 L1100 514 M1040 528 L1090 528" stroke="#5a4a30" stroke-width="2"/>
  </g>
  <rect width="1280" height="640" fill="url(#cLampLight)" opacity="0.35"/>
  <rect width="1280" height="640" fill="none" stroke="#000" stroke-width="24" opacity="0.35"/>
</svg>`;
}
// Second half of art.js: the cliff path and the lamp room.

export function cliffArt() {
  return `<svg viewBox="0 0 1280 640" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="fSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d1328"/><stop offset="0.55" stop-color="#1c2a4a"/><stop offset="1" stop-color="#2e3d5e"/>
    </linearGradient>
    <linearGradient id="fSea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1e3a4e"/><stop offset="1" stop-color="#0d1c2a"/>
    </linearGradient>
    <linearGradient id="fTower" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8a7f6a"/><stop offset="0.5" stop-color="#c9bfa8"/><stop offset="1" stop-color="#6e6455"/>
    </linearGradient>
    <linearGradient id="fGround" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a4438"/><stop offset="1" stop-color="#241f18"/>
    </linearGradient>
    <radialGradient id="fMoon" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#e8ecff" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#e8ecff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="340" fill="url(#fSky)"/>
  <circle cx="180" cy="90" r="70" fill="url(#fMoon)"/>
  <circle cx="180" cy="90" r="34" fill="#dfe4f5" opacity="0.9"/>
  <g fill="#0a0f1e" opacity="0.8">
    <ellipse cx="420" cy="70" rx="150" ry="22"/><ellipse cx="640" cy="120" rx="190" ry="26"/>
    <ellipse cx="980" cy="60" rx="170" ry="20"/><ellipse cx="1150" cy="150" rx="140" ry="20"/>
  </g>
  <path d="M700 180 L730 130 L742 165 L770 110" stroke="#ffe9ad" stroke-width="3" fill="none" opacity="0.7"/>
  <rect y="300" width="1280" height="180" fill="url(#fSea)"/>
  <g stroke="#5a7a90" stroke-width="4" fill="none" opacity="0.7">
    <path d="M60 340 Q140 320 220 340 T380 340"/><path d="M520 370 Q620 350 720 370 T920 370"/>
    <path d="M900 330 Q1000 315 1100 330 T1260 330"/><path d="M180 420 Q300 400 420 420 T660 420"/>
  </g>
  <g stroke="#c9d8e8" stroke-width="3" fill="none" opacity="0.5">
    <path d="M90 345 Q150 332 210 345"/><path d="M560 375 Q640 360 720 375"/><path d="M220 425 Q300 412 380 425"/>
  </g>
  <!-- The ship, feeling its way in -->
  <g>
    <path d="M150 300 L270 300 L250 318 L170 318 Z" fill="#0a0f1e"/>
    <rect x="196" y="272" width="6" height="30" fill="#0a0f1e"/>
    <rect x="222" y="282" width="6" height="20" fill="#0a0f1e"/>
    <path d="M202 272 L202 296 L168 296 Z M228 282 L228 300 L252 300 Z" fill="#c9d8e8" opacity="0.85"/>
    <circle cx="210" cy="292" r="4" fill="#ffd98a"/>
  </g>
  <!-- The lighthouse tower -->
  <g>
    <path d="M800 560 L830 130 L970 130 L1000 560 Z" fill="url(#fTower)" stroke="#3a3226" stroke-width="3"/>
    <g opacity="0.5" stroke="#3a3226" stroke-width="3">
      <line x1="812" y1="260" x2="988" y2="260"/><line x1="822" y1="390" x2="978" y2="390"/>
    </g>
    <rect x="818" y="86" width="164" height="52" rx="6" fill="#1a2233" stroke="#3a3226" stroke-width="3"/>
    <g>
      <rect x="842" y="96" width="28" height="32" fill="#2a3a55" stroke="#c9a227" stroke-width="1.5"/>
      <rect x="886" y="96" width="28" height="32" fill="#2a3a55" stroke="#c9a227" stroke-width="1.5"/>
      <rect x="930" y="96" width="28" height="32" fill="#2a3a55" stroke="#c9a227" stroke-width="1.5"/>
    </g>
    <path d="M806 86 L994 86 L978 52 L822 52 Z" fill="#8a2e2e" stroke="#3a1e16" stroke-width="3"/>
    <circle cx="900" cy="40" r="8" fill="#c9a227"/>
    <!-- the door -->
    <rect x="852" y="420" width="96" height="140" rx="8" fill="#3a2812" stroke="#1d130a" stroke-width="4"/>
    <rect x="864" y="436" width="72" height="56" rx="4" fill="#4a3420"/>
    <rect x="864" y="500" width="72" height="44" rx="4" fill="#4a3420"/>
    <circle cx="934" cy="492" r="7" fill="#c9a227"/>
    <rect x="852" y="420" width="96" height="10" fill="#241708"/>
  </g>
  <!-- The winch crank -->
  <g>
    <rect x="1070" y="470" width="120" height="90" rx="8" fill="#4a3420" stroke="#2e2013" stroke-width="3"/>
    <circle cx="1130" cy="470" r="34" fill="#8a6d2f" stroke="#4a3a12" stroke-width="3"/>
    <circle cx="1130" cy="470" r="12" fill="#3a2c14"/>
    <path d="M1130 470 L1160 440" stroke="#c9a227" stroke-width="8" stroke-linecap="round"/>
    <circle cx="1162" cy="438" r="7" fill="#c9a227"/>
    <path d="M1090 560 L1130 500 L1170 560" stroke="#2e2013" stroke-width="4" fill="none"/>
  </g>
  <!-- The gull -->
  <g>
    <path d="M320 180 Q350 150 380 180 Q410 150 440 180" stroke="#e8ecff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="380" cy="178" r="7" fill="#e8ecff"/>
    <path d="M386 178 L396 180 L386 182 Z" fill="#e8a13a"/>
  </g>
  <!-- Rocks and path -->
  <g>
    <path d="M0 640 L0 540 Q80 500 160 540 Q240 570 300 540 L340 640 Z" fill="#2e2a24" stroke="#171310" stroke-width="3"/>
    <path d="M1180 640 L1240 540 Q1280 520 1280 560 L1280 640 Z" fill="#2e2a24" stroke="#171310" stroke-width="3"/>
    <ellipse cx="120" cy="560" rx="40" ry="18" fill="#3a342a"/>
    <ellipse cx="1240" cy="580" rx="46" ry="20" fill="#3a342a"/>
  </g>
  <path d="M0 640 L340 560 L820 560 L1000 600 L1280 600 L1280 640 Z" fill="url(#fGround)"/>
  <g opacity="0.5" stroke="#171310" stroke-width="2">
    <line x1="200" y1="640" x2="260" y2="580"/><line x1="520" y1="640" x2="540" y2="580"/><line x1="900" y1="640" x2="880" y2="600"/>
  </g>
  <rect width="1280" height="640" fill="none" stroke="#000" stroke-width="24" opacity="0.35"/>
</svg>`;
}

export function lampRoomArt(lit) {
  const beam = lit ? `
    <polygon points="700,240 1280,80 1280,330" fill="#ffe9ad" opacity="0.28"/>
    <polygon points="700,240 0,140 0,300" fill="#ffe9ad" opacity="0.18"/>
    <ellipse cx="640" cy="240" rx="180" ry="130" fill="#ffd98a" opacity="0.35"/>` : '';
  const lensGlow = lit ? 'fill="#ffe9ad" opacity="0.95"' : 'fill="#8a97ad" opacity="0.55"';
  const flame = lit ? `
    <g class="flicker">
      <path d="M640 470 C622 440 628 410 640 388 C652 410 658 440 640 470 Z" fill="#ff9d2e"/>
      <path d="M640 468 C632 452 634 436 640 424 C646 436 648 452 640 468 Z" fill="#ffd76a"/>
    </g>
    <ellipse cx="640" cy="470" rx="120" ry="60" fill="#ffd98a" opacity="0.3"/>` : '';
  return `<svg viewBox="0 0 1280 640" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="lWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a3a4a"/><stop offset="1" stop-color="#1a1a28"/>
    </linearGradient>
    <linearGradient id="lFloor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a4038"/><stop offset="1" stop-color="#241f1a"/>
    </linearGradient>
    <radialGradient id="lLens" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffe9ad" stop-opacity="0.9"/>
      <stop offset="0.7" stop-color="#c9d8e8" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#c9d8e8" stop-opacity="0.1"/>
    </radialGradient>
    <linearGradient id="lStorm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1b2745"/><stop offset="1" stop-color="#3a4a6e"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="640" fill="url(#lWall)"/>
  <rect y="480" width="1280" height="160" fill="url(#lFloor)"/>
  <ellipse cx="640" cy="480" rx="560" ry="26" fill="#17131a" opacity="0.6"/>
  ${beam}
  <!-- Windows on the storm -->
  <g>
    <rect x="90" y="130" width="180" height="220" rx="10" fill="url(#lStorm)" stroke="#0d0d16" stroke-width="5"/>
    <line x1="180" y1="130" x2="180" y2="350" stroke="#0d0d16" stroke-width="4"/>
    <line x1="90" y1="240" x2="270" y2="240" stroke="#0d0d16" stroke-width="4"/>
    <path d="M120 320 Q180 295 240 320" stroke="#7d90b5" stroke-width="4" fill="none" opacity="0.7"/>
    <path d="M130 180 L150 140 L160 170 L180 130" stroke="#ffe9ad" stroke-width="2.5" fill="none" opacity="0.7"/>
    <rect x="1010" y="130" width="180" height="220" rx="10" fill="url(#lStorm)" stroke="#0d0d16" stroke-width="5"/>
    <line x1="1100" y1="130" x2="1100" y2="350" stroke="#0d0d16" stroke-width="4"/>
    <line x1="1010" y1="240" x2="1190" y2="240" stroke="#0d0d16" stroke-width="4"/>
    <path d="M1040 320 Q1100 295 1160 320" stroke="#7d90b5" stroke-width="4" fill="none" opacity="0.7"/>
  </g>
  <!-- The great Fresnel lens -->
  <g>
    <rect x="440" y="90" width="400" height="330" rx="16" fill="#20242e" stroke="#c9a227" stroke-width="4"/>
    <ellipse cx="640" cy="255" rx="150" ry="140" fill="url(#lLens)" stroke="#c9a227" stroke-width="3"/>
    <ellipse cx="640" cy="255" rx="105" ry="98" fill="none" stroke="#e8d9ae" stroke-width="2" opacity="0.6"/>
    <ellipse cx="640" cy="255" rx="62" ry="56" fill="none" stroke="#e8d9ae" stroke-width="2" opacity="0.6"/>
    <ellipse cx="640" cy="255" rx="24" ry="20" ${lensGlow}/>
    <g stroke="#e8d9ae" stroke-width="2" opacity="0.35">
      <line x1="640" y1="115" x2="640" y2="395"/><line x1="490" y1="255" x2="790" y2="255"/>
    </g>
    <rect x="440" y="90" width="400" height="14" fill="#c9a227" opacity="0.5"/>
  </g>
  <!-- The lamp and its oil reservoir -->
  <g>
    <rect x="560" y="420" width="160" height="70" rx="10" fill="#6b4a2a" stroke="#2e2013" stroke-width="3"/>
    <rect x="580" y="436" width="120" height="20" rx="5" fill="#2a3a55" stroke="#c9a227" stroke-width="2"/>
    <circle cx="600" cy="446" r="4" fill="#7d90b5"/><circle cx="640" cy="446" r="4" fill="#7d90b5"/>
    <rect x="620" y="400" width="40" height="24" rx="4" fill="#8a6d2f" stroke="#4a3a12" stroke-width="2"/>
    <rect x="634" y="372" width="12" height="30" fill="#d8c9a3" stroke="#8a713a" stroke-width="1.5"/>
    ${flame}
    <path d="M560 490 L720 490 L700 540 L580 540 Z" fill="#3a2c14" stroke="#2e2013" stroke-width="2"/>
  </g>
  <!-- Brass crank that raises the wick -->
  <g>
    <rect x="980" y="420" width="120" height="120" rx="8" fill="#4a3420" stroke="#2e2013" stroke-width="3"/>
    <circle cx="1040" cy="440" r="36" fill="#8a6d2f" stroke="#4a3a12" stroke-width="3"/>
    <circle cx="1040" cy="440" r="12" fill="#3a2c14"/>
    <path d="M1040 440 L1072 408" stroke="#c9a227" stroke-width="8" stroke-linecap="round"/>
    <circle cx="1074" cy="406" r="7" fill="#c9a227"/>
    <path d="M1000 540 L1040 480 L1080 540" stroke="#2e2013" stroke-width="4" fill="none"/>
    <rect x="1000" y="470" width="80" height="10" fill="#c9a227" opacity="0.6"/>
  </g>
  <!-- Stairs down -->
  <g>
    <path d="M60 640 L60 500 L220 500 L220 640 Z" fill="#2e2620" stroke="#171310" stroke-width="3"/>
    <g stroke="#171310" stroke-width="3">
      <line x1="60" y1="530" x2="220" y2="530"/><line x1="60" y1="560" x2="220" y2="560"/>
      <line x1="60" y1="590" x2="220" y2="590"/><line x1="60" y1="620" x2="220" y2="620"/>
    </g>
    <path d="M220 500 L260 460" stroke="#c9a227" stroke-width="5" stroke-linecap="round"/>
  </g>
  <!-- Tools and oil stains -->
  <g opacity="0.8">
    <ellipse cx="330" cy="560" rx="60" ry="12" fill="#171310"/>
    <ellipse cx="900" cy="580" rx="50" ry="10" fill="#171310"/>
    <rect x="300" y="520" width="50" height="10" rx="4" fill="#8a6d2f" transform="rotate(-18 325 525)"/>
    <rect x="880" y="540" width="44" height="12" rx="4" fill="#5a6b4a" transform="rotate(12 902 546)"/>
  </g>
  <rect width="1280" height="640" fill="none" stroke="#000" stroke-width="24" opacity="0.35"/>
</svg>`;
}
