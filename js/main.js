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