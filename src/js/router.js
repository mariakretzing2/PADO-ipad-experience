const Router = (() => {
  let current = null;

  function navigateTo(screenId) {
    const next = document.getElementById(`screen-${screenId}`);
    if (!next || next === current) return;

    if (current) current.classList.remove('active');
    next.classList.add('active');
    current = next;
  }

  function init() {
    // Splash tap → home
    document.getElementById('screen-splash').addEventListener('click', () => {
      navigateTo('home');
    });

    // Tile and back-button navigation via data-target
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-target]');
      if (btn) navigateTo(btn.dataset.target);
    });

    // Start on splash
    navigateTo('splash');

    // Idle reset: return to splash after 3 minutes of no interaction
    let idleTimer;
    const IDLE_MS = 3 * 60 * 1000;

    function resetIdle() {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => navigateTo('splash'), IDLE_MS);
    }

    ['touchstart', 'mousedown'].forEach(evt =>
      document.addEventListener(evt, resetIdle, { passive: true })
    );
    resetIdle();
  }

  return { init, navigateTo };
})();
