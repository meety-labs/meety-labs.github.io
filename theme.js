(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const media = matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('meety-labs-theme'); } catch {}
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  const dark = () => root.dataset.theme === 'dark' || (root.dataset.theme === 'system' && media.matches);
  function refresh() {
    const next = dark() ? 'light' : 'dark';
    button.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    button.title = 'Switch to ' + next + ' theme';
    button.querySelector('.theme-icon').textContent = dark() ? '☀' : '☾';
  }
  button.hidden = false;
  refresh();
  button.addEventListener('click', () => {
    root.dataset.theme = dark() ? 'light' : 'dark';
    try { localStorage.setItem('meety-labs-theme', root.dataset.theme); } catch {}
    refresh();
  });
  media.addEventListener('change', refresh);
})();
