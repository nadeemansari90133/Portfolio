// =========================================================================
// main.js — small enhancements only. The page must still be readable and
// usable if this file fails to load (that is "progressive enhancement").
// This file is loaded with the "defer" attribute, so the HTML is already
// parsed when it runs.
// =========================================================================

'use strict';


// -------------------------------------------------------------------------
// MILESTONE 5 — Mobile nav toggle
// Steps:
//   1. Select the menu button and the nav list with document.querySelector().
//   2. If either is missing, stop (return) so nothing breaks.
//   3. On "click": toggle the class "is-open" on the list.
//   4. Keep aria-expanded on the button in sync ("true" / "false") so screen
//      reader users know whether the menu is open.
//   5. Bonus: close the menu when a nav link is clicked.
// -------------------------------------------------------------------------

// TODO (Milestone 5): write your nav toggle code here.



// -------------------------------------------------------------------------
// MILESTONE 7 (optional) — Light / dark theme toggle, saved in localStorage
// Steps:
//   1. On page load, read the saved theme: localStorage.getItem('theme').
//   2. If nothing is saved, you may fall back to the system preference
//      using window.matchMedia('(prefers-color-scheme: dark)').matches.
//   3. Apply it by setting document.documentElement.dataset.theme.
//   4. On toggle-button click: switch the theme, apply it, and save it
//      with localStorage.setItem('theme', ...).
//   5. Set aria-pressed on the button to "true" when dark is on, "false"
//      otherwise (keep the button's label text fixed, e.g. "Dark mode").
// -------------------------------------------------------------------------

// TODO (Milestone 7): write your theme toggle code here.



// -------------------------------------------------------------------------
// MILESTONE 8 (small extra) — Footer year
// TODO: put the current year into the footer automatically.
//       Target ONLY a <span id="year"> inside the footer, not the whole <p>.
//       (hint: new Date().getFullYear()).
// -------------------------------------------------------------------------
