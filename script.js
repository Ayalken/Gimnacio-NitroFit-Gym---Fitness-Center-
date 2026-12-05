const menuButton = document.querySelector('.menu-toggle');
const topNavigation = document.querySelector('#top-nav');
const sideIndex = document.querySelector('.side-index');
const indexToggle = document.querySelector('.index-toggle');

function closeTopNavigation() {
  if (!topNavigation || !menuButton) return;
  topNavigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  topNavigation.querySelectorAll('.top-dropdown[open]').forEach((details) => { details.open = false; });
}

if (menuButton && topNavigation) {
  menuButton.addEventListener('click', () => {
    const opened = topNavigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(opened));
  });
  topNavigation.querySelectorAll('.top-dropdown').forEach((details) => {
    details.addEventListener('toggle', () => {
      if (details.open) topNavigation.querySelectorAll('.top-dropdown').forEach((other) => {
        if (other !== details) other.open = false;
      });
    });
  });
  topNavigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeTopNavigation));
}

if (indexToggle && sideIndex) {
  if (window.matchMedia('(max-width: 850px)').matches) {
    sideIndex.classList.remove('open');
    indexToggle.setAttribute('aria-expanded', 'false');
  }
  indexToggle.addEventListener('click', () => {
    const opened = sideIndex.classList.toggle('open');
    indexToggle.setAttribute('aria-expanded', String(opened));
  });
  sideIndex.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 850px)').matches) {
      sideIndex.classList.remove('open');
      indexToggle.setAttribute('aria-expanded', 'false');
    }
  }));
}