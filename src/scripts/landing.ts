/*
 * Landing sequence: the film plays the first time the visitor is in that section,
 * then the page glides to the client reviews, and once the reviews have played it
 * glides on to "Tell us about your requirement" (once per session, and only if the
 * visitor is not scrolling on their own). Later visits to the film stay paused
 * until the visitor starts it.
 */

type Lenisish = { scrollTo: (target: Element, options?: { offset?: number; duration?: number }) => void };

const SHOWN_KEY = 'tf-need-shown';
const SENT_KEY = 'tf-need-sent';
const FILM_SEEN_KEY = 'tf-film-seen';
const NEED_AFTER_REVIEWS_MS = 12000; // after the first review pops
const POP_GAP_MS = 450;
const HOVER_RATE = 0.65; // a little slower still while the pointer is over a certificate
const IDLE_MS = 5000;
const INVITE_AFTER_MS = 10000; // stay on the reviews this long before the blank "You" card, once per page load
let inviteShownThisLoad = false;

const viewportH = () =>
  Math.max(window.innerHeight || 0, document.documentElement?.clientHeight || 0, window.visualViewport?.height || 0, 1);

let lastInput = 0;
for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
  window.addEventListener(type, () => (lastInput = Date.now()), { passive: true });
}

const store = {
  get(area: 'session' | 'local', key: string) {
    try {
      return (area === 'session' ? sessionStorage : localStorage).getItem(key);
    } catch {
      return null;
    }
  },
  set(area: 'session' | 'local', key: string, value: string) {
    try {
      (area === 'session' ? sessionStorage : localStorage).setItem(key, value);
    } catch {
      /* private mode: the nudge may happen again, which is fine */
    }
  },
};

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const headerOffset = () => -(document.querySelector<HTMLElement>('[data-header]')?.offsetHeight ?? 76);

function glideTo(target: Element) {
  const lenis = (window as unknown as { __lenis?: Lenisish }).__lenis;
  if (lenis) lenis.scrollTo(target, { offset: headerOffset(), duration: 1.6 });
  else {
    const top = target.getBoundingClientRect().top + window.scrollY + headerOffset();
    window.scrollTo({ top, behavior: reduce() ? 'auto' : 'smooth' });
  }
}

const clock = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

/* ---------- "Tell us about your requirement" section ---------- */

function bindNeed(signal: AbortSignal) {
  const section = document.querySelector<HTMLElement>('[data-need]');
  if (!section) return null;
  const form = section.querySelector<HTMLFormElement>('[data-need-form]')!;
  const panels = section.querySelectorAll<HTMLElement>('[data-panel]');
  const rail = section.querySelectorAll<HTMLElement>('[data-rail]');
  const serviceLabel = section.querySelector<HTMLElement>('[data-need-service]')!;
  const serviceCaption = section.querySelector<HTMLElement>('[data-need-service-cap]');
  const error = section.querySelector<HTMLElement>('[data-need-error]')!;
  const submit = form.querySelector<HTMLButtonElement>('.need-submit')!;
  const thanks = section.querySelector<HTMLElement>('[data-need-thanks]')!;
  const serviceInput = form.querySelector<HTMLInputElement>('input[name="service"]')!;
  const tiles = Array.from(form.querySelectorAll<HTMLButtonElement>('[data-need-service-pick]'));
  const doors = Array.from(form.querySelectorAll<HTMLElement>('.need-door'));
  const doorOf = (tile: HTMLButtonElement) => tile.closest<HTMLElement>('.need-door');
  // The section clips overflow, which would crop a fixed bar. Park it on the body.
  const go = section.querySelector<HTMLElement>('[data-need-go]');
  if (go) {
    document.body.append(go);
    signal.addEventListener('abort', () => go.remove());
  }
  let seen = false;

  const step = (n: 1 | 2 | 3, focus = true) => {
    form.dataset.step = String(n);
    section.dataset.step = String(n);
    panels.forEach((panel) => (panel.hidden = panel.dataset.panel !== String(n)));
    if (go) go.hidden = n !== 1 || !section.classList.contains('has-picks');
    rail.forEach((item) => {
      const i = Number(item.dataset.rail);
      item.classList.toggle('is-done', i < n);
      item.classList.toggle('is-now', i === n);
    });
    if (!focus) return;
    if (n === 2) window.setTimeout(() => form.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true }), 80);
    if (n === 3) thanks.focus({ preventScroll: true });
  };
  step(1, false);

  const SERVICE_ORDER = ['Security', 'Housekeeping', 'Manpower'];

  const pickedServices = () =>
    SERVICE_ORDER.filter((value) =>
      tiles.some((tile) => tile.dataset.needServicePick === value && doorOf(tile)?.classList.contains('is-picked')),
    );

  const servicePhrase = (values: string[]) => {
    if (values.length <= 1) return values[0] ?? '';
    if (values.length === 2) return `${values[0]} and ${values[1]}`;
    return `${values.slice(0, -1).join(', ')} and ${values[values.length - 1]}`;
  };

  const paintSelection = (advance: boolean) => {
    const values = pickedServices();
    for (const tile of tiles) {
      const on = doorOf(tile)?.classList.contains('is-picked') ?? false;
      tile.setAttribute('aria-pressed', on ? 'true' : 'false');
      const door = doorOf(tile);
      const label = door?.querySelector<HTMLElement>('[data-need-cta]');
      const mark = door?.querySelector<HTMLElement>('[data-need-cta-mark]');
      const name = tile.dataset.needServicePick ?? '';
      if (label) label.textContent = on ? 'Added' : `Add ${name.toLowerCase()}`;
      if (mark) mark.textContent = on ? '✓' : '→';
    }
    serviceInput.value = values.join(', ');
    const text = servicePhrase(values);
    if (text) {
      serviceLabel.textContent = text;
      if (serviceCaption) serviceCaption.textContent = text;
    }
    section.querySelectorAll<HTMLImageElement>('.need-chosen img').forEach((img) => {
      img.classList.toggle('is-on', values.includes(img.dataset.for ?? ''));
    });
    const figure = section.querySelector<HTMLElement>('.need-chosen');
    if (figure) figure.dataset.count = String(values.length);
    const count = go?.querySelector<HTMLElement>('[data-need-count]');
    const summary = go?.querySelector<HTMLElement>('[data-need-summary]');
    if (count) count.textContent = values.length === 1 ? '1 service selected' : `${values.length} services selected`;
    if (summary) summary.textContent = text;
    section.classList.toggle('has-picks', values.length > 0);
    if (go) go.hidden = values.length === 0 || form.dataset.step !== '1';
    if (advance && values.length) step(2);
  };

  /** A shortcut elsewhere on the page opens the form with one or more services already added. */
  const chooseServices = (values: string[]) => {
    const wanted = new Set(SERVICE_ORDER.filter((value) => values.includes(value)));
    if (!wanted.size) return;
    for (const tile of tiles) doorOf(tile)?.classList.toggle('is-picked', wanted.has(tile.dataset.needServicePick ?? ''));
    paintSelection(true);
  };
  const chooseService = (value: string) => chooseServices([value]);

  const reset = () => {
    form.reset();
    error.textContent = '';
    doors.forEach((door) => door.classList.remove('is-picked'));
    paintSelection(false);
    step(1, false);
  };

  section.querySelector('[data-need-back]')?.addEventListener('click', () => step(1), { signal });
  section.querySelector('[data-need-reset]')?.addEventListener('click', reset, { signal });
  go?.querySelector('[data-need-continue]')?.addEventListener('click', () => paintSelection(true), { signal });

  // Photo drifts a little with the pointer inside each door.
  if (!reduce() && window.matchMedia('(hover: hover)').matches) {
    doors.forEach((door) => {
      door.addEventListener(
        'pointermove',
        (event) => {
          const box = door.getBoundingClientRect();
          door.style.setProperty('--mx', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
          door.style.setProperty('--my', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
        },
        { signal },
      );
      door.addEventListener('pointerleave', () => { door.style.setProperty('--mx', '0'); door.style.setProperty('--my', '0'); }, { signal });
    });
  }

  tiles.forEach((tile) =>
    tile.addEventListener(
      'click',
      () => {
        doorOf(tile)?.classList.toggle('is-picked');
        paintSelection(false);
      },
      { signal },
    ),
  );

  form.addEventListener(
    'submit',
    async (event) => {
      event.preventDefault();
      if (form.dataset.step !== '2') return;
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const service = String(data.get('service') || '').trim();
      const city = String(data.get('city') || '').trim();
      const headcount = String(data.get('headcount') || '').trim();

      if (!service) {
        step(1);
        return;
      }
      if (!name) {
        error.textContent = 'Enter your name.';
        form.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
        return;
      }
      if (phone.replace(/\D/g, '').length < 8) {
        error.textContent = 'Enter a phone number with at least 8 digits.';
        form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
        return;
      }

      const readable = servicePhrase(service.split(', '));
      const lines = [`${readable} enquiry from the home page.`];
      if (city) lines.push(`City or site: ${city}`);
      if (headcount) lines.push(`Number of Manpower required: ${headcount}`);

      error.textContent = '';
      submit.disabled = true;
      submit.classList.add('is-busy');
      try {
        const response = await fetch('/api/enquiry', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ name, phone, email: '', service, message: lines.join('\n') }),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || 'The enquiry could not be sent.');
        store.set('local', SENT_KEY, '1');
        thanks.textContent = `Thank you, ${name.split(' ')[0]}`;
        step(3);
      } catch (reason) {
        const text = reason instanceof Error ? reason.message : 'The enquiry could not be sent.';
        error.innerHTML = '';
        error.append(`${text} Please call +91 9818331636 or `);
        const link = document.createElement('a');
        link.href = `${section.dataset.whatsapp}?text=${encodeURIComponent(`Hello Tiger Force, I need ${readable.toLowerCase()} services. ${lines.slice(1).join('. ')}`)}`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'send it on WhatsApp';
        error.append(link, '.');
      } finally {
        submit.disabled = false;
        submit.classList.remove('is-busy');
      }
    },
    { signal },
  );

  /**
   * Open the enquiry.
   * With services already chosen (popup / deep link): skip the doors, open the details form, scroll to it.
   * Without: scroll to the section so the visitor can pick on the doors.
   */
  const openServices = (values: string[] = []) => {
    section.classList.add('is-live');
    seen = true;
    store.set('session', SHOWN_KEY, '1');

    if (values.length) {
      chooseServices(values);
      // Form sheet is below the heading — scroll to that, not the section title.
      const sheet = section.querySelector<HTMLElement>('[data-panel="2"]') ?? section;
      window.setTimeout(() => {
        glideTo(sheet);
        form.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
      }, 120);
      return;
    }

    step(1, false);
    window.setTimeout(() => glideTo(section), 0);
  };

  // Any "Raise your requirement" button glides here (and can preselect one or more services).
  document.addEventListener(
    'click',
    (event) => {
      const trigger = (event.target as Element | null)?.closest<HTMLElement>('[data-need-open]');
      if (!trigger) return;
      event.preventDefault();
      const listed = (trigger.dataset.services || trigger.dataset.service || '')
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean);
      openServices(listed);
    },
    { signal },
  );

  // Invite popup (and any other caller) can open the form without relying on a click proxy.
  document.addEventListener(
    'tiger:need-open',
    ((event: CustomEvent<{ services?: string[] }>) => {
      openServices(event.detail?.services ?? []);
    }) as EventListener,
    { signal },
  );

  // Play the entrance once the section is on screen.
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      seen = true;
      store.set('session', SHOWN_KEY, '1');
      section.classList.add('is-live');
      observer.disconnect();
    },
    { threshold: 0.2 },
  );
  observer.observe(section);
  signal.addEventListener('abort', () => observer.disconnect());

  return {
    section,
    openServices,
    /** After the reviews have played, move on to this section if the visitor is idle on the reviews. */
    nudge(voices: HTMLElement) {
      if (seen || store.get('session', SHOWN_KEY) || store.get('local', SENT_KEY)) return;
      const box = voices.getBoundingClientRect();
      const vh = viewportH();
      const onReviews = box.top < vh * 0.5 && box.bottom > vh * 0.5;
      if (!onReviews || Date.now() - lastInput < IDLE_MS) return;
      glideTo(section);
    },
  };
}

/* ---------- Reviews: cards pop out and flow left to right ---------- */

function bindVoices(
  signal: AbortSignal,
  onPlayed: () => void,
  openNeed?: (services: string[]) => void,
) {
  const section = document.querySelector<HTMLElement>('[data-voices]');
  if (!section) return null;
  const flow = section.querySelector<HTMLElement>('[data-voice-flow]')!;
  const sources = Array.from(section.querySelectorAll<HTMLElement>('[data-voice-deck] > li'));
  const animations = new Set<Animation>();
  let live = false;
  let visible = false;
  let hovering = false;
  let next = 0;
  let played = false;
  let tick = 0;
  let lastRow = -1;
  let lastSpawn = 0;
  type Row = { card?: HTMLElement; startX: number };
  let rows: Row[] = [];

  const motion = !reduce();
  if (motion) flow.classList.add('is-flowing');

  const cardWidth = () => {
    const w = flow.clientWidth;
    // Wider cards wrap less, so two rows fit in the stage and a second card can enter behind the first.
    if (w < 560) return Math.min(280, Math.max(220, w - 72));
    if (w < 900) return Math.min(400, Math.max(340, w * 0.56));
    return Math.min(400, w * 0.4);
  };
  const speed = () => (flow.clientWidth < 560 ? 26 : 32); // px per second; slow enough to read each certificate

  let measured: { width: number; maxH: number } | null = null;
  const maxCardHeight = (width: number) => {
    if (measured && Math.abs(measured.width - width) < 4) return measured.maxH;
    let maxH = 0;
    for (const source of sources) {
      const probe = source.cloneNode(true) as HTMLElement;
      probe.style.width = `${width}px`;
      probe.style.position = 'absolute';
      probe.style.visibility = 'hidden';
      probe.style.pointerEvents = 'none';
      probe.setAttribute('aria-hidden', 'true');
      flow.append(probe);
      maxH = Math.max(maxH, probe.offsetHeight);
      probe.remove();
    }
    measured = { width, maxH: maxH || 180 };
    return measured.maxH;
  };

  let frame = { n: 1, width: 320, maxH: 180, gap: 24 };

  const layout = () => {
    const width = cardWidth();
    const maxH = maxCardHeight(width);
    const H = flow.clientHeight;
    // 20px keeps the quote mark, which hangs above each card, inside the stage.
    const mark = 20;
    const minGap = 28;
    let n = 1;
    if (mark + maxH * 2 + minGap <= H) n = 2;
    if (mark + maxH * 3 + minGap * 2 <= H) n = 3;
    if (rows.length !== n) rows = Array.from({ length: n }, () => ({ startX: 0 }));
    frame = { n, width, maxH, gap: n === 1 ? 0 : minGap };
  };

  // Measure where the row's newest card really is, so pauses, hover slow-downs and
  // throttled background tabs never leave a row waiting on a stale timer.
  const rowFree = (row: Row) => {
    if (!row.card || !row.card.isConnected) return true;
    const left = row.card.getBoundingClientRect().left - flow.getBoundingClientRect().left;
    return left > row.startX + row.card.offsetWidth + 28;
  };

  const spawn = () => {
    if (!live || !visible || document.hidden) return;
    layout();
    const now = performance.now();
    if (now - lastSpawn < POP_GAP_MS) return;
    const free = rows.map((row, i) => (rowFree(row) ? i : -1)).filter((i) => i >= 0);
    if (!free.length) return;
    const choices = free.length > 1 ? free.filter((i) => i !== lastRow) : free;
    const rowIndex = choices[Math.floor(Math.random() * choices.length)];
    lastRow = rowIndex;
    launch(rowIndex, 0);
    lastSpawn = now;

    if (!played) {
      played = true;
      window.setTimeout(() => !signal.aborted && onPlayed(), NEED_AFTER_REVIEWS_MS);
    }
  };

  /** Sends one card along a row. `traveled` (px) starts it part-way across, already popped, for the opening fill. */
  const launch = (rowIndex: number, traveled: number) => {
    if (!sources.length) return;
    const card = sources[next % sources.length].cloneNode(true) as HTMLElement;
    next += 1;
    card.setAttribute('aria-hidden', 'true');
    card.classList.add('is-live');
    const { n, width, maxH, gap } = frame;
    card.style.width = `${width}px`;
    flow.append(card);

    const h = card.offsetHeight;
    const w = card.offsetWidth;
    const W = flow.clientWidth;
    const H = flow.clientHeight;
    const stack = n * maxH + Math.max(0, n - 1) * gap;
    const topInset = Math.max(22, (H - stack) / 2);
    const y = topInset + rowIndex * (maxH + gap) + Math.max(0, (maxH - h) / 2);
    const startX = 0;
    const endX = W + 20;
    const tilt = (Math.random() - 0.5) * 4;
    const sway = (Math.random() - 0.5) * (n === 1 ? 14 : 8);
    const travel = Math.max(1, endX - startX);
    const duration = (travel / speed()) * 1000;
    const t = (x: number, py: number, s: number, r: number) =>
      `translate3d(${x}px, ${py}px, 0) scale(${s}) rotate(${r}deg)`;
    const popShare = Math.min(0.09, 900 / duration);
    const midX = startX + travel * 0.5;

    const head = (traveled / speed()) * 1000;
    // The leftmost card in a row decides when the row is free again; seeding launches that one first.
    if (traveled === 0 || !rows[rowIndex].card) rows[rowIndex] = { card, startX };

    const anim = card.animate(
      [
        { transform: t(startX - 28, y, 0.35, tilt * 3), opacity: 0, offset: 0, easing: 'cubic-bezier(.2,1.4,.4,1)' },
        { transform: t(startX, y, 1.06, tilt), opacity: 1, offset: popShare * 0.6 },
        { transform: t(startX + 8, y, 1, tilt), opacity: 1, offset: popShare, easing: 'linear' },
        { transform: t(midX, y + sway, 1, -tilt * 0.6), opacity: 1, offset: 0.55, easing: 'linear' },
        { transform: t(endX - w * 0.45, y, 0.96, tilt * 0.4), opacity: 1, offset: 0.9 },
        { transform: t(endX, y - sway * 0.4, 0.9, tilt), opacity: 0, offset: 1 },
      ],
      { duration, fill: 'both' },
    );
    if (traveled > 0) anim.currentTime = Math.min(Math.max(0, duration - 1), popShare * duration + head);
    if (hovering) anim.playbackRate = HOVER_RATE;
    animations.add(anim);
    anim.finished
      .then(() => {
        animations.delete(anim);
        card.remove();
        if (rows[rowIndex]?.card === card) rows[rowIndex] = { startX: 0 };
      })
      .catch(() => {
        animations.delete(anim);
        card.remove();
      });
    return { w, startX, endX };
  };

  /** Fill every row at once so the stage never opens on an empty box. */
  let seeded = false;
  const seed = () => {
    if (seeded || !motion) return;
    seeded = true;
    layout();
    const now = performance.now();
    const travel = flow.clientWidth + 20;
    rows.forEach((_, rowIndex) => {
      // Start cards part-way across so the stage looks busy the moment it appears.
      let traveled = 28 + rowIndex * frame.width * 0.42;
      for (let guard = 0; guard < 8; guard += 1) {
        if (traveled > travel - frame.width * 0.45) break;
        launch(rowIndex, traveled);
        traveled += frame.width + 32;
      }
    });
    lastSpawn = now;
    flow.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
  };

  const setRunning = (run: boolean) => {
    window.clearInterval(tick);
    if (run && motion) {
      animations.forEach((a) => {
        a.playbackRate = hovering ? HOVER_RATE : 1;
        a.play();
      });
      spawn();
      tick = window.setInterval(spawn, 250);
    } else {
      animations.forEach((a) => a.pause());
    }
  };

  /* The next letter: a blank review signed "You", once per page load on the reviews. */
  const invite = (() => {
    const box = section.querySelector<HTMLElement>('[data-voice-invite]');
    const home = box?.parentElement;
    let timer = 0;
    let armedAt = 0;
    let waited = 0;
    let open = false;
    let returnFocus: HTMLElement | null = null;
    const done = () => inviteShownThisLoad;

    const close = (restore = true) => {
      if (!box || !open) return;
      open = false;
      box.classList.remove('is-open');
      const finish = () => {
        box.hidden = true;
        box.classList.remove('is-closing');
        // Park it back in the section so a later boot can find it again.
        if (home && box.parentElement !== home) home.append(box);
      };
      if (reduce()) finish();
      else {
        box.classList.add('is-closing');
        window.setTimeout(finish, 300);
      }
      if (restore) returnFocus?.focus({ preventScroll: true });
    };

    const clearTimer = () => {
      window.clearTimeout(timer);
      timer = 0;
    };

    const show = () => {
      clearTimer();
      if (!box || open || done() || signal.aborted) return;
      // The wait only counts while this tab is open on the reviews.
      if (!visible || document.hidden) {
        waited = document.hidden ? INVITE_AFTER_MS : 0;
        return;
      }
      open = true;
      inviteShownThisLoad = true;
      // Lift out of .voices (overflow:hidden) so the dialog covers the viewport.
      document.body.append(box);
      returnFocus = document.activeElement as HTMLElement | null;
      box.querySelectorAll<HTMLButtonElement>('[data-voice-pick]').forEach((button) => {
        button.classList.remove('is-on');
        button.setAttribute('aria-pressed', 'false');
      });
      const go = box.querySelector<HTMLButtonElement>('[data-voice-invite-go]');
      if (go) {
        go.disabled = true;
        go.textContent = 'Choose a service';
      }
      box.hidden = false;
      box.classList.add('is-open');
      box.setAttribute('aria-modal', 'true');
      box.querySelector<HTMLElement>('[data-voice-pick]')?.focus({ preventScroll: true });
    };

    const picks = () =>
      Array.from(box?.querySelectorAll<HTMLButtonElement>('[data-voice-pick].is-on') ?? [])
        .map((button) => button.dataset.voicePick ?? '')
        .filter(Boolean);

    const syncPicks = () => {
      if (!box) return;
      const go = box.querySelector<HTMLButtonElement>('[data-voice-invite-go]');
      const selected = picks();
      if (go) {
        go.disabled = selected.length === 0;
        go.textContent =
          selected.length === 0
            ? 'Choose a service'
            : selected.length === 1
              ? `Continue with ${selected[0]}`
              : `Continue with ${selected.length} services`;
      }
    };

    box?.addEventListener(
      'click',
      (event) => {
        const target = event.target as Element;
        const pick = target.closest<HTMLButtonElement>('[data-voice-pick]');
        if (pick) {
          pick.classList.toggle('is-on');
          pick.setAttribute('aria-pressed', String(pick.classList.contains('is-on')));
          syncPicks();
          return;
        }
        if (target.closest('[data-voice-invite-close]')) close();
        else if (target.closest('[data-voice-invite-go]')) {
          const selected = picks();
          if (!selected.length) return;
          close(false);
          // Skip the "choose services" doors — they already picked. Open the details form.
          document.dispatchEvent(
            new CustomEvent('tiger:need-open', { detail: { services: selected } }),
          );
        } else if (target.closest('[data-need-open]')) close(false);
      },
      { signal },
    );
    document.addEventListener('keydown', (event) => event.key === 'Escape' && close(), { signal });
    signal.addEventListener('abort', () => {
      clearTimer();
      if (box && open) {
        open = false;
        box.hidden = true;
        box.classList.remove('is-open', 'is-closing');
        box.setAttribute('aria-modal', 'false');
        if (home && box.parentElement !== home) home.append(box);
      }
    });

    return {
      /** Arm the dwell. Time already waited on the reviews is kept; a running timer is left alone. */
      schedule() {
        if (!box || timer || open || done() || !visible || document.hidden) return;
        try {
          sessionStorage.removeItem('tf-invite-shown');
        } catch {
          /* ignore */
        }
        const remaining = Math.max(0, INVITE_AFTER_MS - waited);
        armedAt = Date.now();
        timer = window.setTimeout(show, remaining);
      },
      /** Tab hidden: keep the time already spent watching, and don't count time away. */
      pause() {
        if (!timer || open || done()) return;
        waited += Date.now() - armedAt;
        clearTimer();
      },
      /** Left the reviews before the wait finished — the next visit starts over. */
      cancel() {
        if (open || done()) return;
        clearTimer();
        waited = 0;
      },
      /** True while the overlay is up or has already been shown, so the auto-glide stays out of its way. */
      get engaged() {
        return open || inviteShownThisLoad;
      },
    };
  })();

  const begin = () => {
    if (live) return;
    live = true;
    section.classList.add('is-live');
    seed();
    if (!played) {
      played = true;
      window.setTimeout(() => !signal.aborted && onPlayed(), NEED_AFTER_REVIEWS_MS);
    }
    setRunning(visible);
    // Film can start the cards before the section is on screen. The invite waits until they're watching.
    if (visible) invite.schedule();
  };

  flow.addEventListener('pointerenter', (e) => {
    if ((e as PointerEvent).pointerType !== 'mouse') return;
    hovering = true;
    setRunning(visible && live);
  }, { signal });
  flow.addEventListener('pointerleave', () => {
    if (!hovering) return;
    hovering = false;
    setRunning(visible && live);
  }, { signal });

  /** True once the section has entered the lower part of the viewport (leaving the film). */
  const inView = () => {
    const box = section.getBoundingClientRect();
    const vh = viewportH();
    // Start as soon as the top of Appreciation Letters crosses ~88% down the screen —
    // i.e. the moment you swipe/scroll out of the hero, not after a deep threshold.
    return box.top < vh * 0.88 && box.bottom > vh * 0.12;
  };

  const sync = () => {
    const next = inView();
    if (next !== visible || !live) {
      visible = next;
      if (visible) begin();
      if (live) setRunning(visible);
    }
    if (document.hidden) return;
    // Only someone who stays on the reviews gets the card. Scrolling on resets the wait.
    if (visible) invite.schedule();
    else invite.cancel();
  };

  document.addEventListener('visibilitychange', () => {
    setRunning(!document.hidden && visible && live);
    if (document.hidden) invite.pause();
    else sync();
  }, { signal });

  // IntersectionObserver alone can miss Lenis/programmatic scrolls in some embeds —
  // pair it with scroll + rAF so a swipe from the hero always starts the cards.
  const observer = new IntersectionObserver(() => sync(), {
    threshold: [0, 0.01, 0.08, 0.15],
    rootMargin: '20% 0px 25% 0px',
  });
  observer.observe(section);

  const onScroll = () => sync();
  window.addEventListener('scroll', onScroll, { passive: true, signal });
  window.addEventListener('resize', onScroll, { passive: true, signal });

  type LenisScroll = { on: (e: string, fn: () => void) => void; off?: (e: string, fn: () => void) => void };
  let lenisBound: LenisScroll | undefined;
  const bindLenis = () => {
    if (lenisBound || signal.aborted) return;
    const lenis = (window as unknown as { __lenis?: LenisScroll }).__lenis;
    if (!lenis) return;
    lenisBound = lenis;
    lenis.on('scroll', onScroll);
  };
  bindLenis();
  // Lenis boots on the same page-load tick from Base.astro — retry once if it was late.
  window.setTimeout(bindLenis, 0);
  window.setTimeout(bindLenis, 120);

  // Catch the case where the section is already on screen when this binds.
  requestAnimationFrame(sync);

  signal.addEventListener('abort', () => {
    observer.disconnect();
    window.clearInterval(tick);
    lenisBound?.off?.('scroll', onScroll);
    animations.forEach((a) => a.cancel());
  });

  return { section, begin, invite };
}

/* ---------- Film ---------- */

function bindFilm(signal: AbortSignal, onEnded: () => void) {
  const film = document.querySelector<HTMLElement>('[data-film]');
  if (!film) return null;
  const frame = film.querySelector<HTMLElement>('.film-frame')!;
  const video = film.querySelector<HTMLVideoElement>('video')!;
  const bar = film.querySelector<HTMLElement>('.film-bar span')!;
  const time = film.querySelector<HTMLElement>('.film-time')!;
  const toggle = film.querySelector<HTMLButtonElement>('[data-film-toggle]')!;
  const mute = film.querySelector<HTMLButtonElement>('[data-film-mute]')!;
  const canvas = film.querySelector<HTMLCanvasElement>('.film-ambient canvas');
  const ctx = canvas?.getContext('2d', { willReadFrequently: false }) ?? null;
  // Autoplay only the first time this session the visitor is in the film section.
  let allowAutoplay = store.get('session', FILM_SEEN_KEY) !== '1';
  let wantsPlay = allowAutoplay;
  let visible = true;
  let entered = false;
  let raf = 0;
  let primed = false;

  const markFilmSeen = () => {
    allowAutoplay = false;
    store.set('session', FILM_SEEN_KEY, '1');
  };

  const setState = (state: string) => (frame.dataset.state = state);
  let closed = false;
  const length = () => {
    const d = video.duration;
    return d && Number.isFinite(d) ? d : 0;
  };
  const closeFilm = () => {
    if (closed) return;
    closed = true;
    wantsPlay = false;
    video.pause();
    setState('ended');
    onEnded();
  };

  const play = () =>
    video.play().then(
      () => setState('playing'),
      () => setState('blocked'),
    );

  const paint = () => {
    raf = 0;
    if (ctx && canvas && video.readyState >= 2) {
      // Blend each frame over the last so scene cuts melt into each other instead of flashing.
      ctx.globalAlpha = primed ? 0.08 : 1;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      primed = true;
    }
    if (!video.paused && !signal.aborted) raf = requestAnimationFrame(paint);
  };

  const setMuted = (muted: boolean) => {
    video.muted = muted;
    frame.classList.toggle('has-sound', !muted);
    mute.setAttribute('aria-pressed', String(!muted));
    mute.setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
  };

  video.addEventListener('play', () => {
    setState('playing');
    toggle.setAttribute('aria-label', 'Pause film');
    if (allowAutoplay) markFilmSeen();
    if (!raf) raf = requestAnimationFrame(paint);
  }, { signal });
  video.addEventListener('pause', () => {
    if (!video.ended) setState('paused');
    toggle.setAttribute('aria-label', 'Play film');
  }, { signal });
  video.addEventListener('loadeddata', () => {
    film.classList.add('is-loaded');
    paint();
  }, { signal });
  video.addEventListener('timeupdate', () => {
    const d = length();
    if (!d) return;
    bar.style.transform = `scaleX(${Math.min(1, video.currentTime / d)})`;
    time.textContent = `${clock(video.currentTime)} / ${clock(d)}`;
  }, { signal });
  video.addEventListener('ended', () => {
    closeFilm();
  }, { signal });

  toggle.addEventListener('click', () => {
    if (closed || video.ended) {
      closed = false;
      video.currentTime = 0;
      wantsPlay = true;
      play();
      return;
    }
    if (video.paused) {
      wantsPlay = true;
      play();
    } else {
      wantsPlay = false;
      video.pause();
    }
  }, { signal });

  // Set once the visitor uses the mute control, so the page never overrides their choice.
  let chosenSound = false;
  mute.addEventListener('click', () => {
    chosenSound = true;
    setMuted(!video.muted);
  }, { signal });

  film.querySelector('[data-film-sound-cta]')?.addEventListener('click', () => {
    chosenSound = true;
    closed = false;
    setMuted(false);
    if (video.ended || video.currentTime > length() - 0.5 || video.currentTime > 3) video.currentTime = 0;
    wantsPlay = true;
    play();
  }, { signal });

  film.querySelector('[data-film-replay]')?.addEventListener('click', () => {
    closed = false;
    video.currentTime = 0;
    wantsPlay = true;
    play();
  }, { signal });

  film.querySelector('[data-film-skip]')?.addEventListener('click', (event) => {
    const target = document.querySelector('#voices');
    if (!target) return;
    event.preventDefault();
    glideTo(target);
  }, { signal });

  // Sound starts one second after the page is ready. Until then, stay on the poster.
  let armed = false;

  const holdPaused = () => {
    wantsPlay = false;
    video.pause();
    if (!closed && !video.ended) setState('paused');
    toggle.setAttribute('aria-label', 'Play film');
  };

  // Pause while the film is off screen. After the first visit, leave it paused
  // until the visitor starts it again.
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        if (!video.paused) video.pause();
        if (entered) {
          markFilmSeen();
          wantsPlay = false;
        }
        return;
      }
      const firstEntry = !entered;
      entered = true;
      if (!armed || closed || video.ended) return;
      if (firstEntry && allowAutoplay && wantsPlay && video.paused) play();
    },
    { threshold: 0.25 },
  );
  observer.observe(frame);

  const armSound = window.setTimeout(() => {
    if (signal.aborted || closed) return;
    armed = true;
    if (!allowAutoplay) {
      holdPaused();
      return;
    }
    if (!wantsPlay) return;
    if (reduce()) {
      wantsPlay = false;
      video.pause();
      setState('paused');
      return;
    }
    // Browsers can refuse audible autoplay until a click or key. Fall back to muted,
    // then turn the sound on at the first interaction.
    setMuted(false);
    if (!visible) return;
    video.play().then(
      () => setState('playing'),
      () => {
        setMuted(true);
        play();
        const unlock = (event: Event) => {
          if ((event.target as Element | null)?.closest?.('[data-film-mute], [data-film-sound-cta]')) return;
          window.removeEventListener('pointerdown', unlock, true);
          window.removeEventListener('keydown', unlock, true);
          if (chosenSound || signal.aborted || closed) return;
          setMuted(false);
          if (wantsPlay && video.paused && visible) play();
        };
        window.addEventListener('pointerdown', unlock, { capture: true, signal });
        window.addEventListener('keydown', unlock, { capture: true, signal });
      },
    );
  }, allowAutoplay ? 1000 : 0);

  signal.addEventListener('abort', () => {
    window.clearTimeout(armSound);
    observer.disconnect();
    cancelAnimationFrame(raf);
    video.pause();
  });

  return { film, video };
}

/* ---------- Credentials and clients: play once on screen, count numbers up ---------- */

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? '';
  if (!target || reduce()) return;
  const start = performance.now();
  const duration = 1600;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3)))) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0' + suffix;
  requestAnimationFrame(tick);
}

function bindLive(signal: AbortSignal) {
  const sections = document.querySelectorAll<HTMLElement>('[data-live]');
  if (!sections.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const section = entry.target as HTMLElement;
        section.classList.add('is-live');
        section.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
        observer.unobserve(section);
      }
    },
    { threshold: 0.3 },
  );
  sections.forEach((section) => observer.observe(section));
  signal.addEventListener('abort', () => observer.disconnect());
}

/* ---------- Sequence ---------- */

let controller: AbortController | undefined;

function boot() {
  controller?.abort();
  if (!document.querySelector('[data-film], [data-voices], [data-need], [data-live]')) return;
  inviteShownThisLoad = false;
  controller = new AbortController();
  const { signal } = controller;

  bindLive(signal);
  const need = bindNeed(signal);
  const voices = bindVoices(
    signal,
    () => {
      const section = document.querySelector<HTMLElement>('[data-voices]');
      // The overlay is the invitation; don't also glide the page away from under it.
      if (section && !voices?.invite.engaged) need?.nudge(section);
    },
    (services) => need?.openServices(services),
  );
  bindFilm(signal, () => {
    // Move on to the reviews only if the visitor is still watching the film.
    const film = document.querySelector<HTMLElement>('[data-film]');
    if (!voices || !film) return;
    if (window.scrollY > film.offsetHeight * 0.45) return;
    window.setTimeout(() => {
      if (signal.aborted) return;
      voices.begin();
      glideTo(voices.section);
    }, 700);
  });
}

document.addEventListener('astro:page-load', boot);
document.addEventListener('astro:before-swap', () => controller?.abort());
