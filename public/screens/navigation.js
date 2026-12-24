{
  const head = document.querySelector('.shared-navigation');
  const menu = head?.querySelector('.main-menu');
  menu?.addEventListener('click', () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true')));
  head?.querySelector('nav').addEventListener('click', event => {
    if (event.target.closest('a')) menu?.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      menu.setAttribute('aria-expanded', 'false');
      menu.focus();
    }
  });
}
