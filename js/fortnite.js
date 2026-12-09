/* NeonGuide — Fortnite KBM Page Controller */
(() => {
  const STORAGE_BINDS = 'neonguide_fn_binds';
  const STORAGE_CUSTOM = 'neonguide_fn_custom_skills';
  const STORAGE_CHECKS = 'neonguide_fn_checks';

  const data = window.FN_DATA;
  const core = window.NeonCore;
  const vis = window.NeonVisuals;

  let binds = core.loadJSON(STORAGE_BINDS, {});
  // Migrate older saved bind sets seamlessly with sensible defaults for new required slots
  if (binds && binds.wall && !binds.jump) binds.jump = 'Space';
  if (binds && binds.edit && !binds.selectEdit) binds.selectEdit = 'LMB';

  let activeCategory = 'All';
  let activeDiff = 'all';
  let searchQuery = '';
  let activeRoutine = 'warmup15';
  let customSkills = core.loadJSON(STORAGE_CUSTOM, ['scroll-reset-bait', 'protected-cone-retake', 'shotgun-prefire']);
  let checkedItems = core.loadJSON(STORAGE_CHECKS, {});
  let customMapId = 'mech-v3';
  let customDuration = '30';
  let editingBinds = false;
  let activeCaptureInput = null;

  const els = {};

  function isBindsComplete(obj = binds) {
    return data.bindFields
      .filter(f => f.required)
      .every(f => obj[f.key] && String(obj[f.key]).trim().length > 0);
  }

  function init() {
    core.initModeSwitch();

    els.bindsPanel = document.getElementById('binds-panel');
    els.bindsFormWrap = document.getElementById('binds-form-wrap');
    els.bindsSummaryWrap = document.getElementById('binds-summary-wrap');
    els.bindsSummary = document.getElementById('binds-summary');
    els.bindsGrid = document.getElementById('binds-grid');
    els.bindsStatus = document.getElementById('binds-status');
    els.gatedWrapper = document.getElementById('gated-wrapper');
    els.skillSearch = document.getElementById('skill-search');
    els.diffFilter = document.getElementById('diff-filter');
    els.skillCount = document.getElementById('skill-count');
    els.filterBar = document.getElementById('filter-bar');
    els.skillsGrid = document.getElementById('skills-grid');
    els.routineTabs = document.getElementById('routine-tabs');
    els.routineBody = document.getElementById('routine-body');
    els.mapsList = document.getElementById('maps-list');

    editingBinds = !isBindsComplete();

    buildBindInputs();
    bindGlobalEvents();
    renderAll();
  }

  function buildBindInputs() {
    els.bindsGrid.innerHTML = data.bindFields.map(f => {
      const val = binds[f.key] || '';
      return `
        <div class="bind-field">
          <label for="bind-${f.key}">
            <span>${f.label}</span>
            ${f.required ? '<span class="req">*</span>' : ''}
          </label>
          <input
            id="bind-${f.key}"
            data-bind-key="${f.key}"
            class="bind-input"
            type="text"
            value="${core.escapeHtml(val)}"
            placeholder="${core.escapeHtml(f.placeholder)}"
            autocomplete="off"
          />
        </div>
      `;
    }).join('');

    els.bindsGrid.querySelectorAll('.bind-input').forEach(input => {
      input.addEventListener('click', () => startCapture(input));
      input.addEventListener('keydown', e => {
        if (activeCaptureInput !== input) return;
        if (e.key === 'Tab') return;
        e.preventDefault();
        if (e.key === 'Escape') {
          stopCapture();
          return;
        }
        if (e.key === 'Backspace' || e.key === 'Delete') {
          input.value = '';
          stopCapture();
          return;
        }
        input.value = core.formatKeyEvent(e);
        stopCapture();
      });

      input.addEventListener('mousedown', e => {
        if (activeCaptureInput !== input) return;
        if (e.button === 0) return;
        e.preventDefault();
        input.value = core.formatMouseButton(e.button);
        stopCapture();
      });

      input.addEventListener('wheel', e => {
        if (activeCaptureInput !== input) return;
        e.preventDefault();
        input.value = e.deltaY > 0 ? 'MWheelDown' : 'MWheelUp';
        stopCapture();
      }, { passive: false });

      input.addEventListener('contextmenu', e => {
        if (activeCaptureInput === input) e.preventDefault();
      });
    });
  }

  function startCapture(input) {
    stopCapture();
    activeCaptureInput = input;
    input.classList.add('listening');
    input.placeholder = 'Press key or wheel';
    input.select();
  }

  function stopCapture() {
    if (!activeCaptureInput) return;
    activeCaptureInput.classList.remove('listening');
    const field = data.bindFields.find(f => f.key === activeCaptureInput.dataset.bindKey);
    if (field) activeCaptureInput.placeholder = field.placeholder;
    activeCaptureInput.blur();
    activeCaptureInput = null;
  }

  function bindGlobalEvents() {
    document.addEventListener('click', e => {
      if (activeCaptureInput && e.target !== activeCaptureInput) {
        stopCapture();
      }
    });

    document.getElementById('save-binds-btn').addEventListener('click', saveBindsFromForm);
    document.getElementById('edit-binds-btn').addEventListener('click', () => {
      editingBinds = true;
      updateBindsUI();
      els.bindsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('jump-to-binds-btn').addEventListener('click', () => {
      editingBinds = true;
      updateBindsUI();
      els.bindsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('preset-pro-btn').addEventListener('click', () => applyPreset('proOptimal'));
    document.getElementById('preset-classic-btn').addEventListener('click', () => applyPreset('classicKBM'));

    els.skillSearch.addEventListener('input', e => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderSkills();
    });
    els.diffFilter.addEventListener('change', e => {
      activeDiff = e.target.value;
      renderSkills();
    });

    document.getElementById('clear-binds-btn').addEventListener('click', () => {
      els.bindsGrid.querySelectorAll('.bind-input').forEach(i => {
        i.value = '';
        i.classList.remove('missing');
      });
      binds = {};
      core.saveJSON(STORAGE_BINDS, binds);
      editingBinds = true;
      renderAll();
      core.showToast('Keybinds cleared');
    });
  }

  function applyPreset(presetKey) {
    const preset = data.presets[presetKey];
    if (!preset) return;
    binds = { ...preset.binds };
    els.bindsGrid.querySelectorAll('.bind-input').forEach(input => {
      const k = input.dataset.bindKey;
      input.value = binds[k] || '';
      input.classList.remove('missing');
    });
    core.saveJSON(STORAGE_BINDS, binds);
    editingBinds = false;
    renderAll();
    core.showToast(`Loaded ${preset.name}`);
  }

  function saveBindsFromForm() {
    const next = {};
    let missingCount = 0;

    data.bindFields.forEach(f => {
      const input = document.getElementById(`bind-${f.key}`);
      const val = input.value.trim();
      next[f.key] = val;
      if (f.required && !val) {
        input.classList.add('missing');
        missingCount++;
      } else {
        input.classList.remove('missing');
      }
    });

    if (missingCount > 0) {
      core.showToast(`Fill ${missingCount} required keybind slot(s)`);
      return;
    }

    binds = next;
    core.saveJSON(STORAGE_BINDS, binds);
    editingBinds = false;
    renderAll();
    core.showToast('Keybinds saved');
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
        .filter(f => binds[f.key])
        .map(f => `<span class="bind-chip"><span>${core.escapeHtml(f.label)}</span>${core.renderChip(binds[f.key])}</span>`)
        .join('');
    }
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

    els.skillsGrid.innerHTML = filtered.map(skill => {
      const inCustom = customSkills.includes(skill.id);
      const mapObj = data.maps.find(m => m.id === skill.mapId);
      const demo = vis.renderFortnite(skill, binds);
      const comboHtml = skill.combo
        .map(step => `<span>${core.renderBinds(step, binds)}</span>`)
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
              <span>Visual guide</span>
              <span class="visual-caption">${core.escapeHtml(demo.caption)}</span>
            </div>
            <div class="visual-stage">${demo.svg}</div>
          </div>

          <div class="combo-strip">${comboHtml}</div>

          <div class="view-complex">
            <div class="complex-block">
              <div class="complex-section">
                <h4>Concept</h4>
                <p>${core.renderBinds(skill.complex.concept, binds)}</p>
              </div>
              <div class="complex-section">
                <h4>Execution steps</h4>
                <ol class="complex-steps">
                  ${skill.complex.steps.map(st => `<li>${core.renderBinds(st, binds)}</li>`).join('')}
                </ol>
              </div>
              <div class="callout-row">
                <div class="callout-box mistake">
                  <strong>Common mistake:</strong> ${core.renderBinds(skill.complex.mistake, binds)}
                </div>
                <div class="callout-box tip">
                  <strong>Coach note:</strong> ${core.renderBinds(skill.complex.tip, binds)}
                </div>
              </div>
            </div>
          </div>

          <div class="view-adhd">
            <ul class="adhd-steps">
              ${skill.adhd.steps.map((st, idx) => `
                <li>
                  <span class="adhd-num">${idx + 1}</span>
                  <span>${core.renderBinds(st, binds)}</span>
                </li>
              `).join('')}
            </ul>
            <div class="adhd-rules">
              <div class="adhd-rule do">${core.uiIcon('check')}<span><strong>Do:</strong> ${core.renderBinds(skill.adhd.doLine, binds)}</span></div>
              <div class="adhd-rule dont">${core.uiIcon('x')}<span><strong>Avoid:</strong> ${core.renderBinds(skill.adhd.dontLine, binds)}</span></div>
            </div>
            <div class="adhd-drill">${core.uiIcon('target')}<span>${core.renderBinds(skill.adhd.drill, binds)}</span></div>
          </div>

          <div class="skill-footer">
            <span class="skill-map-meta">${mapObj ? core.escapeHtml(mapObj.name) : 'Mechanics Training V3'}</span>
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
      { id: 'mechanics30', label: data.routines.mechanics30.name },
      { id: 'masterclass45', label: data.routines.masterclass45.name },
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
    if (activeRoutine === 'custom') {
      const selected = data.skills.filter(s => customSkills.includes(s.id));
      const chosenMap = data.maps.find(m => m.id === customMapId) || data.maps[0];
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
          <label>Main map
            <select id="custom-map-sel">
              ${data.maps.map(m => `<option value="${m.id}" ${m.id === customMapId ? 'selected' : ''}>${core.escapeHtml(m.name)}</option>`).join('')}
            </select>
          </label>
          ${chosenMap.code.includes('-') ? `<button type="button" class="btn btn-sm" id="copy-custom-map-btn">Copy code</button>` : ''}
        </div>
        ${selected.length === 0
          ? `<p style="color:var(--text-secondary);font-size:13px;">Add any skill from the skill book above to build your custom checklist.</p>`
          : `<ul class="routine-checklist">
              ${selected.map(sk => {
                const checkKey = `custom-${sk.id}`;
                const done = !!checkedItems[checkKey];
                return `
                  <li class="routine-item ${done ? 'done' : ''}">
                    <input type="checkbox" data-check="${checkKey}" ${done ? 'checked' : ''} />
                    <div class="routine-item-body">
                      <div class="routine-item-top">
                        <strong>${core.escapeHtml(sk.title)}</strong>
                        <span class="routine-time tabular">${minsEach} min</span>
                      </div>
                      <p>${core.renderBinds(sk.adhd.drill, binds)} — ${core.escapeHtml(chosenMap.name)}</p>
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
      document.getElementById('custom-map-sel').addEventListener('change', e => {
        customMapId = e.target.value;
        renderRoutineBody();
      });
      const copyBtn = document.getElementById('copy-custom-map-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => core.copyText(chosenMap.code, chosenMap.name));
      }
      attachCheckListeners();
      return;
    }

    const routine = data.routines[activeRoutine];
    els.routineBody.innerHTML = `
      <p style="color:var(--text-secondary);font-size:13px;margin-bottom:12px;">${core.escapeHtml(routine.subtitle)}</p>
      <ul class="routine-checklist">
        ${routine.items.map((item, idx) => {
          const checkKey = `${activeRoutine}-${idx}`;
          const done = !!checkedItems[checkKey];
          return `
            <li class="routine-item ${done ? 'done' : ''}">
              <input type="checkbox" data-check="${checkKey}" ${done ? 'checked' : ''} />
              <div class="routine-item-body">
                <div class="routine-item-top">
                  <strong>${core.escapeHtml(item.title)}</strong>
                  <span class="routine-time tabular">${core.escapeHtml(item.time)}</span>
                </div>
                <p>${core.renderBinds(item.desc, binds)}</p>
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

  function renderMaps() {
    els.mapsList.innerHTML = data.maps.map(m => `
      <div class="map-card ${m.featured ? 'featured' : ''}">
        <div class="map-top">
          <span class="map-name">${core.escapeHtml(m.name)}</span>
          <span class="map-tag">${core.escapeHtml(m.tag)}</span>
        </div>
        <p class="map-desc">${core.escapeHtml(m.desc)}</p>
        <div class="map-code-row">
          <span class="map-code">${core.escapeHtml(m.code)}</span>
          ${m.code.includes('-')
            ? `<button type="button" class="btn btn-sm copy-map-btn" data-code="${core.escapeHtml(m.code)}" data-name="${core.escapeHtml(m.name)}">Copy</button>`
            : `<span class="map-tag">In-game</span>`
          }
        </div>
      </div>
    `).join('');

    els.mapsList.querySelectorAll('.copy-map-btn').forEach(btn => {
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
    renderMaps();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
