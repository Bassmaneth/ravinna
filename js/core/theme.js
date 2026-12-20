/**
 * Light and dark mode. Remembers the visitor's choice; the first visit uses dark.
 */

const THEME_KEY = 'ravinna-theme';

const currentTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  document.querySelectorAll('.tg').forEach((b) => {
    b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#0A0C12' : '#F4F6FB');
}

function initTheme() {
  let t = null;
  try {
    t = localStorage.getItem(THEME_KEY);
  } catch (e) {}
  applyTheme(t === 'light' ? 'light' : 'dark');
}

function toggleTheme() {
  const t = currentTheme() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch (e) {}
  applyTheme(t);
}

/* Theme button: shows the moon in dark mode and the sun in light mode. */
const themeToggle = () =>
  `<button class="tg" type="button" aria-label="${currentTheme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}" onclick="toggleTheme()"><svg viewBox="0 0 24 24" class="tg-sun" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg viewBox="0 0 24 24" class="tg-moon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg></button>`;
