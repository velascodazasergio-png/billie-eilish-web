/* ═══════════════════════════════════════════
   HOME.JS — index.html exclusive logic
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* Wait for SavingsDB */
  if (typeof SavingsDB === 'undefined') return;
  const DB = SavingsDB;

  /* ── PROGRESS SNAPSHOT ── */
  function updateSnapshot() {
    const saved     = DB.totalSaved();
    const goal      = DB.readGoal();
    const rem       = DB.remaining();
    const p         = DB.pct();
    const monthly   = DB.calcMonthly();
    const daily     = DB.calcDaily();

    const el = id => document.getElementById(id);

    if (el('snap-saved'))     el('snap-saved').textContent     = DB.fmt(saved);
    if (el('snap-goal'))      el('snap-goal').textContent      = DB.fmt(goal);
    if (el('snap-remaining')) el('snap-remaining').textContent = DB.fmt(rem);
    if (el('snap-monthly'))   el('snap-monthly').textContent   = DB.fmt(monthly);
    if (el('snap-daily'))     el('snap-daily').textContent     = DB.fmt(daily);

    const ring = el('snap-ring');
    if (ring) {
      const circ = 314;
      ring.style.strokeDashoffset = circ - (p / 100) * circ;
    }
    const pctText = el('snap-pct-text');
    if (pctText) pctText.textContent = Math.round(p) + '%';

    const bar = el('snap-bar');
    if (bar) setTimeout(() => { bar.style.width = p + '%'; }, 300);
  }

  updateSnapshot();

  /* ── QUOTES CAROUSEL ── */
  const quotes = [
    { text: "Every dollar logged is a dollar closer to the stage.", sub: "— Personal commitment" },
    { text: "Discipline is just passion with a plan.", sub: "— Adapted wisdom" },
    { text: "The concert isn't a luxury. It's a milestone worth working for.", sub: "— The Journey" },
    { text: "Small savings, big dreams. Keep going.", sub: "— Daily reminder" },
    { text: "When the lights go down and the music starts — you'll know it was worth it.", sub: "— The Goal" },
    { text: "Build the habit. Trust the process. Reach the dream.", sub: "— Financial philosophy" },
  ];

  const quoteText = document.getElementById('quote-text');
  const quoteSub  = document.getElementById('quote-sub');
  const quoteDots = document.getElementById('quote-dots');

  if (quoteText && quoteDots) {
    let currentQ = 0;

    function renderDots() {
      quoteDots.innerHTML = quotes.map((_, i) =>
        `<div class="q-dot${i === currentQ ? ' active' : ''}" data-i="${i}"></div>`
      ).join('');
      quoteDots.querySelectorAll('.q-dot').forEach(dot => {
        dot.addEventListener('click', () => { currentQ = +dot.dataset.i; showQuote(); });
      });
    }

    function showQuote() {
      quoteText.style.opacity = '0';
      setTimeout(() => {
        quoteText.textContent = quotes[currentQ].text;
        if (quoteSub) quoteSub.textContent = quotes[currentQ].sub;
        quoteText.style.opacity = '1';
        renderDots();
      }, 400);
      quoteText.style.transition = 'opacity 0.4s';
    }

    renderDots();
    const interval = setInterval(() => {
      currentQ = (currentQ + 1) % quotes.length;
      showQuote();
    }, 5000);

    // Pause on hover
    quoteText.closest('.quote-block')?.addEventListener('mouseenter', () => clearInterval(interval));
  }

  /* ── COST BAR ANIMATION ON LOAD ── */
  setTimeout(() => {
    document.querySelectorAll('.cost-card .progress-fill[data-width]').forEach(fill => {
      fill.style.transition = 'width 1.5s cubic-bezier(0.16,1,0.3,1) 0.5s';
      fill.style.width = fill.dataset.width;
    });
  }, 500);

})();