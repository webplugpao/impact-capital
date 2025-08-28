/* ========= Smooth Scroll for in-page links ========= */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id && id.length > 1) {
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ========= Demo Contact Form ========= */
document.querySelector('.contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks! (Demo form)');
});

/* ========= Theme (Light/Dark) with persistence ========= */
const root = document.documentElement;
const STORAGE_KEY = 'theme'; // 'dark' | 'light'
const toggleBtn = document.getElementById('themeToggle');

// Apply theme helper
function applyTheme(mode) {
  if (mode === 'dark') root.classList.add('dark');
  else root.classList.remove('dark');
}

// Determine initial theme: saved -> system -> light
(function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved);
    return;
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
})();

// Keep icon in sync with current theme
function setToggleIcon() {
  if (!toggleBtn) return;
  toggleBtn.textContent = root.classList.contains('dark') ? '☀️' : '🌙';
}
setToggleIcon();

// Toggle on click + persist
toggleBtn?.addEventListener('click', () => {
  const next = root.classList.toggle('dark') ? 'dark' : 'light';
  localStorage.setItem(STORAGE_KEY, next);
  setToggleIcon();
});

// If the user hasn’t explicitly chosen a theme yet, respond to system changes live
const mql = window.matchMedia('(prefers-color-scheme: dark)');
mql.addEventListener?.('change', (e) => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') return; // respect user choice
  applyTheme(e.matches ? 'dark' : 'light');
  setToggleIcon();
});
