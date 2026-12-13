(function () {
  const storageKey = 'skillbridge-theme';
  const root = document.documentElement;
  let isDark = false;

  try { isDark = localStorage.getItem(storageKey) === 'dark'; } catch (error) {}

  function applyTheme(save) {
    root.dataset.theme = isDark ? 'dark' : 'light';
    const toggle = document.getElementById('themeToggle') || document.getElementById('globalThemeToggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      toggle.innerHTML = isDark
        ? '<i class="fas fa-sun" aria-hidden="true"></i><span>Use light theme</span>'
        : '<i class="fas fa-moon" aria-hidden="true"></i><span>Use dark theme</span>';
    }
    if (save) {
      try { localStorage.setItem(storageKey, isDark ? 'dark' : 'light'); } catch (error) {}
    }
  }

  applyTheme(false);

  function addToggleIfNeeded() {
    let toggle = document.getElementById('themeToggle');
    if (!toggle) {
      toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.id = 'globalThemeToggle';
      toggle.className = 'global-theme-toggle';
      toggle.innerHTML = isDark
        ? '<i class="fas fa-sun" aria-hidden="true"></i><span>Use light theme</span>'
        : '<i class="fas fa-moon" aria-hidden="true"></i><span>Use dark theme</span>';
      document.body.appendChild(toggle);
    }
    if (!toggle.dataset.themeBound) {
      toggle.dataset.themeBound = 'true';
      toggle.addEventListener('click', function () {
        isDark = !isDark;
        applyTheme(true);
      });
    }
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addToggleIfNeeded, { once: true });
  } else {
    addToggleIfNeeded();
  }
})();
