/* ═══════════════════════════════════════════
   SAVINGS-PAGE.JS — Tracker page logic
   Compatible con el nuevo diseño del savings.css
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  function boot() {
    if (!window.SavingsDB) { setTimeout(boot, 50); return; }
    init(window.SavingsDB);
  }

  function init(DB) {
    const $ = id => document.getElementById(id);
    const set = (id, val) => { const e = $(id); if (e) e.textContent = val; };

    const MILESTONES = [
      { pct: 10,  label: 'First Step',    icon: '🌱' },
      { pct: 25,  label: 'Quarter Way',   icon: '⚡' },
      { pct: 50,  label: 'Halfway!',      icon: '🔥' },
      { pct: 75,  label: 'Almost There',  icon: '🚀' },
      { pct: 100, label: 'GOAL!',         icon: '🏆' },
    ];

    /* ═══════════════════════════════
       FULL UPDATE
    ═══════════════════════════════ */
    function updateAll() {
      const saved    = DB.totalSaved();
      const goal     = DB.readGoal();
      const rem      = DB.remaining();
      const progress = DB.pct();
      const monthly  = DB.calcMonthly();
      const weekly   = DB.calcWeekly();
      const daily    = DB.calcDaily();
      const days     = DB.daysLeft();
      const months   = DB.monthsLeft();

      /* ── Goal card ── */
      set('total-saved',    DB.fmt(saved));
      set('goal-display',   DB.fmt(goal));
      set('goal-remaining', DB.fmt(rem));

      /* SVG Ring */
      const ring = $('main-ring');
      if (ring) ring.style.strokeDashoffset = 364.4 - (progress / 100) * 364.4;
      set('ring-pct', Math.round(progress) + '%');

      /* Goal bar */
      const bar = $('main-bar');
      if (bar) {
        bar.style.transition = 'width 1.2s cubic-bezier(0.16,1,0.3,1)';
        bar.style.width = Math.min(100, progress) + '%';
      }

      /* Milestone chips */
      const chips = $('milestones-row');
      if (chips) {
        chips.innerHTML = MILESTONES.map(m => {
          const done = progress >= m.pct;
          return `<span class="milestone-chip${done ? ' reached' : ''}">${m.icon} ${m.pct}%${done ? ' ✓' : ''}</span>`;
        }).join('');
      }

      /* ── Calculator ── */
      set('calc-monthly', DB.fmt(monthly));
      set('calc-weekly',  DB.fmt(weekly));
      set('calc-daily',   DB.fmt(daily));
      set('calc-days',    days);
      set('f-goal',       DB.fmt(rem));
      set('f-months',     Math.ceil(months));
      set('f-result',     '$' + Math.round(monthly));

      /* ── Stats ── */
      set('stat-streak',  DB.streak());
      set('stat-entries', DB.readEntries().length);
      set('stat-avg',     DB.fmtShort(DB.avgPerEntry()));
      set('stat-best',    DB.fmtShort(DB.bestDay()));
      const nextM = MILESTONES.find(m => progress < m.pct);
      set('stat-next-milestone', nextM ? nextM.pct + '%' : '🏆');

      /* ── Milestone grid ── */
      const grid = $('milestone-grid');
      if (grid) {
        grid.innerHTML = MILESTONES.map(m => {
          const reached = progress >= m.pct;
          const barPct  = reached ? 100 : Math.min(100, (progress / m.pct) * 100);
          const color   = reached ? 'var(--billie)' : 'var(--glow)';
          return `
            <div class="milestone-card${reached ? ' reached' : ''}">
              <span class="milestone-icon">${m.icon}</span>
              <div class="milestone-pct">${m.pct}%</div>
              <div class="milestone-label">${m.label}</div>
              <div class="milestone-bar-wrap">
                <div class="milestone-bar-fill" style="width:${barPct}%;background:${color};"></div>
              </div>
              ${reached ? '<div style="font-size:0.65rem;color:var(--billie);font-family:\'Syne\',sans-serif;font-weight:700;margin-top:6px;letter-spacing:0.08em;">REACHED ✓</div>' : ''}
            </div>`;
        }).join('');
      }

      /* ── Entries list ── */
      renderEntries();
    }

    /* ═══════════════════════════════
       ENTRIES LIST
    ═══════════════════════════════ */
    function renderEntries() {
      const list  = $('entries-list');
      const noEl  = $('no-entries');
      const items = DB.readEntries().slice().reverse();

      if (!list) return;
      if (!items.length) {
        list.innerHTML = ''; list.style.display = 'none';
        if (noEl) noEl.style.display = 'block';
        return;
      }
      if (noEl) noEl.style.display = 'none';
      list.style.display = 'flex';

      list.innerHTML = items.map(e => {
        const dl = new Date(e.date + 'T12:00:00').toLocaleDateString('en-US', {
          month: 'short', day: 'numeric', year: 'numeric',
        });
        return `
          <div class="entry-item" data-id="${e.id}">
            <div class="entry-dot"></div>
            <div class="entry-date">${dl}</div>
            <div class="entry-note">${e.note || '—'}</div>
            <div class="entry-amount">${DB.fmt(e.amount)}</div>
            <button class="entry-del" data-id="${e.id}" title="Delete">✕</button>
          </div>`;
      }).join('');

      list.querySelectorAll('.entry-del').forEach(btn => {
        btn.addEventListener('click', function(ev) {
          ev.stopPropagation();
          const id  = btn.getAttribute('data-id');
          const row = list.querySelector(`.entry-item[data-id="${id}"]`);
          if (row) {
            row.style.transition = 'opacity 0.25s, transform 0.25s';
            row.style.opacity    = '0';
            row.style.transform  = 'translateX(16px)';
            setTimeout(() => {
              DB.deleteEntry(id);
              updateAll();
              window.dispatchEvent(new Event('savings-updated'));
            }, 250);
          }
        });
      });
    }

    /* ═══════════════════════════════
       QUICK ADD
    ═══════════════════════════════ */
    const quickBtn = $('quick-add-btn');
    if (quickBtn) {
      /* Set today as default date */
      const dateEl = $('quick-date');
      if (dateEl && !dateEl.value) dateEl.value = new Date().toISOString().split('T')[0];

      function doAdd() {
        const amtEl  = $('quick-amount');
        const dtEl   = $('quick-date');
        const noteEl = $('quick-note');
        const fbEl   = $('quick-feedback');

        const amt  = parseFloat(amtEl  ? amtEl.value  : '');
        const date = dtEl   ? dtEl.value   : new Date().toISOString().split('T')[0];
        const note = noteEl ? noteEl.value.trim() : '';

        if (!amt || amt <= 0) {
          if (amtEl) amtEl.style.borderColor = '#ff6b6b';
          showFeedback(fbEl, 'Enter a valid amount.', 'error');
          return;
        }
        if (!date) {
          if (dtEl) dtEl.style.borderColor = '#ff6b6b';
          showFeedback(fbEl, 'Select a date.', 'error');
          return;
        }

        if (amtEl)  amtEl.style.borderColor  = '';
        if (dtEl)   dtEl.style.borderColor   = '';

        DB.addEntry(amt, date, note);
        if (amtEl)  amtEl.value  = '';
        if (noteEl) noteEl.value = '';

        showFeedback(fbEl, `✓ ${DB.fmt(amt)} logged for ${date}`, 'success');
        updateAll();
        window.dispatchEvent(new Event('savings-updated'));
        if (amtEl) amtEl.focus();
      }

      quickBtn.addEventListener('click', doAdd);
      const amtInput = $('quick-amount');
      if (amtInput) amtInput.addEventListener('keydown', e => { if (e.key === 'Enter') doAdd(); });
    }

    function showFeedback(el, msg, type) {
      if (!el) return;
      el.textContent   = msg;
      el.className     = 'feedback-msg ' + type;
      el.style.display = 'block';
      clearTimeout(el._t);
      el._t = setTimeout(() => { el.style.display = 'none'; }, 4000);
    }

    /* ═══════════════════════════════
       EDIT GOAL
    ═══════════════════════════════ */
    const editBtn    = $('edit-goal-btn');
    const editForm   = $('edit-goal-form');
    const saveGoal   = $('save-goal-btn');
    const cancelGoal = $('cancel-goal-btn');

    if (editBtn && editForm) {
      editBtn.addEventListener('click', () => {
        const isOpen = editForm.classList.contains('open');
        if (isOpen) {
          editForm.classList.remove('open');
        } else {
          const gi = $('goal-input');
          const di = $('target-date-input');
          if (gi) gi.value = DB.readGoal();
          if (di) di.value = DB.readDate();
          editForm.classList.add('open');
          if (gi) gi.focus();
        }
      });
      if (cancelGoal) cancelGoal.addEventListener('click', () => editForm.classList.remove('open'));
      if (saveGoal) saveGoal.addEventListener('click', () => {
        const gi = $('goal-input');
        const di = $('target-date-input');
        const g  = parseFloat(gi ? gi.value : '');
        if (g && g > 0) DB.writeGoal(g);
        if (di && di.value) DB.writeDate(di.value);
        editForm.classList.remove('open');
        updateAll();
      });
    }

    /* ═══════════════════════════════
       LISTEN & INIT
    ═══════════════════════════════ */
    window.addEventListener('savings-updated', updateAll);
    updateAll();
  }

  boot();
})();
