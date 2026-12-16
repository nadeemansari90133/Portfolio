/* ==========================================================
   Milestone 5: mobile nav toggle
   ========================================================== */

// 1. Find the button and the list it controls
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('#nav-list');

// 2. When the button is clicked...
menuToggle.addEventListener('click', () => {
  // classList.toggle adds .is-open if it's missing, removes it if present,
  // and RETURNS true if the class is now on
  const isOpen = navList.classList.toggle('is-open');

  // 3. Tell screen readers whether the menu is open (attributes are strings)
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

/* ==========================================================
   Milestone 7: light/dark theme saved in localStorage
   ========================================================== */

const themeToggle = document.querySelector('.theme-toggle');

// 1. Apply a theme: set data-theme on <html> and keep aria-pressed in sync
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;       // <html data-theme="dark">
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
}

// 2. Choose the starting theme: saved choice first, otherwise the OS setting
let savedTheme = null;
try {
  savedTheme = localStorage.getItem('theme');           // null if nothing saved
} catch (error) {
  // storage can be blocked (private mode, strict settings): carry on without it
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

// 3. On click, flip the theme and remember the choice
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem('theme', next);                // values are always strings
  } catch (error) {
    // not saved, but the toggle still works for this visit
  }
});

/* ==========================================================
   Milestone 8: footer year
   ========================================================== */

// Set only the year span, so the name next to it stays untouched.
// The typed year in the HTML is the fallback if this script doesn't run.
const yearSpan = document.querySelector('#year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}