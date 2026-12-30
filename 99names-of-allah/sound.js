/* The sounds of the book: a hard cover, thick, glossy pages, and the clasp of its ribbon.
   Every recording in sounds/ lands (page on page, or board on board) LAND seconds in. A turn
   is played so that this moment meets the end of the page's own movement, however long that is. */
function createBookSound({ flip, button, card }) {
  const LOUDNESS = .06;                               // the whole book: quiet, as if read in a still room
  const LOUDER = { clasp: 4, unclasp: 4, open: 2, close: 2, sparkle: 1.5, ting: .8 };      // but its clasp, its cover and the sparkle of the stars are heard over the pages
  let quiet = false;                                  // while a page turns unheard (quietly)
  const LAND = .9, KEY = "beautiful-names-sound", VERSION = createBookSound.version;
  const PAGES = ["page-1", "page-2", "page-3", "page-4"];
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!Ctx || !Offline) { button.hidden = true; return { cue() {}, ask() {}, quietly: turn => turn() }; }

  let on = true;
  try { on = localStorage.getItem(KEY) !== "off"; } catch {}
  let ctx, voice, lastPage;
  let latest;                                         // the last page sound asked for
  const small = new Set();                            // the clasp, heard beside the pages
  const clips = {};

  // Decoded ahead of time, so the first turn is not late.
  const decoder = new Offline(1, 1, 44100);
  let loading;
  const load = () => loading ||= Promise.all([...PAGES, "open", "close", "lift", "clasp", "unclasp", "sparkle", "ting"].map(async name => {
    try {
      const file = await fetch(`sounds/${name}.mp3${VERSION}`);
      if (!file.ok) return;
      const data = await file.arrayBuffer();
      clips[name] = await new Promise((ok, no) => decoder.decodeAudioData(data, ok, no));
    } catch {}                                       // no sound is better than a broken book
  }));

  // Browsers only allow sound after a tap, click or key press. A phone also puts it to sleep with the
  // screen, and needs a moment to wake it. So it rests while the page is hidden, and is woken as soon as
  // the page is seen again, to be ready before the next page is turned.
  let asked;                                          // when it was last asked to wake, and what its own clock said then
  const rouse = () => {
    if (!asked || ctx.currentTime !== asked.clock) asked = { when: performance.now(), clock: ctx.currentTime };
    return ctx.resume().catch(() => {});
  };
  // On iPhones it may never wake: long after it was asked, its clock still stands. Then the next tap starts a new one.
  const dead = () => asked && ctx.currentTime === asked.clock && performance.now() - asked.when > 1500;
  const wake = () => {
    if (!on) return;
    if (ctx && dead()) { ctx.close().catch(() => {}); ctx = voice = asked = null; small.clear(); }
    ctx ||= new Ctx();
    if (ctx.state !== "running") rouse();
  };
  let again = [];
  document.addEventListener("visibilitychange", () => {
    again.forEach(clearTimeout); again = [];
    if (!ctx || !on) return;
    if (document.hidden) {
      [voice?.source, ...small].forEach(s => s?.stop());      // nothing is left over to be heard on coming back
      voice = null;
      return ctx.suspend().catch(() => {});
    }
    rouse();
    again = [300, 1000].map(ms => setTimeout(() => { if (ctx && ctx.state !== "running") rouse(); }, ms));      // the phone may not be ready at once
  });
  ["pointerdown", "pointerup", "touchend", "click", "keydown"].forEach(t => addEventListener(t, wake, { capture: true, passive: true }));

  function hush() {
    if (!voice) return;
    const t = ctx.currentTime;
    voice.gain.gain.cancelScheduledValues(t);
    voice.gain.gain.setTargetAtTime(0, t, .03);
    voice.source.stop(t + .2);
    voice = null;
  }

  // A small sound at once, over whatever else is heard.
  function cue(name) {
    if (!on || !ctx || !clips[name] || document.hidden) return;
    if (ctx.state !== "running") {                    // only just woken by this very click
      const clicked = performance.now();
      rouse().then(() => { if (ctx?.state === "running" && performance.now() - clicked < 250) cue(name); });
      return;
    }
    const source = ctx.createBufferSource(), gain = ctx.createGain();
    source.buffer = clips[name];
    source.playbackRate.value = .97 + Math.random() * .06;
    gain.gain.value = LOUDNESS * (LOUDER[name] || 1);
    source.connect(gain).connect(ctx.destination);
    source.start();
    small.add(source);
    source.onended = () => small.delete(source);
  }

  /* seconds: how long the page will take to land; side: 1 = turning from the right, -1 = from the left */
  function play(name, { seconds = LAND, volume = 1, side = 0 } = {}) {
    if (quiet || !on || !ctx || !clips[name] || document.hidden) return;
    hush();
    const mine = latest = {};
    if (ctx.state !== "running") {                    // still waking: join the page on its way, but never sound once it has landed
      const began = performance.now();
      rouse().then(() => {
        const left = seconds - (performance.now() - began) / 1000;
        if (latest === mine && ctx?.state === "running" && left > .15) play(name, { seconds: left, volume, side });
      });
      return;
    }
    const source = ctx.createBufferSource(), gain = ctx.createGain(), t = ctx.currentTime + .005;
    source.buffer = clips[name];
    const rate = source.playbackRate.value = name === "open" || name === "close" ? 1 : .97 + Math.random() * .07;
    const lead = seconds - LAND / rate;               // below 0: join the recording part-way
    const from = Math.max(0, -lead) * rate, start = t + Math.max(0, lead);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume * LOUDNESS * (LOUDER[name] || 1), start + (from ? .06 : .01));
    source.connect(gain);
    if (ctx.createStereoPanner) {                     // the sound crosses the book with the page
      const pan = ctx.createStereoPanner();
      pan.pan.setValueAtTime(.3 * side, start);
      pan.pan.linearRampToValueAtTime(-.3 * side, t + seconds);
      gain.connect(pan).connect(ctx.destination);
    } else gain.connect(ctx.destination);
    source.start(start, from);
    voice = { source, gain };
    source.onended = () => { if (voice?.source === source) voice = null; };
  }

  const nextPage = () => {                            // never the same page twice running
    const rest = PAGES.filter(p => p !== lastPage);
    return lastPage = rest[Math.floor(Math.random() * rest.length)];
  };

  const pages = flip.getFlipController(), turn = pages.animateFlippingTo;
  pages.animateFlippingTo = function (from, to, turned, ...rest) {
    const state = this.getState(), back = this.getCalculation()?.getDirection() === 1;
    turn.call(this, from, to, turned, ...rest);
    if (state !== "flipping" && state !== "user_fold") return;      // only a corner peeking up
    const seconds = (flip.getRender().animation?.duration ?? LAND * 1000) / 1000;
    const side = (back ? -1 : 1) * (turned ? 1 : -1);
    if (!turned) return play(nextPage(), { seconds, side, volume: .5 });   // let go: it falls back
    const i = flip.getCurrentPageIndex(), last = flip.getPageCount() - 1;
    const step = flip.getOrientation() === "landscape" ? 2 : 1;
    const opens = back ? i === last : i === 0;
    // The Close button shuts the book from further in: the pages go over together with the cover.
    const closes = back ? i <= step || flip.getPageCollection().getCurrentSpreadIndex() === 1 : i + step >= last;
    play(opens ? "open" : closes ? "close" : nextPage(), { seconds, side, volume: opens || closes ? .9 : .75 });
  };
  // A page being picked up by hand.
  flip.on("changeState", e => {
    if (e.data === "user_fold") play("lift", { volume: .8 });
  });

  let asking = false;                                // while the card is waiting for an answer
  function show() {
    const lit = on && !asking;
    button.setAttribute("aria-pressed", lit);
    button.title = lit ? "Turn sound off" : "Turn sound on";
  }
  function keep(yes) {
    on = yes; asking = false;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch {}
    card.classList.remove("is-up");
    show();
  }
  async function set(yes) {
    keep(yes);
    if (!on) { small.forEach(s => s.stop()); return ctx && hush(); }
    wake();
    await load();
    play(nextPage(), { volume: .75 });
  }
  button.addEventListener("click", () => set(asking || !on));

  // A first visit: once the closed book has been seen, a small card rises and asks about the sound.
  // It is asked only once. Opening the book without answering leaves the sound on.
  function ask() {
    try { if (localStorage.getItem(KEY)) return; } catch {}
    asking = true;
    show();
    setTimeout(() => { if (asking) card.classList.add("is-up"); }, 1200);
  }
  const [no, yes] = card.querySelectorAll("button");
  no.addEventListener("click", () => set(false));
  yes.addEventListener("click", () => set(true));
  flip.on("changeState", e => { if (asking && e.data === "flipping") keep(true); });

  show();
  if (on) load();
  const quietly = turn => { quiet = true; try { turn(); } finally { quiet = false; } };
  return { cue, ask, quietly };
}
createBookSound.version = new URL(document.currentScript.src).search;   // the recordings change with this file
