/* ═══════════════════════════════════════════
   ANIMATIONS.JS — Scroll Reveal, Parallax, Counters
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── INTERSECTION OBSERVER REVEAL ── */
  const revealTargets = document.querySelectorAll('[data-reveal], .reveal-up, .stagger');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach(el => observer.observe(el));

  /* ── SKILL BARS (triggered on reveal) ── */
  const skillObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.skill-fill');
        if (fill) {
          const target = fill.dataset.width || '0';
          setTimeout(() => { fill.style.width = target + '%'; }, 200);
        }
        skillObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-bar-card').forEach(el => skillObs.observe(el));

  /* ── ANIMATED COUNTERS ── */
  function animateCounter(el, target, duration = 1800, prefix = '', suffix = '') {
    let start = null;
    const startVal = 0;

    function step(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4); // ease-out quart
      const current = startVal + (target - startVal) * eased;
      el.textContent = prefix + Math.round(current).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el  = entry.target;
        const raw = el.dataset.counter;
        if (raw === undefined) return;
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        animateCounter(el, parseFloat(raw), 2000, prefix, suffix);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter]').forEach(el => counterObs.observe(el));

  /* ── TILT CARDS ── */
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const rx = (e.clientY - cy) / (rect.height / 2) * -8;
      const ry = (e.clientX - cx) / (rect.width  / 2) *  8;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ── PARALLAX ── */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      parallaxEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax || 0.05);
        const rect  = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2 - window.innerHeight / 2;
        el.style.transform = `translateY(${center * speed}px)`;
      });
    }, { passive: true });
  }

  /* ── COST BAR ANIMATION ── */
  const costObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.progress-fill[data-width]').forEach(fill => {
          setTimeout(() => { fill.style.width = fill.dataset.width; }, 300);
        });
        costObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.cost-grid').forEach(el => costObs.observe(el));

  /* ── SMOOTH SCROLL ANCHORS ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
