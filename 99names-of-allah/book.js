(() => {
  const B = window.BOOK;
  const pad = n => String(n).padStart(2, "0");

  /* ---------- Image slots ----------
     Each plate looks for images/<id>.jpg (then .webp, .png). Until a file exists,
     a toned placeholder with a geometric lattice shows, labelled with the slot id
     so it matches IMAGE_PROMPTS.md. */
  const EXTS = ["jpg", "webp", "png"];
  const plate = (id, tone, shape = "rect", extra = "") => `
    <figure class="plate plate--${shape} ${extra}" data-tone="${tone}">
      <div class="plate__ph"></div>
    </figure>`;

  function wireImages(root) {
    root.querySelectorAll(".plate img").forEach(img => {
      img.addEventListener("load", () => img.closest(".plate").classList.add("is-loaded"));
      img.addEventListener("error", () => {
        const i = +img.dataset.ext + 1;
        if (i < EXTS.length) { img.dataset.ext = i; img.src = `images/${img.dataset.id}.${EXTS[i]}`; }
        else img.remove();
      });
    });
  }

  /* Page positions (0 = cover). Front matter is 7 pages, then the index spreads,
     then one spread per Name. */
  const INDEX_START = 7;
  // Rows per index page; the first page carries the heading. With one page showing the rows are larger, so there are more pages.
  let INDEX_SPLIT, NAMES_START;

  // where each Name begins, keyed by its number in the list (0 = Allah).
  // A Name is a two-page spread in the wide layout and a single page in the narrow one.
  let target = {};
  const setTargets = single => {
    target = {};
    INDEX_SPLIT = single ? [15, 17, 17, 17, 17, 17] : [22, 26, 26, 26];
    NAMES_START = INDEX_START + INDEX_SPLIT.length;
    B.names.forEach((nm, i) => { target[nm.opening ? 0 : nm.n] = NAMES_START + i * (single ? 1 : 2); });
  };

  const folio = (num, side, run, link = true) => `
    <footer class="folio folio--${side}"><span>${num}</span><span class="folio__run">${run}</span>${
      link ? `<div class="folio__tools"><button class="to-index goto" data-goto="${INDEX_START}" aria-label="Back to the index">Index</button></div>` : ""}</footer>`;

  /* ---------- Page templates ---------- */
  // Every page from the first Name on has a small tassel at its top corner: the bookmark button.
  const keep = `<button class="keep" aria-label="Bookmark this page"><svg viewBox="0 0 14 22" aria-hidden="true"><use href="#tasselLine"/></svg></button>`;
  const page = (inner, cls = "", hard = false) =>
    `<div class="page ${cls}"${hard ? ' data-density="hard"' : ""}><div class="page__inner">${inner}${/--(np|nt|nc)/.test(cls) ? keep : ""}</div></div>`;

  const cover = () => page(`
    <div class="cover">
      <div class="cover__frame">
        <p class="cover__kicker">A Combined Study</p>
        ${plate("cover-arch", "ink", "arch", "cover__plate")}
        <p class="cover__ar" lang="ar" dir="rtl">${B.arabicTitle}</p>
        <h1 class="cover__title">The Beautiful<br><em>Names</em> of Allah</h1>
        <p class="cover__sub">Meaning · Reflection · Evidence</p>
        <p class="cover__foot">Ninety-Nine Names</p>
      </div>
    </div>`, "page--cover", true);

  const endpaper = () => page("", "page--endpaper");

  // Paragraphs may split a long word at the end of a line. "Allah" is never split, nor any word that holds it (Allah’s, Allahu, Alhamdulillah).
  const whole = text => text.replace(/\p{L}*llah(?:[’‘']?\p{L})*/gu, '<span class="whole">$&</span>');

  const titlePage = () => page(`
    <div class="title-page">
      ${plate("title-plate", "sand", "rect", "title-page__plate")}
      <p class="eyebrow">${B.subtitle}</p>
      <h1 class="title-page__title">The Beautiful<br>Names of <em>Allah</em></h1>
      <p class="title-page__lede">All ninety-nine Names — each with a short summary, a one-line phrase meaning, and a supporting verse of the Qur’an or hadith of the Prophet ﷺ.</p>
    </div>`, "page--title");

  const dedicationPage = (d, signed) => page(`
    <div class="dedic">
      <span class="dedic__mark" aria-hidden="true">✦</span>
      <p class="eyebrow">${d.eyebrow}</p>
      <h2 class="dedic__title">${d.title}</h2>
      <p class="dedic__text">${d.text}</p>
      <div class="dedic__dua">
        <p class="dedic__ar" lang="ar" dir="rtl">${d.ar}</p>
        <p class="dedic__en">“${d.en}”</p>
        <cite class="dedic__ref">${d.ref}</cite>
      </div>
      ${signed ? `<p class="dedic__sign">— ${B.dedication.author}</p>` : ""}
    </div>`, "page--dedication");

  const epigraphPage = () => page(`
    <div class="epigraph">
      ${plate("epigraph-arch", "sand", "arch", "epigraph__plate")}
      <blockquote class="epigraph__text">“${B.epigraph.text}”</blockquote>
      <cite class="epigraph__ref">${B.epigraph.ref}</cite>
    </div>
    ${folio("vi", "left", B.title)}`, "page--epigraph");

  const notePage = () => page(`
    <div class="note">
      <header class="note__head">
        <div>
          <p class="eyebrow">Preface</p>
          <h2 class="note__title">A Note on <em>This Book</em></h2>
        </div>
        ${plate("note-medallion", "olive", "circle", "note__plate")}
      </header>
      ${B.note.map((p, i) => `<p class="${i === 0 ? "note__lede" : "note__p"}">${whole(p)}</p>`).join("")}
    </div>
    ${folio("vii", "right", "A Note on This Book")}`, "page--note");

  // Only the name itself is a link, not the whole row. Names still to be written are dimmed but stay clickable.
  const pendingNums = new Set(B.names.filter(nm => nm.pending).map(nm => nm.opening ? 0 : nm.n));

  // With one page showing, a row has room for one meaning: the one on the Name's own page.
  const ownMeaning = new Map(B.names.filter(nm => !nm.opening).map(nm => [nm.n, nm.english]));

  const indexRow = ([n, ar, tr, meanings], single) => {
    const mean = single && ownMeaning.get(n) || meanings;
    const two = single && tr.length + mean.length > 45;      // too long for one line
    const live = target[n] != null, pending = pendingNums.has(n);
    const name = live
      ? `<button class="ix__link goto" data-goto="${target[n]}" aria-label="Go to ${tr}${pending ? " (not written yet)" : ""}">${tr}</button>`
      : tr;
    const inner = `<span class="ix__n">${n === 0 ? "✦" : pad(n)}</span><span class="ix__t">${name}<em>${mean}</em></span><span class="ix__ar${n === 0 ? " ix__ar--allah" : ""}" lang="ar" dir="rtl">${ar}</span>`;
    return `<li class="ix__row${two ? " ix__row--two" : ""}${!live ? " is-soon" : pending ? " is-pending" : ""}">${inner}</li>`;
  };

  const indexPage = (rows, k, num, single) => page(`
    <div class="ix">
      ${k === 0 ? `
      <header class="ix__head">
        <p class="eyebrow">Contents</p>
        <h2 class="ix__title">Index of <em>the Names</em></h2>
        <p class="ix__lede">Tap a Name to turn to its page.</p>
      </header>` : `
      <header class="rh"><span>Index</span><span>${pad(rows[0][0])} – ${pad(rows[rows.length - 1][0])}</span></header>`}
      <ol class="ix__list">${rows.map(row => indexRow(row, single)).join("")}</ol>
    </div>
    ${folio(num, k % 2 ? "right" : "left", "Index", false)}`, `page--index${single ? " page--ix1" : ""}`);

  const indexPages = single => {
    let at = 0;
    return INDEX_SPLIT.map((count, k) => {
      const rows = B.index.slice(at, at + count); at += count;
      return indexPage(rows, k, INDEX_START + k + 1, single);
    });
  };

  // Only the Arabic is under the picture: the facing page has the name in English as its heading.
  const namePlatePage = (nm, num) => page(`
    <div class="np">
      <header class="rh"><span>The Beautiful Names</span><span>${nm.opening ? "Opening" : `${pad(nm.n)} / 99`}</span></header>
      <div class="np__visual">
        ${plate("plate", nm.tone, "rect", "np__plate")}
        ${nm.opening ? "" : `<span class="np__numeral">${pad(nm.n)}</span>`}
      </div>
      <div class="np__name">
        <p class="np__ar" lang="ar" dir="rtl">${nm.arabic}</p>
      </div>
      ${nm.pending ? "" : `<aside class="evidence">
        <span class="eyebrow">Evidence</span>
        <blockquote>${nm.reference}</blockquote>
        <cite>${nm.source}</cite>
      </aside>`}
    </div>
    ${folio(num, "left", B.title)}`, `page--np tone-${nm.tone}`);

  const nameTextPage = (nm, num) => page(`
    <div class="nt">
      <header class="rh"><span>${nm.opening ? "The Name of God" : `Name ${pad(nm.n)}`}</span><span lang="ar" dir="rtl" class="rh__ar">${nm.arabic}</span></header>
      ${plate("detail", nm.tone, "band", "nt__plate")}
      <div class="nt__titleblock">
        <h2 class="nt__title">${nm.heading}</h2>
        ${nm.english !== nm.heading ? `<p class="nt__english">${nm.english}</p>` : ""}
      </div>
      ${nm.phrase && nm.phrase !== nm.english ? `<p class="nt__phrase">${nm.phrase}</p>` : ""}
      ${nm.pending
        ? `<aside class="nt__pending"><span class="eyebrow">Study notes</span><p>Coming soon</p></aside>`
        : `<p class="nt__summary">${whole(nm.summary)}</p>`}
    </div>
    ${folio(num, "right", `${nm.translit}`)}`, `page--nt tone-${nm.tone}`);

  /* Narrow layout: the whole Name on one page — image, name and Arabic,
     phrase, summary, then evidence. */
  const nameSinglePage = (nm, num) => page(`
    <div class="nc">
      <header class="rh"><span>${nm.opening ? "The Name of God" : "The Beautiful Names"}</span><span>${nm.opening ? "Opening" : `${pad(nm.n)} / 99`}</span></header>
      <div class="nc__visual">
        ${plate("plate", nm.tone, "rect", "nc__plate")}
        ${nm.opening ? "" : `<span class="nc__numeral">${pad(nm.n)}</span>`}
      </div>
      <div class="nc__head">
        <div class="nt__titleblock">
          <h2 class="nt__title">${nm.heading}</h2>
          ${nm.english !== nm.heading ? `<p class="nt__english">${nm.english}</p>` : ""}
        </div>
        <p class="nc__ar" lang="ar" dir="rtl">${nm.arabic}</p>
      </div>
      ${nm.phrase && nm.phrase !== nm.english ? `<p class="nt__phrase">${nm.phrase}</p>` : `<hr class="nc__rule">`}
      ${nm.pending
        ? `<aside class="nt__pending"><span class="eyebrow">Study notes</span><p>Coming soon</p></aside>`
        : `<p class="nt__summary">${whole(nm.summary)}</p>
      <aside class="evidence">
        <span class="eyebrow">Evidence</span>
        <blockquote>${nm.reference}</blockquote>
        <cite>${nm.source}</cite>
      </aside>`}
    </div>
    ${folio(num, "right", `${nm.translit}`)}`, `page--nc tone-${nm.tone}`);

  const backCover = () => page(`
    <div class="cover cover--back">
      <div class="cover__frame">
        <span class="cover__emblem" aria-hidden="true"></span>
        <blockquote class="back__quote">“${B.closing.text}”</blockquote>
        <cite class="back__ref">${B.closing.ref}</cite>
        <p class="back__blurb">May the reader’s knowledge, love, and worship of Allah grow through these Names, and may they be counted among those who call upon Him by them.</p>
      </div>
    </div>`, "page--cover page--back", true);

  /* ---------- Assemble ----------
     Builds the page list for one layout. Every page carries a key (cover, name-3-a,
     name-3 …) so a switch between layouts can reopen the same place. */
  function build(single) {
    setTargets(single);
    const pages = [cover(), endpaper(), titlePage(),
      dedicationPage(B.dedication.parents, false), dedicationPage(B.dedication.child, true),
      epigraphPage(), notePage(), ...indexPages(single)];
    const keys = ["cover", "endpaper-front", "title", "dedication-parents", "dedication-child", "epigraph", "note", ...INDEX_SPLIT.map((_, k) => `index-${k}`)];
    let folioNum = NAMES_START + 1;
    B.names.forEach((nm, i) => {
      if (single) {
        pages.push(nameSinglePage(nm, folioNum++));
        keys.push(`name-${i}`);
      } else {
        pages.push(namePlatePage(nm, folioNum++), nameTextPage(nm, folioNum++));
        keys.push(`name-${i}-a`, `name-${i}-b`);
      }
    });
    pages.push(endpaper(), backCover());
    keys.push("endpaper-back", "back");
    if (!single && pages.length % 2) {                 // spreads need an even count
      pages.splice(pages.length - 2, 0, page("", "page--blank"));   // blank goes before the back endpaper
      keys.splice(keys.length - 2, 0, "blank");
    }
    const html = pages.join("").replace(/ﷺ/g, '<span class="saw">ﷺ</span>');
    return { html, keys };
  }

  const singleMQ = matchMedia("(max-width: 1024px)");
  let layout = build(singleMQ.matches);

  const bookEl = document.getElementById("book");
  bookEl.innerHTML = layout.html;
  wireImages(bookEl);

  /* ---------- Flipbook ---------- */
  const flip = new St.PageFlip(bookEl, {
    width: 550, height: 760, size: "stretch",
    minWidth: 260, maxWidth: 1600, minHeight: 360, maxHeight: 2200,
    showCover: true, usePortrait: true, autoSize: true,
    drawShadow: true, maxShadowOpacity: 0.45, flippingTime: 950,
    mobileScrollSupport: false, showPageCorners: true, clickEventForward: true
  });
  let pageEls = [...bookEl.querySelectorAll(".page")];
  flip.loadFromHTML(pageEls);

  // The top corners don't curl under the pointer, as the bookmark button is there. The lower ones do.
  const turning = flip.getFlipController(), curl = turning.showCorner;
  turning.showCorner = function (p) {
    const r = flip.getRender().getRect(), middle = r.top + r.height / 2;
    curl.call(this, p.y < middle ? { x: r.left + r.pageWidth, y: middle } : p);
  };

  // With one page showing, StPageFlip turns a copy of it, printed on both sides. The back is left blank.
  const sheet = Object.getPrototypeOf(flip.getPage(0)), copyOf = sheet.newTemporaryCopy;
  sheet.newTemporaryCopy = function () {
    const copy = copyOf.call(this);
    if (copy !== this) copy.getElement().classList.add("is-underside");
    return copy;
  };

  // Opened far into the book, the cover itself swings over; StPageFlip would peel a page off it.
  const leaves = Object.getPrototypeOf(flip.getPageCollection()), pick = leaves.getFlippingPage;
  leaves.getFlippingPage = function (direction) {
    const cover = singleMQ.matches && direction === 0 && flip.getCurrentPageIndex() === 0;
    return cover ? flip.getPage(0) : pick.call(this, direction);
  };

  /* Single page at ≤1024px. StPageFlip goes portrait only when the book is narrower
     than 2 × minWidth, so raise minWidth past any real width on small screens.
     Set after load: at init the library copies minWidth into the element's CSS min-width. */
  const setOrientation = () => {
    flip.getSettings().minWidth = singleMQ.matches ? 1e5 : 260;
    flip.update();
  };
  setOrientation();

  // The lines of each paragraph (lines.js).
  const lines = createLines({ isStill: () => flip.getState() === "read" });
  lines.watch(pageEls);

  // A page's key, and where that page is in the layout now in use.
  const keyHere = () => layout.keys[flip.getCurrentPageIndex()] || "cover";
  const pageOf = key => {
    const base = key === "blank" ? "endpaper-back" : key.replace(/-[ab]$/, "");
    let to = layout.keys.indexOf(singleMQ.matches ? base : (key.startsWith("name-") && !/-[ab]$/.test(key) ? `${key}-a` : key));
    if (to < 0) to = layout.keys.indexOf(base);
    if (to < 0 && base.startsWith("index-")) to = NAMES_START - 1;      // the other layout has fewer index pages
    return Math.max(to, 0);
  };

  // Crossing 1024px: swap to the other page set and reopen the same Name.
  singleMQ.addEventListener("change", () => {
    const single = singleMQ.matches;
    const key = keyHere();
    layout = build(single);
    const to = pageOf(key);

    flip.turnToPage(0);                              // updateFromHtml reopens the old index; keep it in range
    setOrientation();
    const tmp = document.createElement("div");
    tmp.innerHTML = layout.html;
    const items = [...tmp.children];
    wireImages(tmp);
    pageEls = items;
    flip.updateFromHtml(items);
    lines.watch(items);
    total = flip.getPageCount();
    last = total - 1;
    flip.turnToPage(to);
    update();
    bookmark.refresh();
  });

  const shiftEl = document.getElementById("bookShift");
  const wrapEl = document.getElementById("bookWrap");
  const verso = document.getElementById("verso");
  const label = document.getElementById("pageLabel");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const closeBtns = ["closeBtn", "closeMark"].map(id => document.getElementById(id));   // in the dock; on the book
  let total = flip.getPageCount();
  let last = total - 1;

  const landscape = () => flip.getOrientation() === "landscape";
  let bookmark;                                     // see bookmark.js

  // Centre the closed book: a lone cover sits in one half of a two-page block.
  function setShift(i, opening = false) {
    let s = 0;
    if (landscape() && !opening) s = i === 0 ? -25 : i === last ? 25 : 0;
    shiftEl.style.transform = `translateX(${s}%)`;
  }

  function update(i = flip.getCurrentPageIndex()) {
    setShift(i);
    if (i === 0) label.textContent = "Cover";
    else if (i === last) label.textContent = "Back cover";
    else if (landscape()) {
      const l = i % 2 ? i : i - 1;
      label.textContent = `${l + 1}–${l + 2} / ${total}`;
    } else label.textContent = `${i + 1} / ${total}`;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i >= last;
    closeBtns.forEach(b => { b.disabled = i === 0 || i === last; });
    wrapEl.classList.toggle("is-closed", landscape() && (i === 0 || i === last));
    wrapEl.classList.toggle("is-open", i > 0 && i < last);
    wrapEl.classList.toggle("is-start", i < 2);       // on the left: the inside of the cover
    verso.style.transform = verso.style.visibility = "";
    document.documentElement.style.setProperty("--progress", (i / last).toFixed(3));
    bookmark?.label();
  }

  flip.on("flip", e => update(e.data));
  flip.on("changeOrientation", () => update());
  flip.on("changeState", e => {
    if (e.data === "flipping") {
      const i = flip.getCurrentPageIndex();
      if (i === 0 || i === last) setShift(i, true);
    }
    if (e.data === "read") update();
    else requestAnimationFrame(swing);              // by then the turn has a position
  });

  // With one page showing, a blank one lies on the left (.verso in styles.css). It is the inside of the
  // cover, with any pages on it, so it moves as one with the cover, whether turned or pulled by hand.
  let swung;
  function swing() {
    const turn = turning.getCalculation(), back = turn?.getDirection() === 1;
    const at = flip.getPageCollection().getCurrentSpreadIndex();
    if (!singleMQ.matches || !turn || turn === swung || (back ? at !== 1 : flip.getCurrentPageIndex() !== 0)) return;
    swung = turn;
    if (!back) wrapEl.classList.toggle("is-start", at === 0);      // opened further in, there are pages on it
    wrapEl.classList.toggle("is-open", !back);
    (function step() {
      if (turning.getCalculation() !== turn) return;               // it has landed: see update()
      const done = turn.getFlippingProgress() * 1.8, lift = back ? done : 180 - done;      // 0: open flat, 180: shut
      verso.style.transform = `perspective(2000px) rotateY(${Math.min(lift, 90)}deg)`;
      verso.style.visibility = lift < 90 ? "visible" : "hidden";
      requestAnimationFrame(step);
    })();
  }
  verso.addEventListener("click", () => flip.flipPrev("top"));

  // The Names in the index, and the "Index" links.
  const goTo = b => {
    const to = +b.dataset.goto;
    if (to !== flip.getCurrentPageIndex()) flip.flip(to, "top");
  };
  // In an index row only the Name is a link; a tap beside it turns the page, as anywhere else. On a touch screen
  // the button lets the tap through to the row, and the exact spot decides: Chrome would otherwise move a tap
  // beside a Name to the nearest button, which can be the one in the next row.
  const nameAt = (el, x, y) => {
    const b = el.closest(".ix__row")?.querySelector(".goto"), r = b?.getBoundingClientRect();
    return r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom ? b : null;
  };
  bookEl.addEventListener("click", e => {
    const pulled = e.detail && flip.isUserMove;       // the page was pulled, not the Name clicked
    const b = e.target.closest(".goto") || (!pulled && nameAt(e.target, e.clientX, e.clientY));
    if (b) goTo(b);
  });
  let pressed = null;                                 // the Name under a press; its row is tinted meanwhile
  const tint = on => { pressed?.closest(".ix__row").classList.toggle("is-pressed", on); };
  bookEl.addEventListener("pointerdown", e => { tint(false); pressed = nameAt(e.target, e.clientX, e.clientY); tint(true); }, true);
  for (const end of ["pointerup", "pointercancel"]) addEventListener(end, () => tint(false));
  const letUp = flip.userStop;
  flip.userStop = function (at, swipe) {              // without this, such a press would turn one page
    const moved = this.isUserMove || (finger && Math.hypot(finger.dx, finger.dy) >= 12);
    if (!pressed || !this.isUserTouch || moved || swipe) return letUp.call(this, at, swipe);
    this.isUserTouch = false;
    if (finger) goTo(pressed);                        // a finger held a while: no click follows
  };
  document.getElementById("indexBtn").addEventListener("click", () => flip.flip(INDEX_START, "top"));

  // "Pick for me!": opens a written Name at random. Every written Name
  // comes up once before any repeats; Names still to be written are left out.
  let waiting = [];
  const reflectBtn = document.getElementById("reflectBtn"), reflectNote = document.getElementById("reflectNote");
  const stars = createPick({ button: reflectBtn, note: reflectNote, hear: name => sound.cue(name) });      // its stars (pick.js)
  reflectBtn.addEventListener("click", () => {
    if (flip.getState() !== "read" || stars.busy()) return;
    const here = flip.getCurrentPageIndex();
    const pageOf = nm => target[nm.opening ? 0 : nm.n];
    if (!waiting.length) {
      waiting = B.names.filter(nm => !nm.pending);
      for (let i = waiting.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [waiting[i], waiting[j]] = [waiting[j], waiting[i]];
      }
    }
    let nm = waiting.pop();
    if (Math.abs(pageOf(nm) - here) < 2 && waiting.length) { waiting.unshift(nm); nm = waiting.pop(); }
    // Its page turns at once and without a sound: the light of the star covers it.
    stars.run(nm.n, () => new Promise(done => {
      const settings = flip.getSettings(), pace = settings.flippingTime;
      settings.flippingTime = 1;
      sound.quietly(() => flip.flip(pageOf(nm), "top"));
      settings.flippingTime = pace;
      reflectNote.textContent = nm.english === nm.heading ? nm.heading : `${nm.heading}, ${nm.english}`;
      const look = () => (flip.getState() === "read" ? done() : requestAnimationFrame(look));
      requestAnimationFrame(look);
    }));
  });

  // StPageFlip ignores a touch shorter than its 250ms hold (it only turns on a drag or a level swipe),
  // so a quick, still tap does nothing on phones. Treat it like a click:
  // right half turns forward, left half turns back. It ignores swipes that start on a link, too.
  let finger = null;                                  // the touch on the page, and how far it has moved
  const swiped = () => Math.abs(finger.dx) > Math.max(30, Math.abs(finger.dy) / 2);
  const follow = e => {
    if (!finger) return;
    finger.dx = e.changedTouches[0].clientX - finger.x;
    finger.dy = e.changedTouches[0].clientY - finger.y;
  };
  bookEl.addEventListener("touchstart", e => {
    const t = e.touches[0];
    finger = e.touches.length === 1
      ? { x: t.clientX, y: t.clientY, dx: 0, dy: 0, at: Date.now(), link: e.target.matches("a, button") }
      : null;
  }, { passive: true });
  bookEl.addEventListener("touchmove", follow, { passive: true });
  bookEl.addEventListener("touchend", e => {
    follow(e);
    if (!finger) return;
    const { x, y, dx, dy, at, link } = finger, held = Date.now() - at, quick = held < 250;
    const still = quick && Math.hypot(dx, dy) < 12, name = still && !link && nameAt(e.target, x, y);
    if (name) { finger = null; return goTo(name); }
    if (flip.getState() !== "read") return;
    const r = bookEl.getBoundingClientRect();
    // A swipe of just about 250ms is too long for StPageFlip's swipe and too short for its pull: it is dealt with here.
    const between = held > 235 && !flip.isUserTouch;
    let forward;
    if (swiped() && (link || between || (quick && Math.abs(dy) >= 60))) {
      forward = dx < 0;
      flip.getUI().touchPoint = null;                 // so StPageFlip doesn't take it as well
    } else if (still && !e.target.closest(".goto, .keep")) forward = x + dx > r.left + r.width / 2;
    else return;                                      // StPageFlip's to handle
    finger = null;
    if (forward) flip.flipNext("top"); else flip.flipPrev("top");
  });
  addEventListener("touchend", () => { finger = null; });      // heard after StPageFlip's own, which was added first

  // With one page showing, StPageFlip misreads all but the quickest swipes: it goes by where the finger is,
  // not where it is heading, and a page falls back unless it is pulled right off the screen.
  // There the swipe itself decides, however slow it is.
  const sideOf = turning.getDirectionByPoint, letGo = turning.stopMove;
  turning.getDirectionByPoint = function (p) {
    const heading = singleMQ.matches && finger && (this.getState() === "user_fold" ? finger.dx : swiped());
    return heading ? +(finger.dx > 0) : sideOf.call(this, p);        // 1: back, 0: forward
  };
  turning.stopMove = function () {
    const turn = this.getCalculation();
    if (!turn && this.getState() === "user_fold") return this.setState("read");      // pulled past the last page
    if (!turn || !finger || !singleMQ.matches) return letGo.call(this);
    const { pageWidth, height } = this.getBoundsRect();
    const turns = swiped() && +(finger.dx > 0) === turn.getDirection();
    this.animateFlippingTo(turn.getPosition(), { x: turns ? -pageWidth : pageWidth, y: turn.getCorner() === "bottom" ? height : 0 }, turns);
  };

  prevBtn.addEventListener("click", () => flip.flipPrev());
  nextBtn.addEventListener("click", () => flip.flipNext());
  document.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") flip.flipNext();
    if (e.key === "ArrowLeft") flip.flipPrev();
  });

  // Phones are portrait only: held sideways, a message covers the book until the phone is
  // turned back. Tablets are taller than 500px on their side, so they are left alone.
  const sideways = matchMedia("(orientation: landscape) and (max-height: 500px) and (pointer: coarse)");
  const rotate = document.getElementById("rotate");
  const askToRotate = () => {
    if (sideways.matches && !rotate.open) rotate.showModal();
    else if (!sideways.matches && rotate.open) rotate.close();
  };
  rotate.addEventListener("cancel", e => e.preventDefault());
  rotate.addEventListener("close", askToRotate);      // a second Back press can still close it
  sideways.addEventListener("change", askToRotate);
  askToRotate();

  // Deep link for previews: index.html#p=5
  const m = location.hash.match(/p=(\d+)/);
  if (m) flip.turnToPage(Math.min(+m[1], last));

  document.documentElement.classList.add("no-anim");
  update();
  bookmark = createBookmark({
    flip, names: B.names, wrapEl, isWide: () => !singleMQ.matches,
    button: document.getElementById("markBtn"),
    getKeys: () => layout.keys, getPages: () => pageEls,
    hear: () => sound.cue("ting")
  });
  const sound = createBookSound({ flip, button: document.getElementById("soundBtn"), card: document.getElementById("soundAsk") });
  const closing = createClosing({ flip, buttons: closeBtns, keyHere, pageOf, nameOf: bookmark.nameOf, savedAt: bookmark.savedAt, viaFirstPage: () => singleMQ.matches, hear: sound.cue });
  createHomeCard({ flip, card: document.getElementById("homeCard"), button: document.getElementById("homeBtn"), keyHere });
  createHiding({ flip, button: document.getElementById("fsBtn"), book: wrapEl });
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove("no-anim")));
  // The book is found tied, unless a link leads to one of its pages. The hint waits until it is open.
  const hideHint = () => setTimeout(() => document.getElementById("hint").classList.add("is-hidden"), 5000);
  if (flip.getCurrentPageIndex()) hideHint(); else { closing.startTied().then(hideHint); sound.ask(); }
})();
