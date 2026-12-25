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
  const INDEX_SPLIT = [22, 26, 26, 26];          // rows per index page; first page carries the heading
  const NAMES_START = INDEX_START + INDEX_SPLIT.length;

  // where each Name begins, keyed by its number in the list (0 = Allah).
  // A Name is a two-page spread in the wide layout and a single page in the narrow one.
  let target = {};
  const setTargets = single => {
    target = {};
    B.names.forEach((nm, i) => { target[nm.opening ? 0 : nm.n] = NAMES_START + i * (single ? 1 : 2); });
  };

  const folio = (num, side, run, link = true) => `
    <footer class="folio folio--${side}"><span>${num}</span><span class="folio__run">${run}</span>${
      link ? `<div class="folio__tools"><button class="to-index goto" data-goto="${INDEX_START}" aria-label="Back to the index">Index</button></div>` : ""}</footer>`;

  /* ---------- Page templates ---------- */
  // Every page from the first Name on has a small tassel at its top corner: the bookmark button.
  const keep = `<button class="keep" aria-label="Bookmark this page"><svg viewBox="0 0 14 22" aria-hidden="true"><use href="#tasselLine"/></svg></button>`;
  const page = (inner, cls = "", hard = false) =>
    `<div class="page ${cls}"${hard ? ' data-density="hard"' : ""}><div class="page__inner">${inner}${/--(np|nt|nc|upnext)/.test(cls) ? keep : ""}</div></div>`;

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
      <button class="resume" hidden><span>Continue from</span><b></b></button>
    </div>`, "page--cover", true);

  const endpaper = () => page("", "page--endpaper");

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
      ${B.note.map((p, i) => `<p class="${i === 0 ? "note__lede" : "note__p"}">${p}</p>`).join("")}
    </div>
    ${folio("vii", "right", "A Note on This Book")}`, "page--note");

  // Names still to be written are dimmed in the index but stay clickable.
  const pendingNums = new Set(B.names.filter(nm => nm.pending).map(nm => nm.opening ? 0 : nm.n));

  const indexRow = ([n, ar, tr, mean]) => {
    const inner = `<span class="ix__n">${n === 0 ? "✦" : pad(n)}</span><span class="ix__t">${tr}<em>${mean}</em></span><span class="ix__ar${n === 0 ? " ix__ar--allah" : ""}" lang="ar" dir="rtl">${ar}</span>`;
    return target[n] != null
      ? `<li><button class="ix__row goto${pendingNums.has(n) ? " is-pending" : ""}" data-goto="${target[n]}" aria-label="Go to ${tr}${pendingNums.has(n) ? " (not written yet)" : ""}">${inner}</button></li>`
      : `<li><div class="ix__row is-soon">${inner}</div></li>`;
  };

  const indexPage = (rows, k, num) => page(`
    <div class="ix">
      ${k === 0 ? `
      <header class="ix__head">
        <p class="eyebrow">Contents</p>
        <h2 class="ix__title">Index of <em>the Names</em></h2>
        <p class="ix__lede">Tap a Name to turn to its page.</p>
      </header>` : `
      <header class="rh"><span>Index</span><span>${pad(rows[0][0])} – ${pad(rows[rows.length - 1][0])}</span></header>`}
      <ol class="ix__list">${rows.map(indexRow).join("")}</ol>
    </div>
    ${folio(num, k % 2 ? "right" : "left", "Index", false)}`, "page--index");

  const indexPages = () => {
    let at = 0;
    return INDEX_SPLIT.map((count, k) => {
      const rows = B.index.slice(at, at + count); at += count;
      return indexPage(rows, k, INDEX_START + k + 1);
    });
  };

  const namePlatePage = (nm, num) => page(`
    <div class="np">
      <header class="rh"><span>The Beautiful Names</span><span>${nm.opening ? "Opening" : `${pad(nm.n)} / 99`}</span></header>
      <div class="np__visual">
        ${plate("plate", nm.tone, "rect", "np__plate")}
        ${nm.opening ? "" : `<span class="np__numeral">${pad(nm.n)}</span>`}
      </div>
      <div class="np__name">
        <p class="np__ar" lang="ar" dir="rtl">${nm.arabic}</p>
        <p class="np__translit">${nm.translit}${nm.english !== nm.heading ? ` <span>— ${nm.english}</span>` : ""}</p>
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
      <header class="rh"><span>${nm.opening ? "The Greatest Name" : `Name ${pad(nm.n)}`}</span><span lang="ar" dir="rtl" class="rh__ar">${nm.arabic}</span></header>
      ${plate("detail", nm.tone, "band", "nt__plate")}
      <div class="nt__titleblock">
        <h2 class="nt__title">${nm.heading}</h2>
        ${nm.english !== nm.heading ? `<p class="nt__english">${nm.english}</p>` : ""}
      </div>
      ${nm.phrase && nm.phrase !== nm.english ? `<p class="nt__phrase">${nm.phrase}</p>` : ""}
      ${nm.pending
        ? `<aside class="nt__pending"><span class="eyebrow">Study notes</span><p>The two source books do not include this Name, so its reflection and evidence are still to be written.</p></aside>`
        : `<p class="nt__summary">${nm.summary}</p>`}
    </div>
    ${folio(num, "right", `${nm.translit}`)}`, `page--nt tone-${nm.tone}`);

  /* Narrow layout: the whole Name on one page — image, name and Arabic,
     phrase, summary, then evidence. */
  const nameSinglePage = (nm, num) => page(`
    <div class="nc">
      <header class="rh"><span>${nm.opening ? "The Greatest Name" : "The Beautiful Names"}</span><span>${nm.opening ? "Opening" : `${pad(nm.n)} / 99`}</span></header>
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
        ? `<aside class="nt__pending"><span class="eyebrow">Study notes</span><p>The two source books do not include this Name, so its reflection and evidence are still to be written.</p></aside>`
        : `<p class="nt__summary">${nm.summary}</p>
      <aside class="evidence">
        <span class="eyebrow">Evidence</span>
        <blockquote>${nm.reference}</blockquote>
        <cite>${nm.source}</cite>
      </aside>`}
    </div>
    ${folio(num, "right", `${nm.translit}`)}`, `page--nc tone-${nm.tone}`);

  const upNextPage = (num) => page(`
    <div class="upnext">
      ${plate("upnext-band", "sage", "band", "upnext__plate")}
      <p class="eyebrow">Continuing in the full edition</p>
      <h2 class="upnext__title">The Names <em>that follow</em></h2>
      <ol class="upnext__list">
        ${B.upNext.map(u => `
          <li><span class="upnext__n">${pad(u.n)}</span><span class="upnext__t">${u.translit}<em>${u.english}</em></span><span class="upnext__ar" lang="ar" dir="rtl">${u.arabic}</span></li>`).join("")}
      </ol>
      <p class="upnext__more">…and on through all ninety-nine.</p>
    </div>
    ${folio(num, "left", B.title)}`, "page--upnext");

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
      epigraphPage(), notePage(), ...indexPages()];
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
    if (B.upNext?.length) { pages.push(upNextPage(folioNum++)); keys.push("upnext"); }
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

  /* Single page at ≤1024px. StPageFlip goes portrait only when the book is narrower
     than 2 × minWidth, so raise minWidth past any real width on small screens.
     Set after load: at init the library copies minWidth into the element's CSS min-width. */
  const setOrientation = () => {
    flip.getSettings().minWidth = singleMQ.matches ? 1e5 : 260;
    flip.update();
  };
  setOrientation();

  // Crossing 1024px: swap to the other page set and reopen the same Name.
  singleMQ.addEventListener("change", () => {
    const single = singleMQ.matches;
    const key = layout.keys[flip.getCurrentPageIndex()] || "cover";
    const base = key === "blank" ? "endpaper-back" : key.replace(/-[ab]$/, "");
    layout = build(single);
    let to = layout.keys.indexOf(single ? base : (key.startsWith("name-") && !/-[ab]$/.test(key) ? `${key}-a` : key));
    if (to < 0) to = layout.keys.indexOf(base);
    if (to < 0) to = 0;

    flip.turnToPage(0);                              // updateFromHtml reopens the old index; keep it in range
    setOrientation();
    const tmp = document.createElement("div");
    tmp.innerHTML = layout.html;
    const items = [...tmp.children];
    wireImages(tmp);
    pageEls = items;
    flip.updateFromHtml(items);
    total = flip.getPageCount();
    last = total - 1;
    flip.turnToPage(to);
    update();
    bookmark.refresh();
  });

  const shiftEl = document.getElementById("bookShift");
  const wrapEl = document.getElementById("bookWrap");
  const label = document.getElementById("pageLabel");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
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
    wrapEl.classList.toggle("is-closed", landscape() && (i === 0 || i === last));
    wrapEl.classList.toggle("is-back", landscape() && i === last);
    document.documentElement.style.setProperty("--progress", (i / last).toFixed(3));
    bookmark?.label();
  }

  flip.on("flip", e => update(e.data));
  flip.on("changeOrientation", () => update());
  flip.on("changeState", e => {
    if (e.data === "flipping") {
      const i = flip.getCurrentPageIndex();
      if (i === 0 || i === last) setShift(i, true);
      wrapEl.classList.remove("is-back");
    }
    if (e.data === "read") update();
  });

  // Index rows and "Index" links: StPageFlip forwards taps on <button> elements.
  bookEl.addEventListener("click", e => {
    const b = e.target.closest(".goto");
    if (!b) return;
    const to = +b.dataset.goto;
    if (to !== flip.getCurrentPageIndex()) flip.flip(to, "top");
  });
  document.getElementById("indexBtn").addEventListener("click", () => flip.flip(INDEX_START, "top"));

  // "Find me a Name to reflect on": opens a written Name at random. Every written Name
  // comes up once before any repeats; Names still to be written are left out.
  let waiting = [];
  document.getElementById("reflectBtn").addEventListener("click", () => {
    if (flip.getState() !== "read") return;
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
    flip.flip(pageOf(nm), "top");
    document.getElementById("reflectNote").textContent =
      nm.english === nm.heading ? nm.heading : `${nm.heading}, ${nm.english}`;
  });

  // StPageFlip ignores a touch shorter than its 250ms hold (it only turns on a drag),
  // so a quick, still tap does nothing on phones. Treat it like a click:
  // right half turns forward, left half turns back.
  let tap = null;
  bookEl.addEventListener("touchstart", e => {
    tap = e.touches.length === 1 && !e.target.closest(".goto, .keep, .resume")
      ? { x: e.touches[0].clientX, y: e.touches[0].clientY, at: Date.now() }
      : null;
  }, { passive: true });
  bookEl.addEventListener("touchend", e => {
    if (!tap) return;
    const t = e.changedTouches[0];
    const still = Math.hypot(t.clientX - tap.x, t.clientY - tap.y) < 12;
    const quick = Date.now() - tap.at < 250;
    tap = null;
    if (!still || !quick || flip.getState() !== "read") return;
    const r = bookEl.getBoundingClientRect();
    if (t.clientX > r.left + r.width / 2) flip.flipNext("top");
    else flip.flipPrev("top");
  });

  prevBtn.addEventListener("click", () => flip.flipPrev());
  nextBtn.addEventListener("click", () => flip.flipNext());
  document.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") flip.flipNext();
    if (e.key === "ArrowLeft") flip.flipPrev();
  });
  document.getElementById("fsBtn").addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.()?.catch?.(() => {});
  });

  // Deep link for previews: index.html#p=5
  const m = location.hash.match(/p=(\d+)/);
  if (m) flip.turnToPage(Math.min(+m[1], last));

  document.documentElement.classList.add("no-anim");
  update();
  bookmark = createBookmark({
    flip, names: B.names, wrapEl, isWide: () => !singleMQ.matches,
    button: document.getElementById("markBtn"),
    getKeys: () => layout.keys, getPages: () => pageEls
  });
  createBookSound({ flip, button: document.getElementById("soundBtn") });
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove("no-anim")));
  setTimeout(() => document.getElementById("hint").classList.add("is-hidden"), 5000);
})();
