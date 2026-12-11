(() => {
  const root = document.querySelector('[data-capability-grid]');
  const controls = document.querySelectorAll('[data-filter]');
  const count = document.querySelector('[data-filter-count]');
  if (!root || !controls.length) return;

  const cards = Array.from(root.querySelectorAll('[data-category]'));

  const applyFilter = (filter) => {
    let visible = 0;
    cards.forEach((card) => {
      const categories = (card.dataset.category || '').split(/\s+/).filter(Boolean);
      const show = filter === 'all' || categories.includes(filter);
      card.hidden = !show;
      if (show) visible += 1;
    });

    controls.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    if (count) count.textContent = `Showing ${visible} ${visible === 1 ? 'discipline' : 'disciplines'}`;
  };

  controls.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.filter || 'all'));
  });

  applyFilter('all');
})();