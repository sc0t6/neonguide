/* NeonGuide — Core Utilities, Hardware Icons & Bind Chip Engine */
window.NeonCore = (() => {
  const MODE_KEY = 'neonguide_reading_mode';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadJSON(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function showToast(msg) {
    let toast = document.getElementById('ng-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'ng-toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function copyText(text, label = 'Copied') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`${label}: ${text}`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`${label}: ${text}`);
    } catch {
      showToast(`Copy: ${text}`);
    }
    document.body.removeChild(ta);
  }

  /* Unified 16px / 1.5px stroke Lucide-style UI icons */
  function uiIcon(name) {
    const paths = {
      check: '<polyline points="4 8.5 7 11.5 12.5 5"/>',
      x: '<line x1="4.5" y1="4.5" x2="11.5" y2="11.5"/><line x1="11.5" y1="4.5" x2="4.5" y2="11.5"/>',
      play: '<polygon points="5.5 3.5 13 8 5.5 12.5 5.5 3.5"/>',
      plus: '<line x1="8" y1="3.5" x2="8" y2="12.5"/><line x1="3.5" y1="8" x2="12.5" y2="8"/>',
      lock: '<rect x="3.5" y="7.5" width="9" height="6" rx="1.5"/><path d="M5.5 7.5V5.5a2.5 2.5 0 0 1 5 0v2"/>',
      search: '<circle cx="7" cy="7" r="4.5"/><line x1="10.5" y1="10.5" x2="14" y2="14"/>',
      target: '<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2"/>',
      copy: '<rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.5"/><path d="M3.5 10.5H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h6.5a1 1 0 0 1 1 1v.5"/>',
      arrowRight: '<line x1="3.5" y1="8" x2="12.5" y2="8"/><polyline points="9 4.5 12.5 8 9 11.5"/>',
      sliders: '<line x1="2.5" y1="4.5" x2="13.5" y2="4.5"/><circle cx="6" cy="4.5" r="1.5" fill="var(--surface-bg)"/><line x1="2.5" y1="11.5" x2="13.5" y2="11.5"/><circle cx="10.5" cy="11.5" r="1.5" fill="var(--surface-bg)"/>',
      keyboard: '<rect x="2" y="4" width="12" height="8" rx="1.5"/><line x1="4.5" y1="7" x2="5.5" y2="7"/><line x1="7.5" y1="7" x2="8.5" y2="7"/><line x1="10.5" y1="7" x2="11.5" y2="7"/><line x1="5" y1="9.5" x2="11" y2="9.5"/>',
      gamepad: '<path d="M4.5 5.5h7a2.5 2.5 0 0 1 2.4 3.2l-.6 2.2a1.5 1.5 0 0 1-2.5.6L9.5 10h-3l-1.3 1.5a1.5 1.5 0 0 1-2.5-.6l-.6-2.2A2.5 2.5 0 0 1 4.5 5.5z"/><line x1="5" y1="8" x2="7" y2="8"/><line x1="6" y1="7" x2="6" y2="9"/><circle cx="10.5" cy="7.5" r=".6" fill="currentColor"/><circle cx="11.5" cy="8.5" r=".6" fill="currentColor"/>'
    };
    return `<svg class="icon" viewBox="0 0 16 16" aria-hidden="true">${paths[name] || ''}</svg>`;
  }

  /* Analog Stick Direction SVG (L3/LS Up, Down, Left, Right, Clock angles, Neutral) */
  function stickSvg(dirKey) {
    const vectors = {
      up:        { dx: 0,    dy: -4.2, arrow: 'M9 3.2 L7.2 5.3 M9 3.2 L10.8 5.3' },
      down:      { dx: 0,    dy: 4.2,  arrow: 'M9 14.8 L7.2 12.7 M9 14.8 L10.8 12.7' },
      left:      { dx: -4.2, dy: 0,    arrow: 'M3.2 9 L5.3 7.2 M3.2 9 L5.3 10.8' },
      right:     { dx: 4.2,  dy: 0,    arrow: 'M14.8 9 L12.7 7.2 M14.8 9 L12.7 10.8' },
      upleft:    { dx: -3.1, dy: -3.1, arrow: 'M4.4 4.4 L7.1 4.6 M4.4 4.4 L4.6 7.1' },
      upright:   { dx: 3.1,  dy: -3.1, arrow: 'M13.6 4.4 L10.9 4.6 M13.6 4.4 L13.4 7.1' },
      downleft:  { dx: -3.1, dy: 3.1,  arrow: 'M4.4 13.6 L7.1 13.4 M4.4 13.6 L4.6 10.9' },
      downright: { dx: 3.1,  dy: 3.1,  arrow: 'M13.6 13.6 L10.9 13.4 M13.6 13.6 L13.4 10.9' },
      neutral:   { dx: 0,    dy: 0,    arrow: '' }
    };
    const v = vectors[dirKey] || vectors.neutral;
    const cx = (9 + v.dx).toFixed(1);
    const cy = (9 + v.dy).toFixed(1);
    const puckFill = dirKey === 'neutral' ? '#a1a1a6' : 'var(--accent)';
    return `<svg viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="7.5" fill="#141415" stroke="rgba(237,237,237,0.22)" stroke-width="1.2"/>
      ${dirKey !== 'neutral' ? `<line x1="9" y1="9" x2="${cx}" y2="${cy}" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>` : ''}
      <circle cx="${cx}" cy="${cy}" r="${dirKey === 'neutral' ? '2.8' : '2.4'}" fill="${puckFill}"/>
      ${v.arrow ? `<path d="${v.arrow}" fill="none" stroke="var(--accent)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
    </svg>`;
  }

  /* PlayStation & Xbox Hardware Button Icons */
  function controllerButtonSvg(val) {
    const v = String(val || '').trim();
    // PlayStation face buttons
    if (v === '✕' || v === 'Cross') {
      return `<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5" fill="#141415" stroke="var(--ps-cross)" stroke-width="1.4"/><path d="M6.2 6.2L11.8 11.8M11.8 6.2L6.2 11.8" stroke="var(--ps-cross)" stroke-width="1.6" stroke-linecap="round"/></svg>`;
    }
    if (v === '○' || v === 'Circle') {
      return `<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5" fill="#141415" stroke="var(--ps-circle)" stroke-width="1.4"/><circle cx="9" cy="9" r="3.4" fill="none" stroke="var(--ps-circle)" stroke-width="1.5"/></svg>`;
    }
    if (v === '□' || v === 'Square') {
      return `<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5" fill="#141415" stroke="var(--ps-square)" stroke-width="1.4"/><rect x="6" y="6" width="6" height="6" rx="0.6" fill="none" stroke="var(--ps-square)" stroke-width="1.5"/></svg>`;
    }
    if (v === '△' || v === 'Triangle') {
      return `<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5" fill="#141415" stroke="var(--ps-triangle)" stroke-width="1.4"/><polygon points="9,5.3 12.6,11.6 5.4,11.6" fill="none" stroke="var(--ps-triangle)" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
    }
    // Xbox face buttons
    if (v === 'A' || v === 'B' || v === 'X' || v === 'Y') {
      const colors = { A: 'var(--xb-a)', B: 'var(--xb-b)', X: 'var(--xb-x)', Y: 'var(--xb-y)' };
      return `<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5" fill="#141415" stroke="${colors[v]}" stroke-width="1.4"/><text x="9" y="12.2" text-anchor="middle" fill="${colors[v]}" font-size="9.5" font-weight="600" font-family="Geist Mono, monospace">${v}</text></svg>`;
    }
    // Bumpers (L1, R1, LB, RB)
    if (/^(L1|R1|LB|RB)$/.test(v)) {
      const isLeft = v.startsWith('L');
      const d = isLeft
        ? 'M2.5 11.5V8.5C2.5 6 4.5 5 7.5 5H15.5V11.5C15.5 12.2 15 12.8 14.2 12.8H3.8C3 12.8 2.5 12.2 2.5 11.5Z'
        : 'M15.5 11.5V8.5C15.5 6 13.5 5 10.5 5H2.5V11.5C2.5 12.2 3 12.8 3.8 12.8H14.2C15 12.8 15.5 12.2 15.5 11.5Z';
      return `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="${d}" fill="#141415" stroke="#a1a1a6" stroke-width="1.3"/></svg>`;
    }
    // Triggers (L2, R2, LT, RT)
    if (/^(L2|R2|LT|RT)$/.test(v)) {
      const isLeft = v.startsWith('L');
      const d = isLeft
        ? 'M4.5 3.5H13.5V11.5C13.5 13.3 12 14.5 9.5 14.5H6C4.8 14.5 4 13.5 4 12.2L4.5 3.5Z'
        : 'M13.5 3.5H4.5V11.5C4.5 13.3 6 14.5 8.5 14.5H12C13.2 14.5 14 13.5 14 12.2L13.5 3.5Z';
      return `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="${d}" fill="#141415" stroke="var(--accent)" stroke-width="1.3"/></svg>`;
    }
    // Clickable sticks (L3, R3, LS, RS)
    if (/^(L3|R3|LS|RS)$/.test(v)) {
      return `<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7" fill="#141415" stroke="#a1a1a6" stroke-width="1.3"/><circle cx="9" cy="9" r="3.2" fill="none" stroke="#ededed" stroke-width="1.3"/></svg>`;
    }
    // D-Pad
    if (/^D-(Up|Down|Left|Right)$/.test(v)) {
      const hi = {
        'D-Up': '<rect x="7" y="2.5" width="4" height="5" rx="1" fill="var(--accent)"/>',
        'D-Down': '<rect x="7" y="10.5" width="4" height="5" rx="1" fill="var(--accent)"/>',
        'D-Left': '<rect x="2.5" y="7" width="5" height="4" rx="1" fill="var(--accent)"/>',
        'D-Right': '<rect x="10.5" y="7" width="5" height="4" rx="1" fill="var(--accent)"/>'
      }[v];
      return `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M7 2.5H11V7H15.5V11H11V15.5H7V11H2.5V7H7V2.5Z" fill="#141415" stroke="rgba(237,237,237,0.3)" stroke-width="1.1"/>${hi}</svg>`;
    }
    return '';
  }

  /* Mouse Hardware Icon for KBM (LMB, RMB, MB4, MB5, MWheelDown, MWheelUp) */
  function mouseButtonSvg(val) {
    const v = String(val || '').trim();
    if (!/^(LMB|RMB|MMB|MB4|MB5|MWheelDown|MWheelUp)$/.test(v)) return '';
    let highlight = '';
    if (v === 'LMB') highlight = '<path d="M5 7V5.5A4 4 0 0 1 9 2.2V7Z" fill="var(--accent)"/>';
    else if (v === 'RMB') highlight = '<path d="M13 7V5.5A4 4 0 0 0 9 2.2V7Z" fill="var(--accent)"/>';
    else if (v === 'MMB') highlight = '<rect x="8.1" y="3.8" width="1.8" height="3.2" rx="0.9" fill="var(--accent)"/>';
    else if (v === 'MB4') highlight = '<rect x="3.2" y="9.2" width="1.6" height="2.8" rx="0.8" fill="var(--accent)"/>';
    else if (v === 'MB5') highlight = '<rect x="3.2" y="6.2" width="1.6" height="2.8" rx="0.8" fill="var(--accent)"/>';
    else if (v === 'MWheelDown') highlight = '<line x1="9" y1="3.6" x2="9" y2="7.2" stroke="var(--accent)" stroke-width="1.5"/><polyline points="7.5 6 9 7.6 10.5 6" fill="none" stroke="var(--accent)" stroke-width="1.3"/>';
    else if (v === 'MWheelUp') highlight = '<line x1="9" y1="7.4" x2="9" y2="3.8" stroke="var(--accent)" stroke-width="1.5"/><polyline points="7.5 5.2 9 3.6 10.5 5.2" fill="none" stroke="var(--accent)" stroke-width="1.3"/>';
    return `<svg viewBox="0 0 18 18" aria-hidden="true">
      <rect x="4.6" y="2" width="8.8" height="14" rx="4.4" fill="#141415" stroke="rgba(237,237,237,0.34)" stroke-width="1.2"/>
      <line x1="4.8" y1="7.2" x2="13.2" y2="7.2" stroke="rgba(237,237,237,0.22)" stroke-width="1"/>
      <line x1="9" y1="2.2" x2="9" y2="7.2" stroke="rgba(237,237,237,0.22)" stroke-width="1"/>
      ${highlight}
    </svg>`;
  }

  /* Render a single hardware chip (controller button, L3 stick direction, mouse, or keycap) */
  function renderChip(value, opts = {}) {
    const val = String(value || '').trim();
    const platform = opts.platform || 'ps';
    const isAction = opts.isAction !== false;

    // Directional stick tokens: e.g. "L3 Up", "L3 11:00", "L3 Neutral", "LS Down"
    const stickMatch = /^(L3|LS|R3|RS)\s+(.+)$/i.exec(val);
    if (stickMatch) {
      const rawStick = stickMatch[1].toUpperCase();
      const stickLabel = rawStick.startsWith('L')
        ? (platform === 'xbox' ? 'LS' : 'L3')
        : (platform === 'xbox' ? 'RS' : 'R3');
      const dirText = stickMatch[2].trim();
      const lower = dirText.toLowerCase();
      let dirKey = 'neutral';
      if (/11:00|10:30|up-?left|↖/.test(lower)) dirKey = 'upleft';
      else if (/1:00|1:30|up-?right|↗/.test(lower)) dirKey = 'upright';
      else if (/7:30|8:00|down-?left|↙/.test(lower)) dirKey = 'downleft';
      else if (/4:30|5:00|down-?right|↘/.test(lower)) dirKey = 'downright';
      else if (/up|12:00|forward|↑/.test(lower)) dirKey = 'up';
      else if (/down|6:00|back|↓/.test(lower)) dirKey = 'down';
      else if (/left|9:00|←/.test(lower)) dirKey = 'left';
      else if (/right|3:00|→/.test(lower)) dirKey = 'right';
      else dirKey = 'neutral';

      return `<kbd class="hw-chip hw-stick">${stickSvg(dirKey)}<span>${escapeHtml(stickLabel)} ${escapeHtml(dirText)}</span></kbd>`;
    }

    // Controller hardware button icon
    if (opts.mode === 'controller') {
      const btnSvg = controllerButtonSvg(val);
      if (btnSvg) {
        const isFace = /^(✕|○|□|△|A|B|X|Y)$/.test(val);
        const labelMap = { '✕': 'Cross', '○': 'Circle', '□': 'Square', '△': 'Triangle' };
        const aria = labelMap[val] || val;
        return `<kbd class="hw-chip ${isAction ? 'hw-action' : ''} ${isFace ? 'hw-face' : 'hw-btn-round'}" title="${escapeHtml(aria)}" aria-label="${escapeHtml(aria)}">${btnSvg}${isFace ? '' : `<span>${escapeHtml(val)}</span>`}</kbd>`;
      }
    }

    // KBM mouse button icon
    const mSvg = mouseButtonSvg(val);
    if (mSvg) {
      return `<kbd class="hw-chip ${isAction ? 'hw-action' : ''}">${mSvg}<span>${escapeHtml(val)}</span></kbd>`;
    }

    return `<kbd class="hw-chip ${isAction ? 'hw-action' : ''}"><span>${escapeHtml(val)}</span></kbd>`;
  }

  /* Directional stick placeholder dictionary (for {{l3Up}}, {{l3Down}}, etc.) */
  const STICK_PLACEHOLDERS = {
    l3Up: 'L3 Up',
    l3Down: 'L3 Down',
    l3Left: 'L3 Left',
    l3Right: 'L3 Right',
    l3UpLeft: 'L3 11:00',
    l3UpRight: 'L3 1:30',
    l3DownLeft: 'L3 7:30',
    l3DownRight: 'L3 4:30',
    l3Neutral: 'L3 Neutral',
    l3Forward: 'L3 Up',
    l3Back: 'L3 Down'
  };

  /**
   * Replace {{bindKey}} and explicit stick tokens (L3 Up / L3 11:00 / etc.)
   * with tactile hardware input chips.
   */
  function renderBinds(text, binds, opts = {}) {
    const safe = escapeHtml(text);
    // 1. Replace {{key}} placeholders
    let out = safe.replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (STICK_PLACEHOLDERS[key]) {
        return renderChip(STICK_PLACEHOLDERS[key], opts);
      }
      const val = binds && binds[key] ? binds[key] : key.toUpperCase();
      return renderChip(val, { ...opts, isAction: true });
    });

    // 2. Also highlight any explicit controller directional stick phrases written inline
    if (opts.mode === 'controller') {
      out = out.replace(
        /\b(L3|LS)\s+(Up-Left|Up-Right|Down-Left|Down-Right|Up|Down|Left|Right|Neutral|12:00|11:00|10:30|1:00|1:30|3:00|4:30|5:30|6:00|7:30|9:00)\b/g,
        (match) => renderChip(match, opts)
      );
    }

    return out;
  }

  /* Reading Mode (Complex vs ADHD) */
  function getMode() {
    const saved = localStorage.getItem(MODE_KEY);
    return saved === 'adhd' ? 'adhd' : 'complex';
  }

  function applyMode(mode) {
    const clean = mode === 'adhd' ? 'adhd' : 'complex';
    localStorage.setItem(MODE_KEY, clean);
    document.body.classList.toggle('mode-adhd', clean === 'adhd');
    document.body.classList.toggle('mode-complex', clean !== 'adhd');
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === clean);
    });
  }

  function initModeSwitch() {
    applyMode(getMode());
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyMode(btn.dataset.mode);
        showToast(
          btn.dataset.mode === 'adhd'
            ? 'ADHD mode active — concise action steps'
            : 'Complex mode active — full breakdown'
        );
      });
    });
  }

  function formatKeyEvent(e) {
    const code = e.code || '';
    const key = e.key || '';
    if (code === 'Space') return 'Space';
    if (code === 'ShiftLeft') return 'L-Shift';
    if (code === 'ShiftRight') return 'R-Shift';
    if (code === 'ControlLeft') return 'L-Ctrl';
    if (code === 'ControlRight') return 'R-Ctrl';
    if (code === 'AltLeft') return 'L-Alt';
    if (code === 'AltRight') return 'R-Alt';
    if (code === 'CapsLock') return 'Caps';
    if (code === 'Tab') return 'Tab';
    if (code.startsWith('Key')) return code.slice(3);
    if (code.startsWith('Digit')) return code.slice(5);
    return key.length === 1 ? key.toUpperCase() : key;
  }

  function formatMouseButton(button) {
    if (button === 0) return 'LMB';
    if (button === 1) return 'MMB';
    if (button === 2) return 'RMB';
    if (button === 3) return 'MB4';
    if (button === 4) return 'MB5';
    return `MB${button + 1}`;
  }

  return {
    escapeHtml,
    loadJSON,
    saveJSON,
    showToast,
    copyText,
    uiIcon,
    stickSvg,
    controllerButtonSvg,
    mouseButtonSvg,
    renderChip,
    renderBinds,
    getMode,
    applyMode,
    initModeSwitch,
    formatKeyEvent,
    formatMouseButton
  };
})();
