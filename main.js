(function () {
  const hero = document.querySelector('.hp-hero');
  const walk = hero.querySelector('.hp-walk');
  const frame = hero.querySelector('.hp-walk-frame');
  const video = hero.querySelector('.hp-walk-video');
  const laptop = hero.querySelector('.hp-laptop');
  const flash = hero.querySelector('.hp-laptop-flash');
  const showProjects = hero.querySelector('[data-show-projects]');
  const walkStart = hero.querySelector('[data-walk-start]');
  const walkControl = hero.querySelector('[data-walk-control]');
  const walkWait = hero.querySelector('[data-walk-wait]');
  const soundToggle = document.querySelector('[data-sound-toggle]');
  const soundLabel = soundToggle.querySelector('.hp-sound-label');
  const soundMirror = document.querySelector('[data-sound-mirror]');
  const card = hero.querySelector('.hp-card');
  const introToggle = hero.querySelector('[data-intro-toggle]');
  const work = document.getElementById('work');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- Focus without a ring for touch and mouse ----------

  // The walk moves focus along (to Skip, the laptop button, then the Work
  // heading) so keyboard and screen-reader users keep their place. Browsers
  // draw a focus ring on those programmatic moves even after a tap, so the
  // ring is only kept when the visitor is actually using the keyboard.
  let keyboardUser = false;
  document.addEventListener('keydown', (e) => { if (!e.metaKey && !e.ctrlKey && !e.altKey) keyboardUser = true; }, true);
  document.addEventListener('pointerdown', () => { keyboardUser = false; }, true);
  function moveFocus(el) {
    if (!el) return;
    if (!keyboardUser) {
      el.classList.add('is-quiet-focus');
      el.addEventListener('blur', () => el.classList.remove('is-quiet-focus'), { once: true });
    }
    el.focus({ preventScroll: true, focusVisible: keyboardUser });
  }

  // ---------- Sound ----------

  let soundOn = false;

  function setSound(on) {
    soundOn = on;
    soundToggle.setAttribute('aria-pressed', String(on));
    // One steady name; aria-pressed and the speaker icon carry on/off.
    soundToggle.setAttribute('aria-label', 'Evening birds');
    soundLabel.textContent = 'Evening birds';
    if (soundMirror) {
      soundMirror.setAttribute('aria-pressed', String(on));
      soundMirror.setAttribute('aria-label', 'Evening birds');
    }
    video.muted = !on;
  }

  soundToggle.addEventListener('click', () => setSound(!soundOn));
  // The intro card's icon-only button drives the header toggle, so the
  // birdsong and every other listener on that toggle stay in sync.
  if (soundMirror) soundMirror.addEventListener('click', () => soundToggle.click());
  setSound(false);

  // ---------- Arriving at Selected work ----------

  // A case study's "All projects" links to index.html#work: land there
  // straight away instead of gliding down past the hero, and line up again
  // once fonts and images are in (unless the visitor has moved on).
  if (location.hash === '#work') {
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    work.scrollIntoView();
    window.addEventListener('load', () => {
      const off = Math.abs(work.getBoundingClientRect().top - (parseFloat(getComputedStyle(work).scrollMarginTop) || 0));
      if (off < 200) work.scrollIntoView();
      requestAnimationFrame(() => { root.style.scrollBehavior = ''; });
    }, { once: true });
  }

  // ---------- Intro card (collapsible on small screens) ----------

  introToggle.addEventListener('click', () => {
    const open = card.classList.toggle('is-collapsed') === false;
    introToggle.setAttribute('aria-expanded', String(open));
    introToggle.setAttribute('aria-label', open ? 'Hide introduction' : 'Show introduction');
  });

  // ---------- Walk with me ----------

  // Where the laptop screen is in the video's last frame (tools/build_walk.py).
  let screenInfo = null;
  fetch('assets/video/intro-walk.json')
    .then((r) => r.json())
    .then((t) => { screenInfo = t; placeLaptop(t); })
    .catch((err) => console.warn('[walk] no laptop screen, the walk will end on Work:', err));

  function placeLaptop(t) {
    const [W, H] = t.frame;
    const [tl, tr, br, bl] = t.screen;
    const cx = (tl[0] + tr[0] + br[0] + bl[0]) / 4;
    const cy = (tl[1] + tr[1] + br[1] + bl[1]) / 4;
    const w = Math.hypot(tr[0] - tl[0], tr[1] - tl[1]);
    const h = (Math.hypot(bl[0] - tl[0], bl[1] - tl[1]) + Math.hypot(br[0] - tr[0], br[1] - tr[1])) / 2;
    const angle = Math.atan2(tr[1] - tl[1], tr[0] - tl[0]);
    Object.assign(laptop.style, {
      left: `${((cx - w / 2) / W) * 100}%`,
      top: `${((cy - h / 2) / H) * 100}%`,
      width: `${(w / W) * 100}%`,
      height: `${(h / H) * 100}%`,
      transform: `rotate(${angle}rad)`,
    });
    laptop.dataset.angle = String(angle);
  }

  let state = 'idle';   // idle | walking | cta | pressing | zooming

  // ---------- Framing on narrow screens ----------

  // On a portrait phone only a tall slice of the 16:9 video fits -- about a
  // quarter of its width. The frame holds ONE steady framing for the whole
  // film, so the shot changes are nothing but the video's own cuts: no
  // sideways move at a cut, ever. The single move is a slow settle during the
  // opening walk, from wherever the still is framed on this screen (so the
  // video fades in without a jump) onto that steady framing, finishing before
  // the first cut (2.94 s). Where the whole frame fits (desktop) the pan clamps to
  // zero and nothing moves at all.
  //
  // STEADY is a compromise every shot has to live with: far enough left that
  // the "Show projects" button on the laptop screen (video px 779-1138) stays
  // fully inside the ~474 px a phone sees, far enough right to keep her in
  // shot on the bench and in the close-up. Re-check both if it is changed.
  const STEADY = 980;
  const SETTLE = 2.7;         // seconds; the walk ends at 2.94
  const FRAME_W = 1920;
  let panX = null, panRaf = 0;
  let startX = 1066;          // where the still is framed, measured in startPan()

  function focusAt(t) {
    if (t >= SETTLE) return STEADY;
    const k = t / SETTLE, e = k * k * (3 - 2 * k);
    return startX + (STEADY - startX) * e;
  }
  function applyPan(x) {
    const fw = frame.offsetWidth, vw = walk.clientWidth;
    const room = Math.max(0, (fw - vw) / 2);
    const dx = Math.max(-room, Math.min(room, (0.5 - x / FRAME_W) * fw));
    frame.style.transform = `translate(calc(-50% + ${dx.toFixed(1)}px), -50%)`;
  }
  function panTick() {
    // focusAt is already a smooth curve, so follow it exactly -- no easing to
    // lag behind it. Reduced motion skips the settle and sits on the steady
    // framing from the start; the fade from the still covers the difference.
    panX = reducedMotion.matches ? STEADY : focusAt(video.currentTime);
    applyPan(panX);
    // Nothing can change while it is paused, so let the loop stop.
    const settled = video.paused;
    if ((state === 'walking' || state === 'cta') && !settled) panRaf = requestAnimationFrame(panTick);
  }
  function measureStart() {
    const stage = hero.querySelector('.hp-stage').getBoundingClientRect();
    const box = walk.getBoundingClientRect();
    startX = ((box.left + box.width / 2 - stage.left) / stage.width) * FRAME_W;
  }
  function startPan() {
    measureStart();
    cancelAnimationFrame(panRaf); panX = null; panTick();
  }
  function stopPan() { cancelAnimationFrame(panRaf); panX = null; frame.style.transform = ''; }
  window.addEventListener('resize', () => { if (panX !== null) applyPan(panX); });
  video.addEventListener('play', () => {
    if (state !== 'walking') return;
    cancelAnimationFrame(panRaf); panRaf = requestAnimationFrame(panTick);
  });
  video.addEventListener('seeked', () => { if (state === 'walking' || state === 'cta') { panX = null; panTick(performance.now()); } });

  // ---------- Having the film ready ----------

  // Two cuts of one film: the whole frame, and for upright screens only the
  // part they can ever show, at well under half the size. Same time, same scale.
  const FILMS = {
    wide: { src: 'assets/video/intro-walk.mp4?v=7', x: 0, w: FRAME_W },
    tall: { src: 'assets/video/intro-walk-tall.mp4?v=7', x: 544, w: 960 },
  };
  const here = {};              // the films already fetched, as blob URLs
  let film = 'wide';            // the one in the player
  let fetching = null;

  function filmThatFits() {
    if (state === 'idle') measureStart();
    const half = (walk.clientWidth / frame.offsetWidth) * FRAME_W / 2;
    const { x, w } = FILMS.tall;
    return Math.min(startX, STEADY) - half >= x && Math.max(startX, STEADY) + half <= x + w ? 'tall' : 'wide';
  }
  function useFilm(name) {
    const { src, x, w } = FILMS[name];
    film = name;
    video.style.width = `${(w / FRAME_W) * 100}%`;
    video.style.marginLeft = `${(x / FRAME_W) * 100}%`;
    video.src = here[name] || src;
  }

  // Loaded quietly once the page itself is in, so that it starts at once and
  // has a good lead on a slow connection. Not for visitors who are saving
  // data; for them, and for anyone quicker than the download, it streams.
  const iPhone = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let asked = '';
  function getReady() {
    const link = navigator.connection;
    if (state !== 'idle' || asked === film) return;
    if (link && (link.saveData || /2g/.test(link.effectiveType))) return;
    asked = film;
    if (iPhone) { fetchFilm(); return; }
    video.preload = 'auto';
    video.load();
  }
  // iPhones never load ahead when asked, and some phones on mobile data stop
  // after the first details. There the film is fetched whole instead.
  video.addEventListener('suspend', () => { if (asked === film && state === 'idle' && video.readyState < 3) fetchFilm(); });
  function fetchFilm() {
    const name = film;
    if (here[name] || fetching) return;
    const stop = new AbortController();
    // wanted: someone has tapped and is waiting for the rest
    const mine = fetching = { abort: () => stop.abort(), all: 0, came: [[performance.now(), 0]], wanted: false };
    const wanted = () => mine.wanted && state === 'walking' && film === name;
    fetch(FILMS[name].src, { signal: stop.signal, priority: 'low' })
      .then(async (r) => {
        if (!r.ok) throw new Error(r.status);
        const pieces = [], reader = r.body.getReader();
        mine.all = Number(r.headers.get('content-length'));
        for (let got = 0; ;) {
          const { done, value } = await reader.read();
          if (done) return new Blob(pieces, { type: 'video/mp4' });
          pieces.push(value);
          got += value.length;
          mine.came.push([performance.now(), got]);
        }
      })
      .then((blob) => {
        here[name] = URL.createObjectURL(blob);
        if (film !== name || !(state === 'idle' || wanted())) return;
        video.preload = 'auto';
        useFilm(name);
        if (wanted()) play();
      })
      .catch(() => { asked = ''; if (wanted()) play(); })          // it will stream instead
      .finally(() => { if (fetching === mine) fetching = null; });
  }
  // Tapped while it was still on its way: wait for the rest, or start again as
  // a stream? Wait if it is a moment away, or if most of it is here and the
  // connection is now too slow for a stream to keep up.
  function worthWaiting() {
    if (!fetching || !fetching.all) return false;
    const { all, came } = fetching, now = performance.now();
    const got = came[came.length - 1][1];
    const [since, had] = came.find(([t]) => t > now - 1500) || [now - 1500, got];
    const speed = (got - had) / Math.max(200, now - since);          // bytes per ms, just now
    return all - got < speed * 1200 || (got > all / 2 && speed < 300);
  }
  function stopFetching() {
    if (fetching) fetching.abort();
    fetching = null;
  }

  if (filmThatFits() !== film) useFilm(filmThatFits());
  function whenPageIsIn() {
    // Someone who came straight to the projects may never walk.
    new IntersectionObserver((seen, watcher) => {
      if (!seen.some((s) => s.isIntersecting)) return;
      watcher.disconnect();
      getReady();
    }, { threshold: 0.3 }).observe(hero);
  }
  if (document.readyState === 'complete') whenPageIsIn();
  else window.addEventListener('load', whenPageIsIn, { once: true });
  walkStart.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') getReady(); });

  // The screen was turned: the other cut may be needed, even in mid-walk.
  window.addEventListener('resize', () => {
    const fits = filmThatFits();
    if (fits === film || (fits === 'tall' && state !== 'idle')) return;
    const at = video.currentTime, going = state === 'walking' && (!video.paused || (fetching && fetching.wanted));
    stopFetching();
    if (state !== 'idle') video.preload = 'auto';
    useFilm(fits);
    if (state === 'idle') { if (document.readyState === 'complete') getReady(); return; }
    video.currentTime = at;
    if (going) play();
  });

  // Say so if the film keeps anyone waiting.
  let waitTimer = 0;
  const waitText = walkWait && walkWait.querySelector('[role="status"]');
  const waitCancel = walkWait && walkWait.querySelector('button');
  function waitFor(ms = 600) {
    clearTimeout(waitTimer);
    if (!walkWait) return;      // an older copy of the page, still in the browser's cache
    waitTimer = setTimeout(() => {
      hero.classList.add('is-waiting');
      waitText.textContent = 'Loading the walk…';
      waitCancel.tabIndex = 0;
    }, ms);
  }
  function stopWaiting() {
    clearTimeout(waitTimer);
    hero.classList.remove('is-waiting');
    if (!walkWait) return;
    waitText.textContent = '';
    waitCancel.tabIndex = -1;
  }
  if (walkWait) waitCancel.addEventListener('click', () => { endWalk(); moveFocus(walkStart); });
  video.addEventListener('waiting', () => { if (state === 'walking') waitFor(); });

  function play() {
    video.play().catch((err) => {
      // Cancelled, or another cut was put in: nothing went wrong.
      if (state !== 'walking' || err.name === 'AbortError') return undefined;
      // Some browsers refuse playback with sound; fall back to muted.
      video.muted = true;
      return video.play();
    }).catch(() => { if (state === 'walking') endWalk(); });
  }

  function startWalk() {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const nearly = worthWaiting();
    if (nearly) fetching.wanted = true;
    else stopFetching();
    // A connection lost earlier leaves the player dead until it is loaded again.
    if (video.error) video.load();
    state = 'walking';
    hero.classList.add('is-walking');
    walk.setAttribute('aria-hidden', 'false');
    video.currentTime = 0;
    video.muted = !soundOn;
    startPan();

    waitFor();

    // play() must run inside the tap handler so mobile browsers allow it, also
    // when the film itself can only follow a moment later.
    play();
    if (nearly) video.pause();
  }

  // The walk ends on her laptop and waits there for the visitor.
  function arriveAtLaptop() {
    if (state !== 'walking') return;
    if (!screenInfo) { endWalk(); showWork(); return; }
    state = 'cta';
    stopWaiting();
    video.pause();
    hero.classList.add('is-cta');
    walkControl.textContent = 'Back to start';
    showProjects.tabIndex = 0;
    moveFocus(showProjects);
  }

  function onWalkControl() {
    if (state === 'walking') {
      // Skip: jump to the end of the walk, where the laptop waits.
      if (Number.isFinite(video.duration)) video.currentTime = video.duration;
      arriveAtLaptop();
    } else if (state === 'cta') {
      endWalk();
      moveFocus(walkStart);
    }
  }

  function endWalk() {
    state = 'idle';
    if (fetching) fetching.wanted = false;
    stopWaiting();
    video.pause();
    hero.classList.remove('is-walking', 'is-playing', 'is-cta', 'is-pressed', 'is-zooming');
    walk.setAttribute('aria-hidden', 'true');
    walkControl.textContent = 'Skip';
    showProjects.tabIndex = -1;
    stopPan();
  }

  // ---------- Show projects ----------

  // Its sounds are made on the spot (no files) and only play with Sound on.
  let audio = null;
  function sfx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!soundOn || !AC) return null;
    audio = audio || new AC();
    audio.resume();
    const out = audio.createGain();
    out.connect(audio.destination);
    return { ctx: audio, out, now: audio.currentTime + 0.01 };
  }

  function bell(a, freq, t0, peak, decay) {
    const osc = a.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const g = a.ctx.createGain();
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0003, t0 + decay);
    osc.connect(g).connect(a.out);
    osc.start(t0);
    osc.stop(t0 + decay + 0.05);
  }

  // Hover: a faint rising shimmer, like the stars around it catching light.
  let lastHover = 0;
  function playHoverSound() {
    if (performance.now() - lastHover < 500) return;
    const a = sfx();
    if (!a) return;
    lastHover = performance.now();
    [1568, 2093, 2637].forEach((f, i) => bell(a, f, a.now + i * 0.045, 0.022, 0.5));
    const len = Math.round(a.ctx.sampleRate * 0.35);
    const buf = a.ctx.createBuffer(1, len, a.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / len);
    const air = a.ctx.createBufferSource();
    air.buffer = buf;
    const hp = a.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(3000, a.now);
    hp.frequency.linearRampToValueAtTime(6500, a.now + 0.35);
    hp.Q.value = 1.4;
    const g = a.ctx.createGain();
    g.gain.value = 0.035;
    air.connect(hp).connect(g).connect(a.out);
    air.start(a.now);
  }

  // Click: the key tap, a light springy wobble that follows the squash and
  // stretch (same 480 ms), and two soft bell notes as the screen opens.
  const BOUNCE_MS = 480;
  function playPressSound() {
    const a = sfx();
    if (!a) return;
    const { ctx, now } = a;

    const len = Math.round(ctx.sampleRate * 0.03);
    const noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const click = ctx.createBufferSource();
    click.buffer = noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 3200;
    bp.Q.value = 0.9;
    const clickGain = ctx.createGain();
    clickGain.gain.value = 0.3;
    click.connect(bp).connect(clickGain).connect(a.out);
    click.start(now);

    // the wobble: pitch swings with the squash and stretch and settles
    const dur = BOUNCE_MS / 1000;
    const steps = 64;
    const curve = new Float32Array(steps);
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      curve[i] = 260 * (1 + 0.05 * Math.exp(-4 * t) * Math.sin(2 * Math.PI * 1.6 * t));
    }
    const wob = ctx.createOscillator();
    wob.type = 'triangle';
    wob.frequency.setValueCurveAtTime(curve, now, dur);
    const soft = ctx.createBiquadFilter();
    soft.type = 'lowpass';
    soft.frequency.value = 1400;
    const wg = ctx.createGain();
    wg.gain.setValueAtTime(0, now);
    wg.gain.linearRampToValueAtTime(0.1, now + 0.02);
    wg.gain.exponentialRampToValueAtTime(0.002, now + dur);
    wob.connect(soft).connect(wg).connect(a.out);
    wob.start(now);
    wob.stop(now + dur + 0.05);

    bell(a, 880, now + dur * 0.68, 0.06, 0.9);
    bell(a, 1318.5, now + dur * 0.68 + 0.08, 0.06, 0.9);
  }

  showProjects.addEventListener('pointerenter', (e) => {
    if (state === 'cta' && e.pointerType === 'mouse') playHoverSound();
  });

  showProjects.addEventListener('click', () => {
    if (state !== 'cta') return;
    state = 'pressing';
    playPressSound();
    hero.classList.add('is-pressed');
    // The screen flashes open as the bounce settles.
    setTimeout(openWork, reducedMotion.matches ? 0 : BOUNCE_MS * 0.62);
  });

  // The same view "Skip to projects" scrolls to.
  function workScrollTop() {
    const margin = parseFloat(getComputedStyle(work).scrollMarginTop) || 0;
    const top = work.getBoundingClientRect().top + window.scrollY - margin;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return Math.max(0, Math.min(top, max));
  }

  function showWork(top = workScrollTop()) {
    window.scrollTo({ top, behavior: 'instant' });
    history.replaceState(null, '', '#work');
    work.querySelector('h2').setAttribute('tabindex', '-1');
    moveFocus(work.querySelector('h2'));
  }

  // A static copy of the page as it will look once scrolled to Work, which
  // rides inside the laptop screen and grows to fill the window.
  function buildWorkView(top, vw, vh) {
    const view = document.createElement('div');
    view.className = 'hp-laptop-view';
    view.setAttribute('aria-hidden', 'true');
    view.inert = true;
    const page = document.createElement('div');
    page.className = 'page';
    page.style.cssText = `position:absolute;left:0;top:${-top}px;width:${vw}px`;
    const heroCopy = hero.cloneNode(true);
    heroCopy.classList.remove('is-walking', 'is-playing', 'is-cta', 'is-pressed', 'is-zooming');
    heroCopy.querySelectorAll('.hp-walk, .hp-living').forEach((el) => el.remove());
    page.append(heroCopy);
    document.querySelectorAll('.page > main, .page > footer').forEach((el) => page.append(el.cloneNode(true)));
    page.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    page.querySelectorAll('img[loading]').forEach((el) => el.removeAttribute('loading'));
    view.append(page);
    return view;
  }

  function openWork() {
    const top = workScrollTop();
    if (reducedMotion.matches) {
      endWalk();
      showWork(top);
      return;
    }
    state = 'zooming';
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const sw = laptop.offsetWidth;
    const sh = laptop.offsetHeight;
    const k = Math.max(vw / sw, vh / sh);   // screen just covers the window

    // The view sits centred in the screen at 1/k, so at the end of the zoom
    // it is exactly the window.
    const view = buildWorkView(top, vw, vh);
    Object.assign(view.style, {
      width: `${vw}px`,
      height: `${vh}px`,
      left: `${(sw - vw / k) / 2}px`,
      top: `${(sh - vh / k) / 2}px`,
      transform: `scale(${1 / k})`,
      opacity: '0',
    });
    laptop.insertBefore(view, flash);

    // Zoom about the screen's centre, carrying it to the middle of the
    // window and straightening it.
    const walkBox = walk.getBoundingClientRect();
    const box = laptop.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    const angle = parseFloat(laptop.dataset.angle) || 0;
    walk.style.transformOrigin = `${cx - walkBox.left}px ${cy - walkBox.top}px`;
    hero.classList.add('is-zooming');

    flash.animate([{ opacity: 0 }, { opacity: 0.95, offset: 0.3 }, { opacity: 0 }],
      { duration: 520, easing: 'ease-out', fill: 'forwards' });
    view.animate([{ opacity: 0 }, { opacity: 1 }],
      { duration: 160, delay: 120, fill: 'forwards' });
    const zoom = walk.animate([
      { transform: 'none' },
      { transform: `translate(${vw / 2 - cx}px, ${vh / 2 - cy}px) rotate(${-angle}rad) scale(${k})` },
    ], { duration: 1100, delay: 260, easing: 'cubic-bezier(.65, 0, .25, 1)', fill: 'forwards' });

    zoom.finished.then(() => {
      showWork(top);
      endWalk();
      zoom.cancel();
      view.remove();
      flash.getAnimations().forEach((a) => a.cancel());
      walk.style.transformOrigin = '';
    });
  }

  video.addEventListener('playing', () => {
    stopWaiting();
    if (state === 'idle') return;
    hero.classList.add('is-playing');
    moveFocus(walkControl);
  });
  video.addEventListener('ended', arriveAtLaptop);
  video.addEventListener('error', () => { if (state !== 'idle') endWalk(); });

  walkStart.addEventListener('click', startWalk);
  walkControl.addEventListener('click', onWalkControl);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (state === 'walking' || state === 'cta')) endWalk();
  });

  // Scrolling away mid-walk leaves the walk.
  new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.4 && (state === 'walking' || state === 'cta')) endWalk();
  }, { threshold: [0.4] }).observe(hero);
})();
