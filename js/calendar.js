/* ═══════════════════════════════════════════
   CALENDAR.JS — Heatmap-style Calendar
   Completamente rehecho · sin bugs de crear/borrar
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  const ROOT = document.getElementById('savings-calendar');
  if (!ROOT) return;

  function boot() {
    if (!window.SavingsDB) { setTimeout(boot, 50); return; }
    init(window.SavingsDB);
  }

  function init(DB) {
    const MONTHS = ['January','February','March','April','May','June',
                    'July','August','September','October','November','December'];
    const DNAMES  = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const today   = new Date();
    const todayStr = toStr(today);

    let year  = today.getFullYear();
    let month = today.getMonth();

    /* ─── helpers ─── */
    function toStr(d) {
      return d.getFullYear() + '-' +
        String(d.getMonth() + 1).padStart(2,'0') + '-' +
        String(d.getDate()).padStart(2,'0');
    }
    function pad(n, m) {
      return `${year}-${String(m+1).padStart(2,'0')}-${String(n).padStart(2,'0')}`;
    }
    function heatClass(amt) {
      if (!amt)    return '';
      if (amt < 10) return 'saved-xs';
      if (amt < 30) return 'saved-sm';
      if (amt < 60) return 'saved-md';
      if (amt < 100) return 'saved-lg';
      return 'saved-xl';
    }

    /* ─── month stats ─── */
    function monthStats() {
      const first = new Date(year, month, 1);
      const last  = new Date(year, month + 1, 0);
      let total = 0, days = 0;
      for (let d = new Date(first); d <= last; d.setDate(d.getDate() + 1)) {
        const t = DB.totalForDate(toStr(new Date(d)));
        if (t > 0) { total += t; days++; }
      }
      return { total, days };
    }

    /* ─── render ─── */
    function render() {
      ROOT.innerHTML = '';

      const outer = el('div', 'cal-outer');

      /* topbar */
      const topbar = el('div', 'cal-topbar');
      const tLeft  = el('div', 'cal-topbar-left');
      tLeft.innerHTML = `<span class="cal-topbar-month">${MONTHS[month]}</span><span class="cal-topbar-year">${year}</span>`;

      const tRight = el('div', 'cal-topbar-right');
      const btnPrev  = btn('cal-nav-btn', '‹');
      const btnNext  = btn('cal-nav-btn', '›');
      const btnToday = btn('cal-today-btn', 'Today');
      tRight.append(btnPrev, btnToday, btnNext);
      topbar.append(tLeft, tRight);
      outer.appendChild(topbar);

      btnPrev.onclick  = () => { month--; if (month < 0) { month=11; year--; } render(); };
      btnNext.onclick  = () => { month++; if (month > 11) { month=0; year++; } render(); };
      btnToday.onclick = () => { year = today.getFullYear(); month = today.getMonth(); render(); };

      /* summary strip */
      const stats  = monthStats();
      const allStats = [
        { label: 'This Month',  val: DB.fmt(stats.total) },
        { label: 'Saving Days', val: stats.days },
        { label: 'Total Saved', val: DB.fmt(DB.totalSaved()) },
        { label: 'Remaining',   val: DB.fmt(DB.remaining()) },
      ];
      const summary = el('div', 'cal-summary');
      allStats.forEach(s => {
        const item = el('div', 'cal-summary-item');
        item.innerHTML = `<span class="cal-summary-label">${s.label}</span><span class="cal-summary-val">${s.val}</span>`;
        summary.appendChild(item);
      });
      outer.appendChild(summary);

      /* day names */
      const daynames = el('div', 'cal-daynames');
      DNAMES.forEach(d => {
        const dn = el('div', 'cal-dayname');
        dn.textContent = d;
        daynames.appendChild(dn);
      });
      outer.appendChild(daynames);

      /* grid */
      const grid     = el('div', 'cal-grid');
      const firstDay = new Date(year, month, 1).getDay();
      const total    = new Date(year, month + 1, 0).getDate();

      for (let i = 0; i < firstDay; i++) {
        grid.appendChild(el('div', 'cal-cell empty'));
      }

      for (let d = 1; d <= total; d++) {
        const dateStr  = pad(d, month);
        const dayTotal = DB.totalForDate(dateStr);
        const isFuture = dateStr > todayStr;
        const isToday  = dateStr === todayStr;

        const cell = el('div', 'cal-cell');
        if (isToday)  cell.classList.add('today');
        if (isFuture) cell.classList.add('future');
        const heat = heatClass(dayTotal);
        if (heat) cell.classList.add(heat);

        const numEl = el('div', 'cal-cell-num');
        numEl.textContent = d;
        cell.appendChild(numEl);

        if (dayTotal > 0) {
          const amtEl = el('div', 'cal-cell-amt');
          amtEl.textContent = DB.fmtShort(dayTotal);
          cell.appendChild(amtEl);
        }

        cell.addEventListener('click', () => openModal(dateStr));
        grid.appendChild(cell);
      }
      outer.appendChild(grid);

      /* legend */
      const legend = el('div', 'cal-legend');
      legend.innerHTML = `
        <span class="cal-legend-label">Less</span>
        <div class="cal-legend-swatch sw-0" title="No savings"></div>
        <div class="cal-legend-swatch sw-1" title="< $10"></div>
        <div class="cal-legend-swatch sw-2" title="$10–$30"></div>
        <div class="cal-legend-swatch sw-3" title="$30–$60"></div>
        <div class="cal-legend-swatch sw-4" title="$60+"></div>
        <span class="cal-legend-label">More</span>`;
      outer.appendChild(legend);

      ROOT.appendChild(outer);
    }

    /* ─── modal ─── */
    function openModal(dateStr) {
      removeModal();

      const [y, m, d] = dateStr.split('-');
      const label = `${MONTHS[+m-1]} ${+d}, ${y}`;

      const overlay = el('div', 'cal-modal-overlay');
      overlay.id    = 'calModal';

      const modal = el('div', 'cal-modal');
      modal.style.position = 'relative';

      function buildContent() {
        const entries  = DB.entriesForDate(dateStr);
        const dayTotal = DB.totalForDate(dateStr);

        modal.innerHTML = `
          <div class="modal-header">
            <div class="modal-header-date">${label}</div>
            <div class="modal-header-total">
              ${dayTotal > 0
                ? `<span>${DB.fmt(dayTotal)}</span> saved`
                : 'No savings yet'}
            </div>
          </div>
          <button class="modal-close-btn" id="modalCloseX">✕</button>
          <div class="modal-body">
            <div class="modal-input-group">
              <input id="mAmt"  type="number" class="cal-input" placeholder="Amount ($)" min="0.01" step="0.01" style="flex:1"/>
              <input id="mNote" type="text"   class="cal-input" placeholder="Note (optional)" style="flex:1.4"/>
            </div>
            <button class="modal-save-btn" id="mSave">+ Log Saving</button>

            ${entries.length > 0 ? `
              <div class="modal-entries-list">
                ${entries.map(e => `
                  <div class="modal-entry" data-id="${e.id}">
                    <span class="modal-entry-amt">${DB.fmt(e.amount)}</span>
                    <span class="modal-entry-note">${e.note || '—'}</span>
                    <button class="modal-entry-del" data-id="${e.id}">✕</button>
                  </div>`).join('')}
              </div>` : ''}
          </div>`;

        /* close */
        modal.querySelector('#modalCloseX').onclick = removeModal;

        /* save */
        const amtInp  = modal.querySelector('#mAmt');
        const noteInp = modal.querySelector('#mNote');
        amtInp.focus();
        amtInp.addEventListener('keydown', e => { if (e.key === 'Enter') save(); });

        function save() {
          const raw = amtInp.value.trim();
          const amt = parseFloat(raw);
          if (!raw || isNaN(amt) || amt <= 0) {
            amtInp.style.borderColor = '#ff6b6b';
            amtInp.focus();
            return;
          }
          amtInp.style.borderColor = '';
          DB.addEntry(amt, dateStr, noteInp.value.trim());
          amtInp.value  = '';
          noteInp.value = '';
          buildContent();   // rebuild in-place
          render();
          notify();
          amtInp.focus();
        }

        modal.querySelector('#mSave').onclick = save;

        /* delete */
        modal.querySelectorAll('.modal-entry-del').forEach(delBtn => {
          delBtn.addEventListener('click', e => {
            e.stopPropagation();
            DB.deleteEntry(delBtn.getAttribute('data-id'));
            buildContent();
            render();
            notify();
          });
        });
      }

      buildContent();
      overlay.appendChild(modal);
      document.body.appendChild(overlay);

      /* close on backdrop */
      overlay.addEventListener('click', e => {
        if (e.target === overlay) removeModal();
      });
      document.addEventListener('keydown', escListener);
    }

    function removeModal() {
      const m = document.getElementById('calModal');
      if (m) document.body.removeChild(m);
      document.removeEventListener('keydown', escListener);
    }
    function escListener(e) { if (e.key === 'Escape') removeModal(); }

    function notify() {
      window.dispatchEvent(new Event('savings-updated'));
    }

    /* ─── helpers ─── */
    function el(tag, cls) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      return e;
    }
    function btn(cls, text) {
      const b = document.createElement('button');
      b.className   = cls;
      b.textContent = text;
      return b;
    }

    /* ─── listen for external updates ─── */
    window.addEventListener('savings-updated', () => {
      if (!document.getElementById('calModal')) render();
    });

    render();
  }

  boot();
})();