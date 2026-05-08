/* ═══════════════════════════════════════════
   CREATOR.JS — creator.html exclusive logic
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── TECH CHIPS stagger reveal ── */
  const chips = document.querySelectorAll('.tech-chip');
  const chipObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      chips.forEach((chip, i) => {
        chip.style.opacity   = '0';
        chip.style.transform = 'translateY(20px)';
        setTimeout(() => {
          chip.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          chip.style.opacity    = '1';
          chip.style.transform  = 'translateY(0)';
        }, i * 40);
      });
      chipObs.disconnect();
    });
  }, { threshold: 0.2 });

  const stackSection = document.querySelector('.stack-section');
  if (stackSection) chipObs.observe(stackSection);

  /* ── STAT BLOCKS counter ── */
  const statObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.stat-block__num').forEach(num => {
        const raw = num.textContent.trim();
        if (raw === '∞') return;
        const target = parseInt(raw, 10);
        if (isNaN(target)) return;
        let start = null;
        const duration = 1200;
        function step(ts) {
          if (!start) start = ts;
          const p = Math.min((ts - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          num.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(step);
          else num.textContent = raw;
        }
        requestAnimationFrame(step);
      });
      statObs.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  const statsRow = document.querySelector('.stats-flex');
  if (statsRow) statObs.observe(statsRow);

  /* ── PROCESS STEPS hover ── */
  document.querySelectorAll('.process-step').forEach(step => {
    step.addEventListener('mouseenter', () => {
      step.style.boxShadow = '0 0 32px rgba(0,229,255,0.1)';
    });
    step.addEventListener('mouseleave', () => {
      step.style.boxShadow = '';
    });
  });

})();
