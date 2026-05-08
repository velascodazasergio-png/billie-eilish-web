/* ═══════════════════════════════════════════
   AUDIO.JS — Background Music Manager
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  const audio = document.getElementById('bg-audio');
  if (!audio) return;

  const wasMuted = localStorage.getItem('audioMuted') === 'true';

  audio.volume = 0;
  audio.muted  = wasMuted;

  /* ── Fade-in helper ── */
  function fadeIn(target = 0.25, duration = 3000) {
    if (audio.muted) return;
    const step  = target / (duration / 50);
    const timer = setInterval(() => {
      audio.volume = Math.min(target, audio.volume + step);
      if (audio.volume >= target) clearInterval(timer);
    }, 50);
  }

  /* ── Auto-play on first interaction ── */
  function tryPlay() {
    if (!audio.muted && audio.paused) {
      audio.play()
        .then(() => fadeIn())
        .catch(() => {}); // Blocked by browser — user must click audio button
    }
    document.removeEventListener('click', tryPlay);
    document.removeEventListener('keydown', tryPlay);
    document.removeEventListener('scroll', tryPlay);
  }

  document.addEventListener('click',   tryPlay, { once: true });
  document.addEventListener('keydown', tryPlay, { once: true });
  document.addEventListener('scroll',  tryPlay, { once: true, passive: true });

  /* ── Expose API ── */
  window.AudioManager = {
    play()   { audio.play().then(() => fadeIn()).catch(() => {}); },
    pause()  { audio.pause(); },
    mute()   { audio.muted = true;  localStorage.setItem('audioMuted', 'true');  },
    unmute() { audio.muted = false; localStorage.setItem('audioMuted', 'false'); fadeIn(); },
    toggle() {
      if (audio.paused || audio.muted) { this.unmute(); this.play(); }
      else                              { this.mute(); this.pause(); }
    },
    setVolume(v) { audio.volume = Math.max(0, Math.min(1, v)); },
  };

})();
