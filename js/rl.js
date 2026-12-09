/* NeonGuide — Rocket League Controller Page Controller */
(() => {
  const STORAGE_BINDS = 'neonguide_rl_binds';
  const STORAGE_PLATFORM = 'neonguide_rl_platform';
  const STORAGE_CUSTOM = 'neonguide_rl_custom_skills';
  const STORAGE_CHECKS = 'neonguide_rl_checks';

  const data = window.RL_DATA;
  const core = window.NeonCore;
  const vis = window.NeonVisuals;

  let platform = localStorage.getItem(STORAGE_PLATFORM) === 'xbox' ? 'xbox' : 'ps';
  let binds = core.loadJSON(STORAGE_BINDS, {});
  let activeCategory = 'All';
  let activeDiff = 'all';
  let searchQuery = '';
  let activeRoutine = 'warmup15';
  let customSkills = core.loadJSON(STORAGE_CUSTOM, ['fast-aerial', 'half-flip', 'speedflip']);
  let checkedItems = core.loadJSON(STORAGE_CHECKS, {});
  let customPackId = 'ultimate-warmup';
  let customDuration = '30';
  let editingBinds = false;

  const els = {};

  function bindOpts() {
    return { mode: 'controller', platform };
  }

  function isBindsComplete(obj = binds) {
    return data.bindFields
      .filter(f => f.required)
      .every(f => obj[f.key] && String(obj[f.key]).trim().length > 0 && obj[f.key] !== 'Unbound');
  }

  function init() {
    core.initModeSwitch();

    els.bindsPanel = document.getElementById('binds-panel');
    els.bindsFormWrap = document.getElementById('binds-form-wrap');
    els.bindsSummaryWrap = document.getElementById('binds-summary-wrap');
    els.bindsSummary = document.getElementById('binds-summary');
    els.bindsGrid = document.getElementById('binds-grid');
    els.bindsStatus = document.getElementById('binds-status');
    els.stickLegendChips = document.getElementById('stick-legend-chips');
    els.gatedWrapper = document.getElementById('gated-wrapper');
    els.skillSearch = document.getElementById('skill-search');
    els.diffFilter = document.getElementById('diff-filter');
    els.skillCount = document.getElementById('skill-count');
    els.filterBar = document.getElementById('filter-bar');
    els.skillsGrid = document.getElementById('skills-grid');
    els.routineTabs = document.getElementById('routine-tabs');
    els.routineBody = document.getElementById('routine-body');
    els.packsList = document.getElementById('packs-list');

    editingBinds = !isBindsComplete();

    updatePlatformUI();
    buildBindSelectors();
    bindGlobalEvents();
    renderAll();
  }

  function updatePlatformUI() {
    document.querySelectorAll('.platform-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.platform === platform);
    });
  }

  function translateBindsOnPlatformSwitch(fromPlat, toPlat) {
    if (fromPlat === toPlat) return;
    const fromOpts = data.buttonOptions[fromPlat];
    const toOpts = data.buttonOptions[toPlat];
    const next = {};
    Object.keys(binds).forEach(k => {
      const idx = fromOpts.indexOf(binds[k]);
      next[k] = idx >= 0 ? toOpts[idx] : binds[k];
    });
    binds = next;
    if (isBindsComplete()) core.saveJSON(STORAGE_BINDS, binds);
  }

  function buildBindSelectors() {
    const opts = data.buttonOptions[platform];
    els.bindsGrid.innerHTML = data.bindFields.map(f => {
      const current = binds[f.key] || '';
      return `
        <div class="bind-field">
          <label for="rl-bind-${f.key}">
            <span>${f.label}</span>
            ${f.required ? '<span class="req">*</span>' : ''}
          </label>
          <select id="rl-bind-${f.key}" data-bind-key="${f.key}" class="bind-input">
            <option value="">Select</option>
            ${opts.map(opt => `<option value="${core.escapeHtml(opt)}" ${current === opt ? 'selected' : ''}>${core.escapeHtml(opt)}</option>`).join('')}
          </select>
        </div>
      `;
    }).join('');
  }

  function bindGlobalEvents() {
    document.querySelectorAll('.platform-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextPlat = btn.dataset.platform;
        translateBindsOnPlatformSwitch(platform, nextPlat);
        platform = nextPlat;
        localStorage.setItem(STORAGE_PLATFORM, platform);
        updatePlatformUI();
        buildBindSelectors();
        renderAll();
        core.showToast(`Switched icons to ${platform === 'ps' ? 'PlayStation' : 'Xbox'}`);
      });
    });

    document.getElementById('save-binds-btn').addEventListener('click', saveBindsFromForm);
    document.getElementById('edit-binds-btn').addEventListener('click', () => {
      editingBinds = true;
      buildBindSelectors();
      updateBindsUI();
      els.bindsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('jump-to-binds-btn').addEventListener('click', () => {
      editingBinds = true;
      buildBindSelectors();
      updateBindsUI();
      els.bindsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('preset-pro-btn').addEventListener('click', () => applyPreset('proStandard'));
    document.getElementById('preset-classic-btn').addEventListener('click', () => applyPreset('zenStyle'));

    els.skillSearch.addEventListener('input', e => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderSkills();
    });
    els.diffFilter.addEventListener('change', e => {
      activeDiff = e.target.value;
      renderSkills();
    });

    document.getElementById('clear-binds-btn').addEventListener('click', () => {
      binds = {};
      core.saveJSON(STORAGE_BINDS, binds);
      editingBinds = true;
      buildBindSelectors();
      renderAll();
      core.showToast('Controller binds cleared');
    });
  }

  function applyPreset(presetKey) {
    const preset = data.presets[platform][presetKey];
    if (!preset) return;
    binds = { ...preset.binds };
    core.saveJSON(STORAGE_BINDS, binds);
    editingBinds = false;
    buildBindSelectors();
    renderAll();
    core.showToast(`Loaded ${preset.name}`);
  }

  function saveBindsFromForm() {
    const next = {};
    let missingCount = 0;

    data.bindFields.forEach(f => {
      const sel = document.getElementById(`rl-bind-${f.key}`);
      const val = sel.value.trim();
      next[f.key] = val;
      if (f.required && (!val || val === 'Unbound')) {
        sel.classList.add('missing');
        missingCount++;
      } else {
        sel.classList.remove('missing');
      }
    });

    if (missingCount > 0) {
      core.showToast(`Select ${missingCount} required bind slot(s)`);
      return;
    }

    binds = next;
    core.saveJSON(STORAGE_BINDS, binds);
    editingBinds = false;
    renderAll();
    core.showToast('Controller binds saved');
  }

  function renderStickLegend() {
    const samples = ['L3 Up', 'L3 Down', 'L3 Left', 'L3 Right', 'L3 11:00', 'L3 4:30', 'L3 Neutral'];
    els.stickLegendChips.innerHTML = samples
      .map(s => core.renderChip(s, bindOpts()))
      .join('');
  }

  function updateBindsUI() {
    const complete = isBindsComplete();
    els.gatedWrapper.classList.toggle('is-locked', !complete);
    els.bindsPanel.classList.toggle('configured', complete && !editingBinds);

    if (complete) {
      els.bindsStatus.className = 'binds-status ready';
      els.bindsStatus.innerHTML = '<span class="dot" aria-hidden="true"></span><span>Active</span>';
    } else {
      els.bindsStatus.className = 'binds-status locked';
      els.bindsStatus.innerHTML = '<span class="dot" aria-hidden="true"></span><span>Required to activate guide</span>';
    }

    els.bindsFormWrap.classList.toggle('hidden', complete && !editingBinds);
    els.bindsSummaryWrap.classList.toggle('hidden', !(complete && !editingBinds));

    if (complete) {
      els.bindsSummary.innerHTML = data.bindFields
        .filter(f => binds[f.key] && binds[f.key] !== 'Unbound')
        .map(f => `<span class="bind-chip"><span>${core.escapeHtml(f.label)}</span>${core.renderChip(binds[f.key], bindOpts())}</span>`)
        .join('');
    }
    renderStickLegend();
  }

  function renderFilters() {
    els.filterBar.innerHTML = data.categories.map(cat => `
      <button type="button" class="filter-pill ${cat === activeCategory ? 'active' : ''}" data-cat="${core.escapeHtml(cat)}">
        ${core.escapeHtml(cat)}
      </button>
    `).join('');

    els.filterBar.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderFilters();
        renderSkills();
      });
    });
  }

  function capDiff(d) {
    return d.charAt(0).toUpperCase() + d.slice(1);
  }

  function renderSkills() {
    const filtered = data.skills.filter(s => {
      if (activeCategory !== 'All' && s.category !== activeCategory) return false;
      if (activeDiff !== 'all' && s.difficulty !== activeDiff) return false;
      if (searchQuery) {
        const hay = `${s.title} ${s.category} ${s.complex.concept} ${s.adhd.doLine}`.toLowerCase();
        if (!hay.includes(searchQuery)) return false;
      }
      return true;
    });

    els.skillCount.textContent = `${filtered.length} of ${data.skills.length} skills`;

    if (filtered.length === 0) {
      els.skillsGrid.innerHTML = `<p style="color:var(--text-secondary);grid-column:1/-1;">No skills match that filter.</p>`;
      return;
    }

    const opts = bindOpts();

    els.skillsGrid.innerHTML = filtered.map(skill => {
      const inCustom = customSkills.includes(skill.id);
      const packObj = data.packs.find(p => p.id === skill.packId);
      const demo = vis.renderRL(skill, binds, platform);
      const comboHtml = skill.combo
        .map(step => `<span>${core.renderBinds(step, binds, opts)}</span>`)
        .join('<span class="combo-arrow">-&gt;</span>');

      return `
        <article class="skill-card">
          <div class="skill-head">
            <div>
              <div class="skill-meta">
                <span>${core.escapeHtml(skill.category)}</span>
                <span aria-hidden="true">·</span>
                <span class="diff-dot ${skill.difficulty}" aria-hidden="true"></span>
                <span>${capDiff(skill.difficulty)}</span>
              </div>
              <h3>${core.escapeHtml(skill.title)}</h3>
            </div>
          </div>

          <div class="skill-visual">
            <div class="visual-head">
              <span>Stick &amp; pitch visual</span>
              <span class="visual-caption">${core.escapeHtml(demo.caption)}</span>
            </div>
            <div class="visual-stage">${demo.svg}</div>
          </div>

          <div class="combo-strip">${comboHtml}</div>

          <div class="view-complex">
            <div class="complex-block">
              <div class="complex-section">
                <h4>How it works</h4>
                <p>${core.renderBinds(skill.complex.concept, binds, opts)}</p>
              </div>
              <div class="complex-section">
                <h4>Input sequence</h4>
                <ol class="complex-steps">
                  ${skill.complex.steps.map(st => `<li>${core.renderBinds(st, binds, opts)}</li>`).join('')}
                </ol>
              </div>
              <div class="callout-row">
                <div class="callout-box mistake">
                  <strong>Common mistake:</strong> ${core.renderBinds(skill.complex.mistake, binds, opts)}
                </div>
                <div class="callout-box tip">
                  <strong>Coach note:</strong> ${core.renderBinds(skill.complex.tip, binds, opts)}
                </div>
              </div>
            </div>
          </div>

          <div class="view-adhd">
            <ul class="adhd-steps">
              ${skill.adhd.steps.map((st, idx) => `
                <li>
                  <span class="adhd-num">${idx + 1}</span>
                  <span>${core.renderBinds(st, binds, opts)}</span>
                </li>
              `).join('')}
            </ul>
            <div class="adhd-rules">
              <div class="adhd-rule do">${core.uiIcon('check')}<span><strong>Do:</strong> ${core.renderBinds(skill.adhd.doLine, binds, opts)}</span></div>
              <div class="adhd-rule dont">${core.uiIcon('x')}<span><strong>Avoid:</strong> ${core.renderBinds(skill.adhd.dontLine, binds, opts)}</span></div>
            </div>
            <div class="adhd-drill">${core.uiIcon('target')}<span>${core.renderBinds(skill.adhd.drill, binds, opts)}</span></div>
          </div>

          <div class="skill-footer">
            <span class="skill-map-meta">${packObj ? core.escapeHtml(packObj.name) : 'Freeplay'}</span>
            <div class="skill-footer-actions">
              <a class="watch-link" href="${demo.video}" target="_blank" rel="noopener noreferrer">
                ${core.uiIcon('play')}
                <span>Watch demo</span>
              </a>
              <button type="button" class="add-routine-btn ${inCustom ? 'selected' : ''}" data-skill-id="${skill.id}">
                ${inCustom ? `${core.uiIcon('check')}<span>In routine</span>` : `${core.uiIcon('plus')}<span>Routine</span>`}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    els.skillsGrid.querySelectorAll('.add-routine-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.skillId;
        if (customSkills.includes(id)) {
          customSkills = customSkills.filter(x => x !== id);
        } else {
          customSkills.push(id);
        }
        core.saveJSON(STORAGE_CUSTOM, customSkills);
        renderSkills();
        if (activeRoutine === 'custom') renderRoutineBody();
        else renderRoutineTabs();
      });
    });
  }

  function renderRoutineTabs() {
    const keys = [
      { id: 'warmup15', label: data.routines.warmup15.name },
      { id: 'aerial30', label: data.routines.aerial30.name },
      { id: 'ranked45', label: data.routines.ranked45.name },
      { id: 'custom', label: `Custom routine (${customSkills.length})` }
    ];

    els.routineTabs.innerHTML = keys.map(k => `
      <button type="button" class="filter-pill ${activeRoutine === k.id ? 'active' : ''}" data-routine="${k.id}">
        ${core.escapeHtml(k.label)}
      </button>
    `).join('');

    els.routineTabs.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeRoutine = btn.dataset.routine;
        renderRoutineTabs();
        renderRoutineBody();
      });
    });
  }

  function renderRoutineBody() {
    const opts = bindOpts();
    if (activeRoutine === 'custom') {
      const selected = data.skills.filter(s => customSkills.includes(s.id));
      const chosenPack = data.packs.find(p => p.id === customPackId) || data.packs[0];
      const minsEach = selected.length ? Math.max(3, Math.round(Number(customDuration) / selected.length)) : 0;

      els.routineBody.innerHTML = `
        <div class="custom-builder-bar">
          <label>Duration
            <select id="custom-duration-sel">
              <option value="15" ${customDuration === '15' ? 'selected' : ''}>15 min</option>
              <option value="30" ${customDuration === '30' ? 'selected' : ''}>30 min</option>
              <option value="45" ${customDuration === '45' ? 'selected' : ''}>45 min</option>
              <option value="60" ${customDuration === '60' ? 'selected' : ''}>60 min</option>
            </select>
          </label>
          <label>Focus pack
            <select id="custom-pack-sel">
              ${data.packs.map(p => `<option value="${p.id}" ${p.id === customPackId ? 'selected' : ''}>${core.escapeHtml(p.name)}</option>`).join('')}
            </select>
          </label>
          ${chosenPack.code.includes('-') ? `<button type="button" class="btn btn-sm" id="copy-custom-pack-btn">Copy code</button>` : ''}
        </div>
        ${selected.length === 0
          ? `<p style="color:var(--text-secondary);font-size:13px;">Add any mechanic from the skill book above to build your custom session.</p>`
          : `<ul class="routine-checklist">
              ${selected.map(sk => {
                const checkKey = `rl-custom-${sk.id}`;
                const done = !!checkedItems[checkKey];
                return `
                  <li class="routine-item ${done ? 'done' : ''}">
                    <input type="checkbox" data-check="${checkKey}" ${done ? 'checked' : ''} />
                    <div class="routine-item-body">
                      <div class="routine-item-top">
                        <strong>${core.escapeHtml(sk.title)}</strong>
                        <span class="routine-time tabular">${minsEach} min</span>
                      </div>
                      <p>${core.renderBinds(sk.adhd.drill, binds, opts)}</p>
                    </div>
                  </li>
                `;
              }).join('')}
            </ul>`
        }
      `;

      document.getElementById('custom-duration-sel').addEventListener('change', e => {
        customDuration = e.target.value;
        renderRoutineBody();
      });
      document.getElementById('custom-pack-sel').addEventListener('change', e => {
        customPackId = e.target.value;
        renderRoutineBody();
      });
      const copyBtn = document.getElementById('copy-custom-pack-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => core.copyText(chosenPack.code, chosenPack.name));
      }
      attachCheckListeners();
      return;
    }

    const routine = data.routines[activeRoutine];
    els.routineBody.innerHTML = `
      <p style="color:var(--text-secondary);font-size:13px;margin-bottom:12px;">${core.escapeHtml(routine.subtitle)}</p>
      <ul class="routine-checklist">
        ${routine.items.map((item, idx) => {
          const checkKey = `rl-${activeRoutine}-${idx}`;
          const done = !!checkedItems[checkKey];
          return `
            <li class="routine-item ${done ? 'done' : ''}">
              <input type="checkbox" data-check="${checkKey}" ${done ? 'checked' : ''} />
              <div class="routine-item-body">
                <div class="routine-item-top">
                  <strong>${core.escapeHtml(item.title)}</strong>
                  <span class="routine-time tabular">${core.escapeHtml(item.time)}</span>
                </div>
                <p>${core.renderBinds(item.desc, binds, opts)}</p>
              </div>
            </li>
          `;
        }).join('')}
      </ul>
    `;
    attachCheckListeners();
  }

  function attachCheckListeners() {
    els.routineBody.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => {
        checkedItems[cb.dataset.check] = cb.checked;
        core.saveJSON(STORAGE_CHECKS, checkedItems);
        cb.closest('.routine-item').classList.toggle('done', cb.checked);
      });
    });
  }

  function renderPacks() {
    els.packsList.innerHTML = data.packs.map(p => `
      <div class="map-card ${p.featured ? 'featured' : ''}">
        <div class="map-top">
          <span class="map-name">${core.escapeHtml(p.name)}</span>
          <span class="map-tag">${core.escapeHtml(p.tag)}</span>
        </div>
        <p class="map-desc">${core.escapeHtml(p.desc)}</p>
        <div class="map-code-row">
          <span class="map-code">${core.escapeHtml(p.code)}</span>
          ${p.code.includes('-')
            ? `<button type="button" class="btn btn-sm copy-pack-btn" data-code="${core.escapeHtml(p.code)}" data-name="${core.escapeHtml(p.name)}">Copy</button>`
            : `<span class="map-tag">Mode</span>`
          }
        </div>
      </div>
    `).join('');

    els.packsList.querySelectorAll('.copy-pack-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        core.copyText(btn.dataset.code, btn.dataset.name);
      });
    });
  }

  function renderAll() {
    updateBindsUI();
    renderFilters();
    renderSkills();
    renderRoutineTabs();
    renderRoutineBody();
    renderPacks();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
