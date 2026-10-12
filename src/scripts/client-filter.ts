document.addEventListener('click', (event) => {
  const chip = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-client-filter] button');
  if (!chip) return;
  const group = chip.closest('[data-client-filter]');
  const grid = document.querySelector<HTMLElement>('[data-client-grid]');
  if (!group || !grid) return;

  const sector = chip.dataset.sector || 'all';
  group.querySelectorAll('button').forEach((button) => button.setAttribute('aria-pressed', String(button === chip)));

  let shown = 0;
  grid.querySelectorAll<HTMLElement>('.logo-cell').forEach((cell) => {
    const match = sector === 'all' || (cell.dataset.sectors || '').split(' ').includes(sector);
    cell.hidden = !match;
    cell.classList.remove('is-in');
    if (match) {
      cell.style.removeProperty('opacity');
      cell.style.removeProperty('visibility');
      cell.style.setProperty('--i', String(shown));
      void cell.offsetWidth;
      cell.classList.add('is-in');
      shown += 1;
    }
  });

  const status = document.querySelector('[data-client-status]');
  if (status) status.textContent = `${shown} clients shown`;
});
