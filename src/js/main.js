document.addEventListener('DOMContentLoaded', async () => {
  // iPad kiosk guards
  document.addEventListener('gesturestart', e => e.preventDefault());
  document.addEventListener('dblclick',     e => e.preventDefault());
  if (screen.orientation?.lock) {
    screen.orientation.lock('landscape').catch(() => {});
  }

  // Load data before anything is shown
  await DataStore.load();

  // Splash → experience on tap
  const splash     = document.getElementById('screen-splash');
  const experience = document.getElementById('screen-experience');

  function enterExperience() {
    splash.classList.remove('active');
    experience.classList.add('active');
  }

  splash.addEventListener('click',      enterExperience, { once: true });
  splash.addEventListener('touchstart', enterExperience, { once: true, passive: true });

  // Boot experience module
  Experience.init();

  // Idle reset: return to splash after 4 minutes of no interaction
  let idleTimer;
  const IDLE_MS = 4 * 60 * 1000;

  function resetIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      experience.classList.remove('active');
      splash.classList.add('active');
      // Re-attach the enter handler
      splash.addEventListener('click',      enterExperience, { once: true });
      splash.addEventListener('touchstart', enterExperience, { once: true, passive: true });
    }, IDLE_MS);
  }

  ['touchstart', 'mousedown', 'click'].forEach(evt =>
    document.addEventListener(evt, resetIdle, { passive: true })
  );
  resetIdle();
});
