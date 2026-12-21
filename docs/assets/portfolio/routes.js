(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.route-row #theme');
  const menu = document.querySelector('.route-menu');
  const year = document.getElementById('y');
  if (year) year.textContent = new Date().getFullYear();
  const render = () => toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'light'));
  // Older interactive templates already register the theme button.
  if (!document.querySelector('script[src$="/cinema-home.js"],script[src$="/case-study-v2.js"],script[src$="/evidence-files.js"],script[src$="/contact-ar.js"],script[src$="/site-v1.js"]')) {
    try { root.dataset.theme = localStorage.getItem('majid-theme') === 'light' ? 'light' : 'dark'; } catch {}
    toggle.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('majid-theme',root.dataset.theme); } catch {}
    });
  }
  toggle.hidden = false;
  render();
  new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('keydown',event => {
    if (menu.open && event.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  for (const type of ['click','focusin']) document.addEventListener(type,event => {
    if (!menu.contains(event.target) || (type === 'click' && event.target.closest('a'))) menu.open = false;
  });
  const alternate = document.querySelector('.route-lang');
  if (alternate.pathname.replace('/ar/','/') === location.pathname.replace('/ar/','/')) {
    alternate.addEventListener('click',() => {
      alternate.search = location.search;
      alternate.hash = location.hash;
    });
  }
})();
