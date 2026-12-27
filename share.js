(() => {
  for (const bar of document.querySelectorAll('.share')) {
    const url = bar.dataset.url;
    const title = bar.dataset.title;
    const status = bar.querySelector('.share-status');
    const native = bar.querySelector('.share-native');
    if (native && navigator.share) {
      native.hidden = false;
      native.addEventListener('click', () => navigator.share({ title, url }).catch(() => {}));
    }
    const copy = bar.querySelector('.share-copy');
    if (copy && navigator.clipboard) {
      copy.hidden = false;
      copy.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(url);
          status.textContent = 'Link copied';
        } catch {
          status.textContent = 'Copy failed';
        }
        setTimeout(() => { status.textContent = ''; }, 2000);
      });
    }
  }
})();
