/* Small progressive enhancement: theme switch + demo interaction. */
(() => {
  const themeButton = document.querySelector('.icon-button');
  const newProjectButton = document.getElementById('newProject');
  const toast = document.getElementById('toast');
  let toastTimer;

  // Toggle light/dark theme when the notification control is clicked.
  // The button label is updated so the interaction remains accessible.
  themeButton?.addEventListener('click', () => {
    const isDark = document.body.dataset.theme === 'dark';
    document.body.dataset.theme = isDark ? 'light' : 'dark';
    themeButton.setAttribute('aria-label', isDark ? 'Notifications and switch to dark theme' : 'Notifications and switch to light theme');
  });

  newProjectButton?.addEventListener('click', () => {
    toast?.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast?.classList.remove('show'), 2600);
  });
})();
