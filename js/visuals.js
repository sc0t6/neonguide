/* NeonGuide — Technical Schematic Visual Demos & Tutorial Video Links */
window.NeonVisuals = (() => {
  const INK = '#ededed';
  const SUB = '#a1a1a6';
  const MUTED = '#85858b';
  const GRID = 'rgba(237,237,237,0.12)';
  const CARD = '#19191b';
  const FN = '#38bdf8';
  const RL = '#f97316';
  const POS = '#4cc38a';
  const NEG = '#e5484d';

  function esc(s) {
    return window.NeonCore.escapeHtml(s);
  }

  /* Curated YouTube demonstration search link per skill */
  function videoUrl(game, skill) {
    const q = game === 'fn'
      ? `Fortnite KBM ${skill.title} MarrentM tutorial`
      : `Rocket League controller ${skill.title} tutorial`;
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
  }

  /* ==================== FORTNITE SCHEMATICS ==================== */
  function fnEditGrid(tiles, sweepPath, label, binds) {
    const active = new Set(tiles);
    let rects = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const idx = r * 3 + c;
        const x = 18 + c * 28;
        const y = 18 + r * 28;
        const isCut = active.has(idx);
        rects += `<rect x="${x}" y="${y}" width="24" height="24" rx="4"
          fill="${isCut ? 'rgba(56,189,248,0.18)' : CARD}"
          stroke="${isCut ? FN : 'rgba(237,237,237,0.22)'}" stroke-width="${isCut ? 1.5 : 1}"/>`;
      }
    }
    const editKey = esc((binds && binds.edit) || 'Edit');
    const resetKey = esc((binds && binds.reset) || 'Reset');
    return `
      <svg viewBox="0 0 360 116" role="img" aria-label="${esc(label)}">
        ${rects}
        ${sweepPath ? `<path d="${sweepPath}" fill="none" stroke="${FN}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 3"/>` : ''}
        <!-- Right side callout schematic -->
        <line x1="126" y1="20" x2="126" y2="96" stroke="${GRID}" stroke-width="1"/>
        <!-- Top-down peek diagram -->
        <rect x="148" y="34" width="64" height="5" rx="2" fill="rgba(237,237,237,0.35)"/>
        <rect x="184" y="34" width="28" height="5" rx="2" fill="${FN}"/>
        <circle cx="164" cy="76" r="7" fill="${CARD}" stroke="${POS}" stroke-width="1.5"/>
        <text x="164" y="96" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">Left cover</text>
        <circle cx="204" cy="20" r="6" fill="${CARD}" stroke="${NEG}" stroke-width="1.5"/>
        <line x1="168" y1="70" x2="200" y2="25" stroke="${POS}" stroke-width="1.4" stroke-dasharray="3 3"/>
        <text x="234" y="38" fill="${INK}" font-size="10" font-family="Geist Mono, monospace">1. ${editKey}</text>
        <text x="234" y="56" fill="${SUB}" font-size="10" font-family="Geist Mono, monospace">2. Shoot</text>
        <text x="234" y="74" fill="${FN}" font-size="10" font-family="Geist Mono, monospace">3. ${resetKey}</text>
        <text x="234" y="94" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">${esc(label)}</text>
      </svg>`;
  }

  function fnRetake(label, binds) {
    const wall = esc((binds && binds.wall) || 'Wall');
    const cone = esc((binds && binds.cone) || 'Cone');
    const floor = esc((binds && binds.floor) || 'Floor');
    return `
      <svg viewBox="0 0 320 116" role="img" aria-label="${esc(label)}">
        <line x1="16" y1="98" x2="304" y2="98" stroke="${GRID}" stroke-width="1"/>
        <!-- Lower ramp -->
        <line x1="28" y1="96" x2="108" y2="52" stroke="rgba(237,237,237,0.45)" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Overhead cone -->
        <polygon points="88,48 112,26 136,48" fill="rgba(56,189,248,0.14)" stroke="${FN}" stroke-width="1.5" stroke-linejoin="round"/>
        <text x="112" y="20" text-anchor="middle" fill="${FN}" font-size="9" font-family="Geist Mono, monospace">${cone}</text>
        <!-- Jump arc around cone -->
        <path d="M 86 64 Q 134 10 184 54" fill="none" stroke="${POS}" stroke-width="1.8" stroke-dasharray="4 3"/>
        <polygon points="184,54 176,50 181,45" fill="${POS}"/>
        <!-- High protective wall -->
        <line x1="196" y1="16" x2="196" y2="66" stroke="${FN}" stroke-width="2.5" stroke-linecap="round"/>
        <text x="204" y="28" fill="${FN}" font-size="9" font-family="Geist Mono, monospace">High ${wall}</text>
        <!-- Catch floor + new ramp -->
        <line x1="162" y1="68" x2="216" y2="68" stroke="${INK}" stroke-width="2"/>
        <line x1="216" y1="68" x2="282" y2="28" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
        <text x="188" y="82" text-anchor="middle" fill="${SUB}" font-size="9" font-family="Geist Mono, monospace">${floor} catch</text>
        <text x="256" y="90" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">+2 layers</text>
      </svg>`;
  }

  function fnPrefire(label, binds) {
    const sg = esc((binds && binds.shotgun) || 'Shotgun');
    const wall = esc((binds && binds.wall) || 'Wall');
    return `
      <svg viewBox="0 0 320 116" role="img" aria-label="${esc(label)}">
        <!-- Timeline track -->
        <line x1="24" y1="62" x2="296" y2="62" stroke="${GRID}" stroke-width="2"/>
        <!-- Stage 1: 75 HP -->
        <rect x="24" y="26" width="76" height="24" rx="5" fill="${CARD}" stroke="rgba(237,237,237,0.2)"/>
        <text x="62" y="42" text-anchor="middle" fill="${SUB}" font-size="10" font-family="Geist Mono, monospace">Wall <=75 HP</text>
        <circle cx="62" cy="62" r="4" fill="${MUTED}"/>
        <!-- Stage 2: Break Frame + Fire -->
        <rect x="116" y="22" width="88" height="28" rx="5" fill="rgba(56,189,248,0.14)" stroke="${FN}" stroke-width="1.4"/>
        <text x="160" y="40" text-anchor="middle" fill="${INK}" font-size="10" font-family="Geist Mono, monospace">Break: ${sg}</text>
        <circle cx="160" cy="62" r="5" fill="${FN}"/>
        <!-- Stage 3: Instant Wall -->
        <rect x="220" y="26" width="76" height="24" rx="5" fill="rgba(76,195,138,0.12)" stroke="${POS}" stroke-width="1.2"/>
        <text x="258" y="42" text-anchor="middle" fill="${POS}" font-size="10" font-family="Geist Mono, monospace">Hold ${wall}</text>
        <circle cx="258" cy="62" r="4" fill="${POS}"/>
        <!-- Bottom timing cues -->
        <text x="62" y="84" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">Aim head</text>
        <text x="160" y="84" text-anchor="middle" fill="${FN}" font-size="9" font-family="Geist Mono, monospace">Frame 1 click</text>
        <text x="258" y="84" text-anchor="middle" fill="${SUB}" font-size="9" font-family="Geist Mono, monospace">0.08s rebuild</text>
        <text x="160" y="104" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">${esc(label)}</text>
      </svg>`;
  }

  function fnEscape(label, binds) {
    const edit = esc((binds && binds.edit) || 'Edit');
    const cone = esc((binds && binds.cone) || 'Cone');
    return `
      <svg viewBox="0 0 320 116" role="img" aria-label="${esc(label)}">
        <!-- Enemy pressure arrow -->
        <circle cx="38" cy="58" r="7" fill="${CARD}" stroke="${NEG}" stroke-width="1.5"/>
        <line x1="48" y1="58" x2="78" y2="58" stroke="${NEG}" stroke-width="1.6"/>
        <polygon points="80,58 73,54 73,62" fill="${NEG}"/>
        <text x="38" y="80" text-anchor="middle" fill="${NEG}" font-size="9" font-family="Geist Mono, monospace">Spray</text>
        <!-- Box 1 -->
        <rect x="86" y="28" width="60" height="60" rx="4" fill="${CARD}" stroke="rgba(237,237,237,0.3)" stroke-width="1.4"/>
        <polygon points="116,44 128,68 104,68" fill="none" stroke="${MUTED}" stroke-width="1.2"/>
        <text x="116" y="102" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">Box 1 (${cone})</text>
        <!-- Diagonal Exit Arrow -->
        <path d="M 122 54 Q 158 54 180 38" fill="none" stroke="${POS}" stroke-width="1.8" stroke-dasharray="4 3"/>
        <polygon points="183,36 175,36 179,43" fill="${POS}"/>
        <!-- Box 2 (Safe Diagonal) -->
        <rect x="172" y="16" width="66" height="62" rx="4" fill="rgba(56,189,248,0.08)" stroke="${FN}" stroke-width="1.5"/>
        <circle cx="205" cy="46" r="7" fill="${CARD}" stroke="${POS}" stroke-width="1.5"/>
        <text x="205" y="94" text-anchor="middle" fill="${FN}" font-size="9" font-family="Geist Mono, monospace">Box 2 (Re-anchor)</text>
        <!-- Right Notes -->
        <text x="252" y="42" fill="${INK}" font-size="10" font-family="Geist Mono, monospace">${edit} side</text>
        <text x="252" y="58" fill="${SUB}" font-size="10" font-family="Geist Mono, monospace">Hard mats</text>
        <text x="252" y="74" fill="${POS}" font-size="10" font-family="Geist Mono, monospace">Reset gate</text>
      </svg>`;
  }

  function fnPieceBox(label, binds) {
    const cone = esc((binds && binds.cone) || 'Cone');
    const wall = esc((binds && binds.wall) || 'Wall');
    return `
      <svg viewBox="0 0 320 116" role="img" aria-label="${esc(label)}">
        <!-- Target Box -->
        <rect x="112" y="20" width="76" height="72" rx="4" fill="rgba(56,189,248,0.08)" stroke="${FN}" stroke-width="1.6" stroke-dasharray="5 3"/>
        <!-- Cone inside -->
        <polygon points="150,36 168,72 132,72" fill="rgba(56,189,248,0.16)" stroke="${FN}" stroke-width="1.4"/>
        <circle cx="150" cy="56" r="6" fill="${CARD}" stroke="${NEG}" stroke-width="1.5"/>
        <!-- Player outside left cover -->
        <circle cx="62" cy="74" r="7" fill="${CARD}" stroke="${POS}" stroke-width="1.5"/>
        <path d="M 70 70 L 136 58" fill="none" stroke="${POS}" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="62" y="96" text-anchor="middle" fill="${POS}" font-size="9" font-family="Geist Mono, monospace">You (Left)</text>
        <!-- Step legend -->
        <text x="204" y="34" fill="${FN}" font-size="10" font-family="Geist Mono, monospace">1. Slide ${cone}</text>
        <text x="204" y="54" fill="${INK}" font-size="10" font-family="Geist Mono, monospace">2. Wrap ${wall}s</text>
        <text x="204" y="74" fill="${POS}" font-size="10" font-family="Geist Mono, monospace">3. Right peek</text>
        <text x="204" y="94" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">Zero 50/50</text>
      </svg>`;
  }

  function fnExploit(label, binds) {
    const ramp = esc((binds && binds.ramp) || 'Ramp');
    const pick = esc((binds && binds.pickaxe) || 'Pickaxe');
    return `
      <svg viewBox="0 0 320 116" role="img" aria-label="${esc(label)}">
        <line x1="20" y1="94" x2="300" y2="94" stroke="${GRID}" stroke-width="1"/>
        <!-- Overhead Phase Ramp -->
        <line x1="48" y1="92" x2="128" y2="34" stroke="${FN}" stroke-width="2.2" stroke-linecap="round"/>
        <text x="72" y="44" fill="${FN}" font-size="9" font-family="Geist Mono, monospace">${ramp}</text>
        <!-- Enemy Wall -->
        <line x1="138" y1="22" x2="138" y2="94" stroke="${NEG}" stroke-width="2.4" stroke-dasharray="4 3"/>
        <text x="138" y="16" text-anchor="middle" fill="${NEG}" font-size="9" font-family="Geist Mono, monospace">1-Shot Wall</text>
        <!-- Phase Vector -->
        <circle cx="96" cy="78" r="7" fill="${CARD}" stroke="${POS}" stroke-width="1.5"/>
        <path d="M 103 74 Q 124 58 176 74" fill="none" stroke="${POS}" stroke-width="1.8"/>
        <polygon points="180,75 172,70 173,78" fill="${POS}"/>
        <circle cx="192" cy="78" r="6" fill="none" stroke="${POS}" stroke-width="1.4" stroke-dasharray="2 2"/>
        <text x="226" y="42" fill="${INK}" font-size="10" font-family="Geist Mono, monospace">Jump into ${ramp}</text>
        <text x="226" y="60" fill="${SUB}" font-size="10" font-family="Geist Mono, monospace">Break (${pick})</text>
        <text x="226" y="78" fill="${POS}" font-size="10" font-family="Geist Mono, monospace">Phase through</text>
      </svg>`;
  }

  function fnTarp(label, binds) {
    const floor = esc((binds && binds.floor) || 'Floor');
    const wall = esc((binds && binds.wall) || 'Wall');
    return `
      <svg viewBox="0 0 320 116" role="img" aria-label="${esc(label)}">
        <!-- 3 sequential tarp tiles -->
        <rect x="28" y="34" width="52" height="48" rx="3" fill="${CARD}" stroke="rgba(237,237,237,0.22)"/>
        <rect x="84" y="34" width="52" height="48" rx="3" fill="${CARD}" stroke="rgba(237,237,237,0.3)"/>
        <rect x="140" y="34" width="52" height="48" rx="3" fill="rgba(56,189,248,0.1)" stroke="${FN}" stroke-width="1.5"/>
        <!-- Lobby-side wall highlighted -->
        <line x1="28" y1="34" x2="192" y2="34" stroke="${FN}" stroke-width="2.4"/>
        <!-- Movement arrow -->
        <line x1="40" y1="58" x2="178" y2="58" stroke="${POS}" stroke-width="1.8"/>
        <polygon points="182,58 174,54 174,62" fill="${POS}"/>
        <text x="110" y="24" text-anchor="middle" fill="${FN}" font-size="9" font-family="Geist Mono, monospace">Lobby-side ${wall}</text>
        <text x="110" y="98" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">Zone pull direction</text>
        <text x="210" y="46" fill="${INK}" font-size="10" font-family="Geist Mono, monospace">${floor} down+up</text>
        <text x="210" y="64" fill="${SUB}" font-size="10" font-family="Geist Mono, monospace">${wall} 90deg side</text>
        <text x="210" y="82" fill="${POS}" font-size="10" font-family="Geist Mono, monospace">Reuse old builds</text>
      </svg>`;
  }

  function renderFortnite(skill, binds) {
    const id = skill.id;
    let svg = '';
    let caption = 'Tactical schematic';

    if (id.includes('peanut') || id === 'scroll-reset-bait') {
      svg = fnEditGrid([1, 2, 5], 'M 58 30 L 86 30 L 86 58', 'PB 3-tile edit', binds);
      caption = '3x3 edit tiles + left cover sightline';
    } else if (id.includes('dorito')) {
      svg = fnEditGrid([5, 7, 8], 'M 86 58 L 86 86 L 58 86', 'Dorito 3-tile', binds);
      caption = '3x3 edit tiles — grounded walk peek';
    } else if (id.includes('door')) {
      svg = fnEditGrid([5, 8], 'M 86 58 L 86 86', 'Right door', binds);
      caption = '3x3 edit tiles — tight right door';
    } else if (id.includes('window') || id.includes('crouch-reset')) {
      svg = fnEditGrid([4], '', 'Center window', binds);
      caption = '3x3 edit tile — left-hugging window';
    } else if (skill.category === 'Edit Resets') {
      svg = fnEditGrid([0, 1, 4], 'M 30 30 L 58 30 L 58 58', 'Inner tile drag', binds);
      caption = '3x3 edit crosshair path + reset';
    } else if (skill.category === 'Retakes') {
      svg = fnRetake(skill.title, binds);
      caption = 'Vertical build sequence & protection';
    } else if (skill.category === 'Pre-Fires') {
      svg = fnPrefire(skill.title, binds);
      caption = 'Wall-break timing window';
    } else if (skill.category === 'Escape Pressure') {
      svg = fnEscape(skill.title, binds);
      caption = 'Anti-pressure 2x1 escape floorplan';
    } else if (skill.category === 'Piece Control') {
      svg = fnPieceBox(skill.title, binds);
      caption = 'Cone-first piece control blueprint';
    } else if (skill.category === 'Box Fighting & Exploits') {
      svg = fnExploit(skill.title, binds);
      caption = 'Phase / wall-claim angle diagram';
    } else if (skill.category === 'Tarp & Endgame') {
      svg = fnTarp(skill.title, binds);
      caption = 'Endgame tarp movement blueprint';
    } else {
      svg = fnEditGrid([1, 2, 5], 'M 58 30 L 86 30 L 86 58', 'Right-hand peek angle', binds);
      caption = 'Right-shoulder cover alignment';
    }

    return { svg, caption, video: videoUrl('fn', skill) };
  }

  /* ==================== ROCKET LEAGUE SCHEMATICS (WITH LIVE L3 STICK COMPASS) ==================== */
  function polarPoint(cx, cy, r, clockDeg) {
    // 0 deg = 12 o'clock (up), 90 = 3 o'clock (right), 180 = 6 o'clock (down)
    const rad = (clockDeg - 90) * Math.PI / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function rlStickCompass(spec, platform) {
    const stickName = platform === 'xbox' ? 'LS' : 'L3';
    const cx = 56, cy = 56, r = 34;
    const p1 = spec.from === null ? [cx, cy] : polarPoint(cx, cy, r - 6, spec.from);
    const p2 = spec.to === null ? [cx, cy] : polarPoint(cx, cy, r - 6, spec.to);

    return `
      <!-- L3 Analog Stick Compass -->
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${CARD}" stroke="rgba(237,237,237,0.18)" stroke-width="1.3"/>
      <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="${GRID}" stroke-width="1"/>
      <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${GRID}" stroke-width="1"/>
      <text x="${cx}" y="14" text-anchor="middle" fill="${MUTED}" font-size="8.5" font-family="Geist Mono, monospace">${stickName} Up</text>
      <text x="${cx}" y="106" text-anchor="middle" fill="${MUTED}" font-size="8.5" font-family="Geist Mono, monospace">${stickName} Down</text>
      <text x="12" y="59" text-anchor="middle" fill="${MUTED}" font-size="8.5" font-family="Geist Mono, monospace">L</text>
      <text x="100" y="59" text-anchor="middle" fill="${MUTED}" font-size="8.5" font-family="Geist Mono, monospace">R</text>
      <!-- Start point (Step 1) -->
      <circle cx="${p1[0].toFixed(1)}" cy="${p1[1].toFixed(1)}" r="5" fill="${RL}" stroke="${INK}" stroke-width="1.2"/>
      ${spec.to !== undefined ? `
        <line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${POS}" stroke-width="1.8" stroke-dasharray="3 2"/>
        <circle cx="${p2[0].toFixed(1)}" cy="${p2[1].toFixed(1)}" r="4.5" fill="${POS}"/>
      ` : ''}
      <line x1="116" y1="16" x2="116" y2="100" stroke="${GRID}" stroke-width="1"/>
    `;
  }

  function rlMotionDiagram(spec, binds, platform) {
    const jump = esc((binds && binds.jump) || 'Jump');
    const boost = esc((binds && binds.boost) || 'Boost');
    const dar = esc((binds && binds.darLeft) || 'DAR-L');
    const slide = esc((binds && binds.powerslide) || 'Slide');

    const compass = rlStickCompass(spec, platform);
    let rightPane = '';

    if (spec.scene === 'aerial') {
      rightPane = `
        <line x1="130" y1="92" x2="344" y2="92" stroke="${GRID}" stroke-width="1"/>
        <path d="M 142 88 Q 204 60 282 28" fill="none" stroke="${RL}" stroke-width="2" stroke-dasharray="4 3"/>
        <!-- Car tilted 32 deg -->
        <g transform="translate(192,62) rotate(-32)">
          <rect x="-14" y="-6" width="28" height="12" rx="3" fill="${CARD}" stroke="${INK}" stroke-width="1.4"/>
          <line x1="-18" y1="0" x2="-27" y2="0" stroke="${RL}" stroke-width="2" stroke-linecap="round"/>
        </g>
        <circle cx="294" cy="26" r="11" fill="${CARD}" stroke="${POS}" stroke-width="1.5"/>
        <text x="278" y="82" text-anchor="middle" fill="${SUB}" font-size="9.5" font-family="Geist Mono, monospace">${esc(spec.note)}</text>
        <text x="134" y="24" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">${jump} + ${boost}</text>
      `;
    } else if (spec.scene === 'reset') {
      rightPane = `
        <!-- Ball & Upside-down 4-wheel slap -->
        <circle cx="222" cy="42" r="20" fill="${CARD}" stroke="rgba(237,237,237,0.35)" stroke-width="1.5"/>
        <path d="M 208 58 Q 222 66 236 58" fill="none" stroke="${POS}" stroke-width="2.2"/>
        <!-- Upside down car below -->
        <g transform="translate(222,74) rotate(-18)">
          <rect x="-16" y="-5" width="32" height="10" rx="3" fill="${CARD}" stroke="${RL}" stroke-width="1.5"/>
          <circle cx="-10" cy="-6" r="2.2" fill="${POS}"/>
          <circle cx="10" cy="-6" r="2.2" fill="${POS}"/>
        </g>
        <text x="222" y="104" text-anchor="middle" fill="${POS}" font-size="9" font-family="Geist Mono, monospace">4 wheels slap bottom (no gas)</text>
        <text x="130" y="24" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">${dar} flip</text>
      `;
    } else if (spec.scene === 'wall') {
      rightPane = `
        <!-- Side wall curve to air -->
        <path d="M 136 96 L 172 96 Q 190 96 190 78 L 190 18" fill="none" stroke="rgba(237,237,237,0.35)" stroke-width="2"/>
        <path d="M 188 64 Q 232 22 282 40" fill="none" stroke="${RL}" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="284" cy="40" r="10" fill="${CARD}" stroke="${POS}" stroke-width="1.5"/>
        <circle cx="190" cy="64" r="4" fill="${RL}"/>
        <text x="236" y="74" text-anchor="middle" fill="${INK}" font-size="9.5" font-family="Geist Mono, monospace">Match speed</text>
        <text x="236" y="90" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">${esc(spec.note)}</text>
      `;
    } else if (spec.scene === 'flick') {
      rightPane = `
        <line x1="130" y1="92" x2="306" y2="92" stroke="${GRID}" stroke-width="1"/>
        <!-- Car hood + ball sweet spot -->
        <rect x="148" y="76" width="46" height="14" rx="4" fill="${CARD}" stroke="${INK}" stroke-width="1.4"/>
        <circle cx="182" cy="62" r="11" fill="${CARD}" stroke="${RL}" stroke-width="1.5"/>
        <path d="M 192 54 Q 240 20 294 28" fill="none" stroke="${POS}" stroke-width="1.8" stroke-dasharray="4 3"/>
        <polygon points="296,28 288,24 289,32" fill="${POS}"/>
        <text x="220" y="106" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">${esc(spec.note)}</text>
      `;
    } else if (spec.scene === 'dash') {
      rightPane = `
        <line x1="130" y1="88" x2="306" y2="88" stroke="${GRID}" stroke-width="1.4"/>
        <!-- Tilted car rear wheels kissing turf -->
        <g transform="translate(186,75) rotate(-18)">
          <rect x="-18" y="-6" width="36" height="12" rx="3" fill="${CARD}" stroke="${INK}" stroke-width="1.4"/>
          <circle cx="-12" cy="7" r="3" fill="${POS}"/>
          <circle cx="12" cy="7" r="3" fill="${MUTED}"/>
        </g>
        <line x1="214" y1="74" x2="288" y2="74" stroke="${RL}" stroke-width="2"/>
        <polygon points="292,74 284,70 284,78" fill="${RL}"/>
        <text x="218" y="32" text-anchor="middle" fill="${INK}" font-size="9.5" font-family="Geist Mono, monospace">${esc(spec.note)}</text>
        <text x="218" y="104" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">${jump} + ${slide}</text>
      `;
    } else if (spec.scene === 'defense') {
      rightPane = `
        <!-- Goal mouth on left, backpost arc -->
        <rect x="134" y="34" width="12" height="50" rx="2" fill="none" stroke="${NEG}" stroke-width="1.6"/>
        <path d="M 284 22 Q 214 96 156 76" fill="none" stroke="${POS}" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="164" cy="74" r="5" fill="${POS}"/>
        <circle cx="236" cy="36" r="8" fill="${CARD}" stroke="${RL}" stroke-width="1.4"/>
        <line x1="230" y1="42" x2="286" y2="88" stroke="${RL}" stroke-width="1.4" stroke-dasharray="3 3"/>
        <text x="220" y="106" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">${esc(spec.note)}</text>
      `;
    } else {
      // Speedflip / Half-flip / DAR clean motion arrow
      rightPane = `
        <line x1="130" y1="88" x2="306" y2="88" stroke="${GRID}" stroke-width="1"/>
        <path d="M 140 76 C 184 36, 232 36, 286 72" fill="none" stroke="${RL}" stroke-width="2"/>
        <polygon points="290,74 282,67 281,75" fill="${RL}"/>
        <circle cx="144" cy="74" r="4.5" fill="${RL}"/>
        <circle cx="212" cy="46" r="4.5" fill="${POS}"/>
        <text x="212" y="32" text-anchor="middle" fill="${POS}" font-size="9.5" font-family="Geist Mono, monospace">${esc(spec.note)}</text>
        <text x="216" y="104" text-anchor="middle" fill="${MUTED}" font-size="9" font-family="Geist Mono, monospace">${dar} + ${slide}</text>
      `;
    }

    return `<svg viewBox="0 0 360 116" role="img" aria-label="${esc(spec.caption)}">${compass}${rightPane}</svg>`;
  }

  function renderRL(skill, binds, platform) {
    const id = skill.id;
    const stick = platform === 'xbox' ? 'LS' : 'L3';
    let spec;

    if (id === 'speedflip') {
      spec = { from: 330, to: 180, scene: 'cancel', note: 'Cancel <50ms', caption: `${stick} 11:00 -> ${stick} 6:00 flip cancel` };
    } else if (id === 'half-flip') {
      spec = { from: 180, to: 0, scene: 'cancel', note: 'Cancel + Roll', caption: `${stick} Down -> ${stick} Up cancel + DAR` };
    } else if (id === 'fast-aerial') {
      spec = { from: 180, to: null, scene: 'aerial', note: 'Release before J2', caption: `${stick} Down -> ${stick} Neutral before 2nd jump` };
    } else if (id.includes('dar') || skill.category === 'Air Roll (DAR)') {
      spec = { from: 135, to: 45, scene: 'aerial', note: 'Roof taps only', caption: `${stick} Neutral default; micro-tap 4:30 / 1:30` };
    } else if (id.includes('reset')) {
      spec = { from: 180, to: 330, scene: 'reset', note: '4-wheel slap', caption: 'Upside-down 4-wheel contact + delayed scoop' };
    } else if (id.includes('musty') || id.includes('breezi')) {
      spec = { from: 0, to: 180, scene: 'flick', note: 'Tip past 90deg -> Backflip', caption: `${stick} Up past 90deg -> ${stick} Down backflip` };
    } else if (id.includes('45-degree')) {
      spec = { from: 270, to: 135, scene: 'flick', note: 'Yaw 45deg -> Diag backflip', caption: `${stick} Left yaw -> ${stick} 4:30 diagonal flip` };
    } else if (id.includes('dash')) {
      spec = { from: 180, to: 0, scene: 'dash', note: 'Rear wheels -> Forward dash', caption: `${stick} Down tilt -> ${stick} Up on touchdown` };
    } else if (skill.category === 'Wall & Ceiling' || id.includes('wall-air')) {
      spec = { from: 0, to: 45, scene: 'wall', note: 'Soft 1st touch', caption: 'Sidewall pop angle & aerial carry' };
    } else if (skill.category === 'Defense & Recovery') {
      spec = { from: 270, to: 90, scene: 'defense', note: 'Backpost -> Corner clear', caption: 'Backpost shadow arc & corner clear' };
    } else if (skill.category === 'Flicks & Dribbles') {
      spec = { from: 0, to: 30, scene: 'flick', note: 'Front-third hood carry', caption: `${stick} smooth balance -> flick release` };
    } else if (skill.category === 'Shooting & Touches') {
      spec = { from: 330, to: 0, scene: 'flick', note: 'Hit 0.05s after bounce', caption: 'Half-volley & bumper corner contact' };
    } else {
      spec = { from: 180, to: 0, scene: 'aerial', note: 'Feather boost', caption: `${stick} pitch control & aerial trajectory` };
    }

    return {
      svg: rlMotionDiagram(spec, binds, platform),
      caption: spec.caption,
      video: videoUrl('rl', skill)
    };
  }

  return {
    videoUrl,
    renderFortnite,
    renderRL
  };
})();
