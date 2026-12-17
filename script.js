const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
const header = document.querySelector('.site-header');
const mobileMenu = window.matchMedia('(max-width: 760px)');

function setMenu(open, returnFocus = false) {
  if (!menuButton || !navigation) return;

  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  navigation.classList.toggle('open', open);

  if (returnFocus) menuButton.focus();
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  setMenu(!isOpen);
});

header?.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMenu(false, true);
  }
});

document.addEventListener('click', (event) => {
  const isOpen = menuButton?.getAttribute('aria-expanded') === 'true';
  if (isOpen && header && !header.contains(event.target)) setMenu(false);
});

function handleBreakpointChange(event) {
  if (!event.matches) setMenu(false);
}

if (typeof mobileMenu.addEventListener === 'function') {
  mobileMenu.addEventListener('change', handleBreakpointChange);
} else {
  mobileMenu.addListener(handleBreakpointChange);
}

if (menuButton && navigation) {
  document.documentElement.classList.replace('no-js', 'js');
}
