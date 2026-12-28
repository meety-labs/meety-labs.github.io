(() => {
  const tag = document.querySelector('script[data-goatcounter]');
  const out = document.querySelector('.visit-count');
  if (!tag || !out) return;
  const url = tag.dataset.goatcounter.replace(/\/count$/, '/counter/TOTAL.json');
  fetch(url)
    .then(r => (r.ok ? r.json() : Promise.reject()))
    .then(d => {
      if (!d.count) return;
      out.textContent = d.count + ' visits';
      out.hidden = false;
    })
    .catch(() => {});
})();
