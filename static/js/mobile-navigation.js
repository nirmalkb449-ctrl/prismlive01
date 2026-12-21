/* Shared PrismLive navigation controller: one menu toggle per page. */
(() => {
  const button = document.getElementById('menuBtn');
  const menu = document.querySelector('.nav-menu, .nav-links');
  if (!button || !menu) return;
  const close = () => {
    menu.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open navigation menu');
  };
  const toggle = () => {
    const opened = menu.classList.toggle('open');
    button.setAttribute('aria-expanded', String(opened));
    button.setAttribute('aria-label', opened ? 'Close navigation menu' : 'Open navigation menu');
  };
  button.addEventListener('click', (event) => { event.preventDefault(); event.stopPropagation(); toggle(); });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) && !button.contains(event.target)) close();
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1000) close(); });
})();
