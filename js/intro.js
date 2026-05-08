/* ═══════════════════════════════════════════
   INTRO.JS — Cinematic Intro Overlay Logic
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  const overlay = document.getElementById('intro-overlay');
  if (!overlay) return;

  /* ── Already seen this session? ── */
  if (sessionStorage.getItem('introShown')) {
    overlay.style.display = 'none';
    return;
  }

  /* ── Dismiss ── */
  function dismiss() {
    overlay.classList.add('hidden');
    sessionStorage.setItem('introShown', '1');
    setTimeout(() => { overlay.style.display = 'none'; }, 1300);
  }

  /* ── Auto-dismiss after 4.5s ── */
  const autoTimer = setTimeout(dismiss, 4500);

  /* ── Skip button ── */
  const skipBtn = overlay.querySelector('.intro-skip');
  if (skipBtn) {
    skipBtn.addEventListener('click', () => { clearTimeout(autoTimer); dismiss(); });
  }

  /* ── Click anywhere ── */
  overlay.addEventListener('click', (e) => {
    if (e.target !== skipBtn) { clearTimeout(autoTimer); dismiss(); }
  });

  /* ── Intro canvas mini-particles ── */
  const canvas = document.getElementById('intro-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;

    const pts = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2 + 0.5,
      a: Math.random(),
    }));

    function drawIntroParticles() {
      if (!document.getElementById('intro-overlay') ||
           document.getElementById('intro-overlay').style.display === 'none') return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,229,255,${p.a * 0.6})`;
        ctx.fill();
      });
      requestAnimationFrame(drawIntroParticles);
    }
    drawIntroParticles();
  }

})();