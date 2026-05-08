/* ═══════════════════════════════════════════
   APP.JS — Bootstrap: Navbar, Footer, Cursor
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── NAVBAR HTML ── */
  const NAV_HTML = `
  <nav class="navbar" id="mainNav">
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">
        <span class="nav-logo-icon">🌊</span>
        <span class="nav-logo-text">Saving For <em>The Tour</em></span>
      </a>
      <div class="nav-links" id="navLinks">
        <a href="index.html"   class="nav-link">Home</a>
        <a href="savings.html" class="nav-link">Tracker</a>
        <a href="about.html"   class="nav-link">About</a>
        <a href="creator.html" class="nav-link">Creator</a>
      </div>
      <div class="nav-actions">
        <button class="nav-audio-btn" id="navAudioBtn" title="Toggle audio">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" id="audioIcon">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
          </svg>
        </button>
        <button class="hamburger" id="hamburger" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>`;

  /* ── FOOTER HTML ── */
  const FOOTER_HTML = `
  <footer class="footer">
    <div class="footer-top"></div>
    <div class="container footer-grid">
      <div class="footer-brand">
        <span class="footer-logo">🌊 Saving For <em>The Tour</em></span>
        <p class="footer-tagline">A personal financial journey.<br>Inspired by Billie Eilish.</p>
        <div class="footer-socials">
          <a href="#" class="footer-social-btn" title="GitHub">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>
          <a href="#" class="footer-social-btn" title="Twitter/X">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
        </div>
      </div>
      <div class="footer-nav">
        <h4 class="footer-nav-title">Pages</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="savings.html">Savings Tracker</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="creator.html">The Creator</a></li>
        </ul>
      </div>
      <div class="footer-nav">
        <h4 class="footer-nav-title">Goal</h4>
        <ul>
          <li><span class="footer-detail">Target: <strong class="text-glow">$3,000</strong></span></li>
          <li><span class="footer-detail">For the Billie Eilish Tour</span></li>
          <li><span class="footer-detail">Built with 🌊 & vanilla JS</span></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>Made with passion by <span class="text-glow">Sergio Velasco Daza</span> · 2025</p>
    </div>
  </footer>`;

  /* ── NAVBAR CSS (injected) ── */
  const NAV_CSS = `
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 9990;
    background: rgba(2,12,20,0.8);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(0,229,255,0.1);
    transition: all 0.3s ease;
  }
  .navbar.scrolled { background: rgba(2,12,20,0.95); border-color: rgba(0,229,255,0.18); }
  .nav-inner {
    max-width: 1200px; margin: 0 auto; padding: 0 24px;
    display: flex; align-items: center; justify-content: space-between;
    height: 70px;
  }
  .nav-logo {
    display: flex; align-items: center; gap: 10px;
    font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 700;
    color: var(--text); text-decoration: none;
  }
  .nav-logo-icon { font-size: 1.3rem; }
  .nav-logo-text em { color: var(--glow); font-style: normal; }
  .nav-links {
    display: flex; align-items: center; gap: 8px;
  }
  .nav-link {
    font-family: 'Syne', sans-serif; font-size: 0.82rem; font-weight: 600;
    letter-spacing: 0.06em; color: var(--muted); text-decoration: none;
    padding: 8px 16px; border-radius: 50px;
    transition: all 0.3s; position: relative;
  }
  .nav-link:hover, .nav-link.active {
    color: var(--glow); background: rgba(0,229,255,0.08);
  }
  .nav-actions { display: flex; align-items: center; gap: 12px; }
  .nav-audio-btn {
    width: 36px; height: 36px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: rgba(0,229,255,0.08); border: 1px solid rgba(0,229,255,0.2);
    color: var(--glow); cursor: pointer; transition: all 0.3s;
  }
  .nav-audio-btn:hover { background: rgba(0,229,255,0.18); }
  .hamburger {
    display: none; flex-direction: column; gap: 5px;
    width: 36px; height: 36px; padding: 8px;
    cursor: pointer; background: none; border: none;
  }
  .hamburger span {
    display: block; width: 100%; height: 1.5px;
    background: var(--text); border-radius: 2px;
    transition: all 0.3s;
  }
  @media (max-width: 768px) { .hamburger { display: flex; } }
  .footer {
    position: relative; padding: 80px 0 0;
    border-top: 1px solid var(--border);
    background: rgba(2,12,20,0.8);
  }
  .footer-top {
    position: absolute; top: 0; left: 10%; right: 10%; height: 1px;
    background: linear-gradient(90deg, transparent, var(--glow), var(--billie), transparent);
  }
  .footer-grid {
    display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 48px;
    padding-bottom: 56px;
  }
  @media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr; } }
  .footer-brand { display: flex; flex-direction: column; gap: 16px; }
  .footer-logo {
    font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; color: var(--text);
  }
  .footer-logo em { color: var(--glow); font-style: normal; }
  .footer-tagline { font-size: 0.88rem; color: var(--muted); line-height: 1.6; font-weight: 300; }
  .footer-socials { display: flex; gap: 10px; }
  .footer-social-btn {
    width: 36px; height: 36px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: rgba(0,229,255,0.06); border: 1px solid var(--border);
    color: var(--muted); text-decoration: none; transition: all 0.3s;
  }
  .footer-social-btn:hover { color: var(--glow); border-color: var(--glow); background: rgba(0,229,255,0.12); }
  .footer-nav-title {
    font-family: 'Syne', sans-serif; font-size: 0.75rem; font-weight: 700;
    letter-spacing: 0.15em; text-transform: uppercase; color: var(--glow);
    margin-bottom: 20px;
  }
  .footer-nav ul { display: flex; flex-direction: column; gap: 10px; }
  .footer-nav a {
    font-size: 0.88rem; color: var(--muted); text-decoration: none;
    transition: color 0.3s;
  }
  .footer-nav a:hover { color: var(--text); }
  .footer-detail { font-size: 0.85rem; color: var(--muted); }
  .footer-bottom {
    border-top: 1px solid var(--border); padding: 24px;
    text-align: center; font-size: 0.8rem; color: var(--muted);
  }
  `;

  /* ── INJECT STYLES ── */
  const styleEl = document.createElement('style');
  styleEl.textContent = NAV_CSS;
  document.head.appendChild(styleEl);

  /* ── INJECT NAVBAR ── */
  const navPlaceholder = document.getElementById('navbar-placeholder');
  if (navPlaceholder) navPlaceholder.innerHTML = NAV_HTML;

  /* ── INJECT FOOTER ── */
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) footerPlaceholder.innerHTML = FOOTER_HTML;

  /* ── ACTIVE NAV LINK ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
  });

  /* ── NAVBAR SCROLL ── */
  const navbar = document.getElementById('mainNav');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* ── HAMBURGER ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }

  /* ── AUDIO BUTTON ── */
  const audioBtn  = document.getElementById('navAudioBtn');
  const audioIcon = document.getElementById('audioIcon');
  const bgAudio   = document.getElementById('bg-audio');

  if (audioBtn && bgAudio) {
    const MUTED_SVG = `<line x1="1" y1="1" x2="23" y2="23"/>
      <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/>
      <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/>
      <line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>`;

    const updateIcon = () => {
      if (bgAudio.muted || bgAudio.paused) {
        audioIcon.innerHTML = MUTED_SVG;
      } else {
        audioIcon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>`;
      }
    };

    audioBtn.addEventListener('click', () => {
      if (bgAudio.paused) {
        bgAudio.play().catch(() => {});
        bgAudio.muted = false;
        localStorage.setItem('audioMuted', 'false');
      } else {
        bgAudio.pause();
        localStorage.setItem('audioMuted', 'true');
      }
      updateIcon();
    });
    updateIcon();
  }

  /* ── CUSTOM CURSOR ── */
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (dot && ring && window.matchMedia('(pointer: fine)').matches) {
    let rx = 0, ry = 0;
    document.addEventListener('mousemove', e => {
      dot.style.left  = e.clientX + 'px';
      dot.style.top   = e.clientY + 'px';
      rx += (e.clientX - rx) * 0.15;
      ry += (e.clientY - ry) * 0.15;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
    });
    document.querySelectorAll('a, button, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', () => { ring.style.width = '48px'; ring.style.height = '48px'; });
      el.addEventListener('mouseleave', () => { ring.style.width = '32px'; ring.style.height = '32px'; });
    });
    const followCursor = () => {
      rx += (parseFloat(dot.style.left || 0) - rx) * 0.08;
      ry += (parseFloat(dot.style.top  || 0) - ry) * 0.08;
      requestAnimationFrame(followCursor);
    };
    followCursor();
  }

  /* ── MOUSE GLOW ── */
  const mouseGlow = document.getElementById('mouse-glow') || document.querySelector('.mouse-glow');
  if (mouseGlow) {
    document.addEventListener('mousemove', e => {
      mouseGlow.style.left = e.clientX + 'px';
      mouseGlow.style.top  = e.clientY + 'px';
    }, { passive: true });
  }

  /* ── STARS ── */
  function createStars(container, count = 120) {
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      const size = Math.random() * 2.5 + 0.5;
      star.style.cssText = `
        width:${size}px; height:${size}px;
        left:${Math.random()*100}%;
        top:${Math.random()*100}%;
        --dur:${Math.random()*4+2}s;
        --delay:${Math.random()*5}s;
        --min-op:${Math.random()*0.3+0.1};
      `;
      container.appendChild(star);
    }
  }
  createStars(document.getElementById('starsLayer'));
  createStars(document.getElementById('hero-stars'), 80);

})();
