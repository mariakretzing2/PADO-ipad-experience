document.addEventListener('DOMContentLoaded', () => {
  Router.init();

  // Prevent pinch-zoom and double-tap zoom on iPad
  document.addEventListener('gesturestart', e => e.preventDefault());
  document.addEventListener('dblclick', e => e.preventDefault());

  // Lock to landscape orientation if the API is available
  if (screen.orientation?.lock) {
    screen.orientation.lock('landscape').catch(() => {});
  }
});
