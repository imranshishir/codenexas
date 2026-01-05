(function () {
  const btn = document.querySelector('[data-menu-btn]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (!btn || !menu) return;

  function setOpen(isOpen) {
    menu.dataset.open = isOpen ? 'true' : 'false';
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  btn.addEventListener('click', () => {
    const isOpen = menu.dataset.open !== 'true';
    setOpen(isOpen);
  });

  // Close menu when clicking a link
  menu.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (a) setOpen(false);
  });

  // Close on Escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });

  // Close when resizing to desktop
  const mq = window.matchMedia('(min-width: 561px)');
  mq.addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
})();