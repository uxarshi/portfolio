/* Closing the book: the pages fall shut in a quick run, a gold thread is drawn round the cover
   from both sides, and a star clasp fastens it in the arch. Pressing the book opens it at the
   first page; the button below it goes back to the page that was open. That page is remembered only while the book is on screen; the
   bookmark (bookmark.js) is what keeps a place for another day.
   The front cover is never seen untied: the book is found like this when the page first loads,
   and turning the pages back to the cover ties it too. Both offer the reader's bookmark. */
window.createClosing = ({ flip, buttons, keyHere, pageOf, nameOf, savedAt, viaFirstPage, hear }) => {
  const $ = id => document.getElementById(id);
  const root = document.documentElement, dock = document.querySelector(".dock");
  const tie = $("tie"), reopen = $("reopen"), settings = flip.getSettings(), ribbon = createRibbon(tie, hear);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const FIRST = "endpaper-front";                    // the first page
  const RIFFLE = 300;                                // ms: each page of the run

  let state = "open";                                // open → closing → tying → tied → opening → open
  let wanted;                                        // the page asked for while still being tied
  let left;                                          // key of the page that was open
  let falling;                                       // while the untied thread is still dropping away
  let opened;                                        // called once the book has been opened
  let pressed = buttons[0];                          // the button that closed it; focus goes back there

  const settled = () => new Promise(ok => {
    const look = () => (flip.getState() === "read" ? ok() : requestAnimationFrame(look));
    requestAnimationFrame(look);
  });

  // The place to go back to: the page given, or the reader's bookmark. With neither there is nothing
  // to see under the closed book: the button is there only for a keyboard or a screen reader.
  function offer(key) {
    left = (key !== FIRST && key) || savedAt() || FIRST;
    const [place, plain] = reopen.children, none = left === FIRST;
    place.querySelector("b").textContent = none ? "" : nameOf(left);
    place.hidden = none; plain.hidden = !none;
    reopen.classList.toggle("is-unseen", none);
  }

  // As the page loads: already tied.
  function startTied() {
    offer();
    state = "tied";
    dock.inert = true;
    settings.showPageCorners = false;
    root.classList.add("is-shut", "is-tied");
    return new Promise(ok => { opened = ok; });
  }

  async function close() {
    const i = flip.getCurrentPageIndex();
    if (state !== "open" || !["read", "fold_corner"].includes(flip.getState())) return;
    if (i === 0 || i === flip.getPageCount() - 1) return;            // already closed
    offer(keyHere());
    state = "closing";
    dock.inert = true;
    root.classList.add("is-shut", "is-closing");
    settings.showPageCorners = false;                 // the cover doesn't lift under its thread

    const pace = settings.flippingTime;
    try {
      settings.flippingTime = RIFFLE;
      for (let n = 0; n < 4 && !calm.matches; n++) {  // each turn takes half of what is left
        const to = Math.floor(flip.getCurrentPageIndex() / 2);
        if (to < 3) break;
        flip.flip(to, "top");
        await settled();
      }
      // With one page showing, the cover shuts from the first page, which is what shows beside it.
      if (viaFirstPage() && !calm.matches && flip.getCurrentPageIndex() > 1) { flip.flip(1, "top"); await settled(); }
    } finally { settings.flippingTime = pace; }
    flip.flip(0, "top");
    await settled();
    if (flip.getCurrentPageIndex() !== 0) flip.turnToPage(0);
    fasten();
  }

  // The cover is shut: the thread goes round it.
  async function fasten() {
    state = "tying"; wanted = null;
    const fast = calm.matches ? hear("clasp") : ribbon.tie();
    root.classList.remove("is-closing");
    root.classList.add("is-tied");
    await fast;
    if (state !== "tying") return;
    state = "tied";
    reopen.focus({ preventScroll: true });
    if (wanted) open(wanted);
  }

  async function open(key) {
    if (state === "tying") wanted = key;              // as soon as it is fastened
    if (state !== "tied") return;
    state = "opening";
    const held = document.activeElement === reopen;
    root.classList.replace("is-tied", "is-untying");
    if (!calm.matches) {
      const { clear, gone } = ribbon.untie();
      falling = gone.then(() => root.classList.remove("is-untying"));
      await clear;
    } else { hear("unclasp"); root.classList.remove("is-untying"); }
    flip.flip(pageOf(key), "top");
    release(held);
  }

  // The book is on its way open: the controls come back once the page has landed.
  async function release(held = document.activeElement === reopen) {
    state = "opening";
    root.classList.remove("is-tied");
    await Promise.all([settled(), falling]);
    settings.showPageCorners = true;
    root.classList.remove("is-shut");
    dock.inert = false;
    state = "open";
    if (held) pressed.focus({ preventScroll: true });
    opened?.();
  }
  // The pages were turned back to the cover, one by one.
  flip.on("changeState", e => {
    if (state !== "open" || e.data !== "read" || flip.getCurrentPageIndex() !== 0) return;
    offer();
    dock.inert = true;
    root.classList.add("is-shut");
    settings.showPageCorners = false;
    fasten();
  });
  // Opened some other way, such as by pressing the bookmark: the thread just lets go.
  flip.on("changeState", e => {
    if (!["tied", "tying"].includes(state) || e.data !== "flipping") return;
    ribbon.stop();
    release();
  });

  // The button under the book takes the focus; its ring is only for a reader using the keyboard.
  reopen.classList.add("is-quiet");
  addEventListener("keydown", e => {                 // not for shortcuts, such as taking a screenshot
    if (!e.metaKey && !e.ctrlKey && !e.altKey && e.key !== "Shift") reopen.classList.remove("is-quiet");
  }, true);
  addEventListener("pointerdown", () => reopen.classList.add("is-quiet"), true);

  buttons.forEach(b => b.addEventListener("click", () => { pressed = b; close(); }));
  reopen.addEventListener("click", () => open(left));
  tie.addEventListener("click", () => { if (state === "tied") open(FIRST); });      // not while tying: it may be one tap too many on the way back
  // A swipe to the left opens it too, as it would turn any page.
  let touch;
  tie.addEventListener("touchstart", e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
  tie.addEventListener("touchend", e => {
    if (!touch) return;
    const { clientX, clientY } = e.changedTouches[0], left = touch.clientX - clientX;
    if (left > 30 && left > Math.abs(clientY - touch.clientY)) open(FIRST);
    touch = null;
  });
  // C closes it and goes back to the same place; the right arrow turns the cover. Heard first, so no other key turns a page while it is closed.
  addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = e.key.toLowerCase();
    if (state === "open") { if (key === "c" && !e.repeat) close(); return; }
    if (!["c", "b", "arrowleft", "arrowright"].includes(key)) return;
    e.stopImmediatePropagation();
    if (!e.repeat && (key === "c" || key === "arrowright")) open(key === "c" ? left : FIRST);
  }, true);
  return { startTied };
};
