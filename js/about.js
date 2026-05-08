/* ═══════════════════════════════════════════
   ABOUT.JS — about.html exclusive logic
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── SKILL BARS on scroll ── */
  const skillObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.skill-fill[data-width]').forEach(fill => {
        setTimeout(() => {
          fill.style.width = fill.dataset.width + '%';
        }, 150);
      });
      skillObs.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skills-grid').forEach(el => skillObs.observe(el));

  /* ── TIMELINE stagger ── */
  const tlObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const content = entry.target.querySelector('.timeline-content');
      if (content) {
        content.style.animation = 'fadeInUp 0.7s cubic-bezier(0.16,1,0.3,1) both';
      }
      tlObs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.timeline-item').forEach((el, i) => {
    const content = el.querySelector('.timeline-content');
    if (content) {
      content.style.opacity   = '0';
      content.style.animationDelay = (i * 0.1) + 's';
    }
    tlObs.observe(el);
  });

  /* ── VALUE CARDS hover glow ── */
  document.querySelectorAll('.value-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 0 30px rgba(0,229,255,0.12)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
    });
  });

})();
