const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function parts(root: Element) {
  return {
    tabs: [...root.querySelectorAll<HTMLButtonElement>(':scope > .dossier-tabs > [role="tab"]')],
    panels: [...root.querySelectorAll<HTMLElement>(':scope > .dossier-stage > [role="tabpanel"]')],
  };
}

function select(next: HTMLButtonElement) {
  const root = next.closest('[data-switch]');
  if (!root) return;
  const { tabs, panels } = parts(root);
  const id = next.getAttribute('aria-controls');

  tabs.forEach((tab) => {
    const on = tab === next;
    tab.setAttribute('aria-selected', on ? 'true' : 'false');
    tab.tabIndex = on ? 0 : -1;
  });
  panels.forEach((panel) => {
    const on = panel.id === id;
    panel.hidden = !on;
    panel.classList.toggle('is-on', on);
    if (on) panel.querySelectorAll('img[loading="lazy"]').forEach((img) => img.setAttribute('loading', 'eager'));
    if (on && !reduce()) {
      panel.classList.remove('is-in');
      void panel.offsetWidth;
      panel.classList.add('is-in');
    }
  });

  if (root.classList.contains('dossier')) {
    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')) || 76;
    const top = root.getBoundingClientRect().top;
    if (top < header) window.scrollTo({ top: window.scrollY + top - header - 16, behavior: 'auto' });
  }
}

document.addEventListener('click', (event) => {
  const tab = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-switch] .dossier-tab');
  if (tab) select(tab);
});

document.addEventListener('keydown', (event) => {
  const tab = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-switch] .dossier-tab');
  if (!tab || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
  const root = tab.closest('[data-switch]');
  if (!root) return;
  const { tabs } = parts(root);
  const index = tabs.indexOf(tab);
  if (index < 0) return;
  event.preventDefault();
  const last = tabs.length - 1;
  const target =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? last
        : event.key === 'ArrowRight'
          ? (index + 1) % tabs.length
          : (index - 1 + tabs.length) % tabs.length;
  tabs[target].focus();
  select(tabs[target]);
});
