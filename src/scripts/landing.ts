/*
 * Landing sequence: the film plays on arrival, the page then glides to the client reviews,
 * and once the reviews have played it glides on to "What do you need from us?" (once per session,
 * and only if the visitor is not scrolling on their own).
 */

type Lenisish = { scrollTo: (target: Element, options?: { offset?: number; duration?: number }) => void };

const SHOWN_KEY = 'tf-need-shown';
const SENT_KEY = 'tf-need-sent';
const NEED_AFTER_REVIEWS_MS = 12000; // after the first review pops
const POP_GAP_MS = 450;
const HOVER_RATE = 0.3; // cards slow to a reading pace under the mouse instead of stopping
const IDLE_MS = 5000;
const INVITE_KEY = 'tf-invite-shown';
const INVITE_AFTER_MS = 7000; // after the reviews start, once per session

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

/* ---------- "What do you need from us?" section ---------- */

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
  let seen = false;

  const step = (n: 1 | 2 | 3, focus = true) => {
    form.dataset.step = String(n);
    section.dataset.step = String(n);
    panels.forEach((panel) => (panel.hidden = panel.dataset.panel !== String(n)));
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

  const chooseService = (value: string) => {
    const tile = tiles.find((item) => item.dataset.needServicePick === value);
    if (!tile) return;
    serviceInput.value = value;
    tiles.forEach((item) => item.classList.toggle('is-picked', item === tile));
    serviceLabel.textContent = value;
    if (serviceCaption) serviceCaption.textContent = value;
    form.dataset.service = value;
    step(2);
  };

  const reset = () => {
    form.reset();
    serviceInput.value = '';
    error.textContent = '';
    tiles.forEach((item) => item.classList.remove('is-picked'));
    step(1, false);
  };

  section.querySelector('[data-need-back]')?.addEventListener('click', () => step(1), { signal });
  section.querySelector('[data-need-reset]')?.addEventListener('click', reset, { signal });

  // Photo drifts a little with the pointer inside each door.
  if (!reduce() && window.matchMedia('(hover: hover)').matches) {
    tiles.forEach((tile) => {
      tile.addEventListener(
        'pointermove',
        (event) => {
          const box = tile.getBoundingClientRect();
          tile.style.setProperty('--mx', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
          tile.style.setProperty('--my', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
        },
        { signal },
      );
      tile.addEventListener('pointerleave', () => { tile.style.setProperty('--mx', '0'); tile.style.setProperty('--my', '0'); }, { signal });
    });
  }

  tiles.forEach((tile) =>
    tile.addEventListener(
      'click',
      () => {
        tile.classList.add('is-picked');
        window.setTimeout(() => chooseService(tile.dataset.needServicePick!), reduce() ? 0 : 220);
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
      const service = String(data.get('service') || '');
      const city = String(data.get('city') || '').trim();
      const headcount = String(data.get('headcount') || '').trim();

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

      const lines = [`${service} enquiry from the home page.`];
      if (city) lines.push(`City or site: ${city}`);
      if (headcount) lines.push(`People needed: ${headcount}`);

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
        error.append(`${text} Please call +91 98183 31636 or `);
        const link = document.createElement('a');
        link.href = `${section.dataset.whatsapp}?text=${encodeURIComponent(`Hello Tiger Force, I need ${service.toLowerCase()} services. ${lines.slice(1).join('. ')}`)}`;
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

  // Any "Tell us what you need" button glides here (and can preselect a service).
  document.addEventListener(
    'click',
    (event) => {
      const trigger = (event.target as Element | null)?.closest<HTMLElement>('[data-need-open]');
      if (!trigger) return;
      event.preventDefault();
      glideTo(section);
      if (trigger.dataset.service) window.setTimeout(() => chooseService(trigger.dataset.service!), 600);
    },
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
    /** After the reviews have played, move on to this section if the visitor is idle on the reviews. */
    nudge(voices: HTMLElement) {
      if (seen || store.get('session', SHOWN_KEY) || store.get('local', SENT_KEY)) return;
      const box = voices.getBoundingClientRect();
      const onReviews = box.top < window.innerHeight * 0.5 && box.bottom > window.innerHeight * 0.5;
      if (!onReviews || Date.now() - lastInput < IDLE_MS) return;
      glideTo(section);
    },
  };
}

/* ---------- Reviews: cards pop out and flow upward ---------- */

function bindVoices(signal: AbortSignal, onPlayed: () => void) {
  const section = document.querySelector<HTMLElement>('[data-voices]');
  if (!section) return null;
  const flow = section.querySelector<HTMLElement>('[data-voice-flow]')!;
  const sources = Array.from(section.querySelectorAll<HTMLElement>('[data-voice-deck] > li'));
  const count = section.querySelector<HTMLElement>('[data-voices-count]');
  const animations = new Set<Animation>();
  let live = false;
  let visible = false;
  let hovering = false;
  let next = 0;
  let played = false;
  let tick = 0;
  let lastLane = -1;
  let lastSpawn = 0;
  type Lane = { card?: HTMLElement; startY: number };
  let lanes: Lane[] = [];

  const motion = !reduce();
  if (motion) flow.classList.add('is-flowing');

  const laneCount = () => {
    const w = flow.clientWidth;
    return w >= 900 ? 3 : w >= 560 ? 2 : 1;
  };
  const speed = () => (flow.clientWidth < 560 ? 96 : 90); // px per second

  const layout = () => {
    const n = laneCount();
    if (lanes.length !== n) lanes = Array.from({ length: n }, () => ({ startY: 0 }));
  };

  // Measure where the lane's lowest card really is, so pauses, hover slow-downs and
  // throttled background tabs never leave a lane waiting on a stale timer.
  const laneFree = (lane: Lane) => {
    if (!lane.card || !lane.card.isConnected) return true;
    const bottom = lane.card.getBoundingClientRect().bottom - flow.getBoundingClientRect().top;
    return bottom < lane.startY - 24;
  };

  const spawn = () => {
    if (!live || !visible || document.hidden) return;
    layout();
    const now = performance.now();
    if (now - lastSpawn < POP_GAP_MS) return;
    const free = lanes.map((lane, i) => (laneFree(lane) ? i : -1)).filter((i) => i >= 0);
    if (!free.length) return;
    const choices = free.length > 1 ? free.filter((i) => i !== lastLane) : free;
    const laneIndex = choices[Math.floor(Math.random() * choices.length)];
    lastLane = laneIndex;
    launch(laneIndex, 0, now);
    lastSpawn = now;

    if (!played) {
      played = true;
      window.setTimeout(() => !signal.aborted && onPlayed(), NEED_AFTER_REVIEWS_MS);
    }
  };

  /** Sends one card up a lane. `risen` (px) starts it part-way up, already popped, for the opening fill. */
  const launch = (laneIndex: number, risen: number, now: number) => {
    const card = sources[next % sources.length].cloneNode(true) as HTMLElement;
    next += 1;
    card.setAttribute('aria-hidden', 'true');
    card.classList.add('is-live');
    const n = lanes.length;
    const laneWidth = flow.clientWidth / n;
    card.style.width = `${Math.min(laneWidth - 20, 380)}px`;
    flow.append(card);

    const h = card.offsetHeight;
    const w = card.offsetWidth;
    const H = flow.clientHeight;
    const jitter = n === 1 ? 0 : (Math.random() - 0.5) * Math.max(0, laneWidth - w - 20);
    const x = laneIndex * laneWidth + (laneWidth - w) / 2 + jitter;
    const startY = H - h - (n === 1 ? H * 0.14 : 24) - (n > 1 ? (laneIndex % 2) * 40 : 0);
    const endY = -h - 40;
    const tilt = (Math.random() - 0.5) * 6;
    const sway = (Math.random() - 0.5) * 26;
    const duration = ((startY - endY) / speed()) * 1000;
    const t = (px: number, y: number, s: number, r: number) =>
      `translate3d(${px}px, ${y}px, 0) scale(${s}) rotate(${r}deg)`;
    const popShare = Math.min(0.09, 900 / duration);

    const head = (risen / speed()) * 1000;
    // The lowest card in a lane decides when the lane is free again; seeding launches the lowest first.
    if (risen === 0 || !lanes[laneIndex].card) lanes[laneIndex] = { card, startY };

    const anim = card.animate(
      [
        { transform: t(x, startY + 30, 0.35, tilt * 3), opacity: 0, offset: 0, easing: 'cubic-bezier(.2,1.4,.4,1)' },
        { transform: t(x, startY, 1.06, tilt), opacity: 1, offset: popShare * 0.6 },
        { transform: t(x, startY - 6, 1, tilt), opacity: 1, offset: popShare, easing: 'linear' },
        { transform: t(x + sway, startY - (startY - endY) * 0.5, 1, -tilt * 0.6), opacity: 1, offset: 0.55, easing: 'linear' },
        { transform: t(x, endY + h * 0.6, 0.96, tilt * 0.4), opacity: 1, offset: 0.9 },
        { transform: t(x - sway * 0.5, endY, 0.9, tilt), opacity: 0, offset: 1 },
      ],
      { duration, fill: 'both' },
    );
    if (risen > 0) anim.currentTime = popShare * duration + head;
    if (hovering) anim.playbackRate = HOVER_RATE;
    animations.add(anim);
    anim.finished
      .then(() => {
        animations.delete(anim);
        card.remove();
        if (lanes[laneIndex]?.card === card) lanes[laneIndex] = { startY: 0 };
      })
      .catch(() => {
        animations.delete(anim);
        card.remove();
      });
    return { h, startY, endY };
  };

  /** Fill every lane at once so the stage never opens on an empty box. */
  let seeded = false;
  const seed = () => {
    if (seeded || !motion) return;
    seeded = true;
    layout();
    const now = performance.now();
    lanes.forEach((_, laneIndex) => {
      // Start cards part-way up so the stage looks busy the moment it appears.
      let risen = 100 + laneIndex * 70;
      for (let guard = 0; guard < 8; guard += 1) {
        const { h, startY, endY } = launch(laneIndex, risen, now);
        risen += h + 20;
        if (startY - risen < endY + h) break;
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

  /* "Your review is next": a big overlay over the stage, once per session. */
  const invite = (() => {
    const box = section.querySelector<HTMLElement>('[data-voice-invite]');
    let timer = 0;
    let open = false;
    let returnFocus: HTMLElement | null = null;
    const done = () => store.get('session', INVITE_KEY) || store.get('local', SENT_KEY);

    const close = (restore = true) => {
      if (!box || !open) return;
      open = false;
      box.classList.remove('is-open');
      const finish = () => {
        box.hidden = true;
        box.classList.remove('is-closing');
      };
      if (reduce()) finish();
      else {
        box.classList.add('is-closing');
        window.setTimeout(finish, 300);
      }
      if (restore) returnFocus?.focus({ preventScroll: true });
    };

    const show = () => {
      if (!box || open || done() || signal.aborted) return;
      // Only interrupt someone who is actually looking at the reviews.
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (document.hidden || r.top > vh * 0.4 || r.bottom < vh * 0.6) {
        timer = window.setTimeout(show, 1500);
        return;
      }
      open = true;
      store.set('session', INVITE_KEY, '1');
      returnFocus = document.activeElement as HTMLElement | null;
      box.hidden = false;
      box.classList.add('is-open');
      box.querySelector<HTMLElement>('.voice-invite-picks button')?.focus({ preventScroll: true });
    };

    box?.addEventListener(
      'click',
      (event) => {
        const target = event.target as Element;
        if (target.closest('[data-voice-invite-close]')) close();
        else if (target.closest('[data-need-open]')) close(false);
      },
      { signal },
    );
    document.addEventListener('keydown', (event) => event.key === 'Escape' && close(), { signal });
    signal.addEventListener('abort', () => window.clearTimeout(timer));

    return {
      schedule() {
        if (!box || timer || done()) return;
        timer = window.setTimeout(show, INVITE_AFTER_MS);
      },
      /** True while the overlay is up or has already been shown, so the auto-glide stays out of its way. */
      get engaged() {
        return open || Boolean(store.get('session', INVITE_KEY));
      },
    };
  })();

  const countUp = () => {
    if (!count || !motion) return;
    const target = Number(count.dataset.target);
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      count.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1 && !signal.aborted) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const begin = () => {
    if (live) return;
    live = true;
    section.classList.add('is-live');
    countUp();
    seed();
    if (!played) {
      played = true;
      window.setTimeout(() => !signal.aborted && onPlayed(), NEED_AFTER_REVIEWS_MS);
    }
    invite.schedule();
    setRunning(visible);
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
  document.addEventListener('visibilitychange', () => setRunning(!document.hidden && visible && live), { signal });

  /** True once the section has entered the lower part of the viewport (leaving the film). */
  const inView = () => {
    const box = section.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    // Start as soon as the top of Client Letters crosses ~88% down the screen —
    // i.e. the moment you swipe/scroll out of the hero, not after a deep threshold.
    return box.top < vh * 0.88 && box.bottom > vh * 0.12;
  };

  const sync = () => {
    const next = inView();
    if (next === visible && live) return;
    visible = next;
    if (visible) begin();
    if (live) setRunning(visible);
  };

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
  let wantsPlay = true;
  let visible = true;
  let raf = 0;
  let primed = false;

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

  // Save battery and data: pause while the film is off screen, resume when it returns.
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (!armed) return;
      if (!visible && !video.paused) video.pause();
      else if (visible && wantsPlay && video.paused && !video.ended) play();
    },
    { threshold: 0.25 },
  );
  observer.observe(frame);

  const armSound = window.setTimeout(() => {
    if (signal.aborted || !wantsPlay || closed) return;
    armed = true;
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
  }, 1000);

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
  if (!target || reduce()) return;
  const start = performance.now();
  const duration = 1600;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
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
  controller = new AbortController();
  const { signal } = controller;

  bindLive(signal);
  const need = bindNeed(signal);
  const voices = bindVoices(signal, () => {
    const section = document.querySelector<HTMLElement>('[data-voices]');
    // The overlay is the invitation; don't also glide the page away from under it.
    if (section && !voices?.invite.engaged) need?.nudge(section);
  });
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
