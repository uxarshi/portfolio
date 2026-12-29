/* Sets the paragraphs the way a typesetter would. A browser fills one line at a time and stretches what is left over, which leaves
   wide gaps between some words. Here all the line ends of a paragraph are chosen together, and what is left of each line is shared
   between its spaces and, too little to notice, its letters. Both edges stay straight, and a paragraph never takes more lines than before.
   Only a long word may be split, with four letters or more on each side; never a name, nor "Allah" (see whole() in book.js).
   A page is set before it is first seen, and again when its size changes. If anything here fails, the browser's own lines stay. */
window.createLines = ({ isStill }) => {
  const LETTERS = .025, TIGHT = .012, SHRINK = .25;   // em more, and less, between letters; how much of a space may go
  const SPLIT = .6, AGAIN = 1, UNEVEN = .12;          // what it costs to split a word; to split two lines running; to set a tight line by a loose one
  const PARTS = ".nt__summary, .note__p";
  const L = /[\p{L}’‘']/u, own = new WeakMap(), points = new Map();        // own: each paragraph's words, and the width they are set for
  let ready = false, queue = [], next = 0;

  // An unseen page to measure on: pages that are not showing have no size.
  const bench = document.createElement("div");
  bench.className = "bench";
  bench.setAttribute("aria-hidden", "true");
  document.body.append(bench);
  const lay = (p, width) => {
    const page = p.closest(".page"), column = p.parentElement, sheet = document.createElement("div"), copy = p.cloneNode(false);
    sheet.className = page.className;
    sheet.style.width = `${width}px`;
    sheet.innerHTML = `<div class="page__inner"><div class="${column.className}"></div></div>`;
    copy.innerHTML = own.get(p).html;
    sheet.querySelector(".page__inner > div").append(copy);
    bench.append(sheet);
    return copy;
  };

  // Where the browser would split a word, by its own dictionary: every place it does in a box of no width.
  function pointsOf(words) {
    const fresh = [...new Set(words)].filter(w => !points.has(w)).map(w => {
      const box = document.createElement("div");
      box.className = "bench__word"; box.textContent = w;
      bench.append(box);
      return [w, box];
    });
    const r = document.createRange();
    fresh.forEach(([w, box]) => {
      const at = []; let last = null;
      for (let i = 0; i < w.length; i++) {
        r.setStart(box.firstChild, i); r.setEnd(box.firstChild, i + 1);
        const { top } = r.getBoundingClientRect();
        if (last !== null && top - last > 4 && i >= 4 && w.length - i >= 4) at.push(i);
        last = top;
      }
      points.set(w, at);
    });
    fresh.forEach(([, box]) => box.remove());
  }

  /* One paragraph, cut into pieces: words, and parts of words where a line may end. */
  function read(copy) {
    const r = document.createRange(), box = copy.getBoundingClientRect(), style = getComputedStyle(copy), em = parseFloat(style.fontSize);
    const walk = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT), chars = [];
    for (let n; (n = walk.nextNode());) for (let i = 0; i < n.length; i++) chars.push({ n, i, c: n.data[i] });
    const first = getComputedStyle(copy, "::first-letter").float === "left" ? 1 : 0;       // after the large first letter
    // as the browser sets it: where each line starts
    r.setStart(chars[first].n, chars[first].i); r.setEndAfter(copy.lastChild);
    const starts = [];
    [...r.getClientRects()].forEach(q => {
      const y = q.top + q.height / 2, line = starts.find(s => Math.abs(s.y - y) < em * .7);
      if (q.height > em * 2.2 || !q.width) return;
      if (line) line.x = Math.min(line.x, q.left - box.left); else starts.push({ y, x: q.left - box.left });
    });
    starts.sort((a, b) => a.y - b.y);
    copy.classList.add("is-flat");                                    // now on one line, to measure
    const ruler = document.createElement("span");
    ruler.className = "bench__ruler"; ruler.textContent = " ".repeat(40);
    copy.append(ruler);
    const space = ruler.getBoundingClientRect().width / 40;           // Safari rounds what it says of letters, not of boxes
    ruler.remove();
    return { copy, em, space, width: box.width, starts: starts.map(s => Math.max(0, s.x)), chars, first };
  }
  const longWords = t => {
    const found = [];
    for (let i = t.first; i < t.chars.length;) {
      if (!L.test(t.chars[i].c)) { i++; continue; }
      let j = i;
      while (j < t.chars.length && L.test(t.chars[j].c)) j++;
      const w = t.chars.slice(i, j).map(x => x.c).join("");
      const plain = t.chars[i].n.parentElement === t.copy && !/^\p{Lu}/u.test(w) && t.chars[i - 1]?.c !== "-" && t.chars[j]?.c !== "-";
      if (j - i >= 8 && plain) found.push({ i, w });
      i = j;
    }
    return found;
  };

  function choose(t, long, tight = TIGHT, shrink = SHRINK) {
    const { chars, em, width, starts, first, space } = t, r = document.createRange();
    const x = (from, to) => {                                         // the left and right of some letters
      r.setStart(chars[from].n, chars[from].i); r.setEnd(chars[to].n, chars[to].i + 1);
      const q = r.getBoundingClientRect();
      return [q.left, q.right];
    };
    const cuts = new Map();
    long.forEach(({ i, w }) => points.get(w).forEach(k => cuts.set(i + k, true)));
    const pieces = [];                                                // from, to: letters. gap: a space follows. cut: a split word
    for (let i = first; i < chars.length;) {
      let j = i;
      while (j + 1 < chars.length && !/\s/.test(chars[j + 1].c) && !cuts.has(j + 1) && !/[–—]/.test(chars[j].c)) j++;
      const [l, right] = x(i, j), gap = /\s/.test(chars[j + 1]?.c || "");
      pieces.push({ from: i, to: j, l, r: right, gap, cut: cuts.has(j + 1) });
      i = j + (gap ? 2 : 1);
    }
    let count = 0;
    pieces.forEach(p => { p.before = count; if (p.gap) count++; });
    const N = pieces.length, rows = starts.length;

    const line = (a, b, k) => {
      const p = pieces[a], q = pieces[b], end = b === N - 1, room = width - (starts[k] || 0), slack = room - (q.r - p.l) - (q.cut ? em * .33 : 0);
      if (end && slack >= 0) return { cost: slack > room * .85 ? .6 : 0, word: 0, letter: 0, pull: 0 };
      const n = q.before - p.before, c = q.to - p.from;
      if (!n) return null;
      const letter = Math.max(-tight * em, Math.min(LETTERS * em, slack / (c + n * 6))), word = (slack - letter * c) / n;
      if (word < -shrink * space) return null;
      const pull = word > 0 ? word / em / .12 : word / (SHRINK * space);
      return { cost: Math.abs(pull) ** 3 * .25 + (q.cut ? SPLIT : 0), word, letter, pull };
    };
    let now = new Map([[0, { cost: 0 }]]), best = null;
    for (let k = 0; k < rows; k++) {
      const then = new Map();
      for (const [a, was] of now) for (let b = a; b < N; b++) {
        if (pieces[b].r - pieces[a].l > width * 1.1) break;
        const q = line(a, b, k);
        if (!q) continue;
        const cost = was.cost + q.cost + (was.q ? UNEVEN * (q.pull - was.q.pull) ** 2 : 0) + (pieces[b].cut && was.b !== undefined && pieces[was.b].cut ? AGAIN : 0);
        if (!then.has(b + 1) || cost < then.get(b + 1).cost) then.set(b + 1, { cost, a, b, q, was });
      }
      const end = then.get(N);
      if (end && (!best || end.cost < best.cost)) best = end;
      then.delete(N);
      now = then;
    }
    if (!best) return null;
    const lines = [];
    for (let s = best; s.q; s = s.was) lines.unshift({ ...s.q, a: pieces[s.a], b: pieces[s.b], end: s.b === N - 1 });
    return lines;
  }

  // Each line becomes one span that cannot break. They fill the width, so each falls on a line of its own, and the words stay whole to copy or be read out.
  function write(t, lines) {
    const all = document.createDocumentFragment(), r = document.createRange();
    lines.forEach((q, k) => {
      const s = q.span = document.createElement("span"), a = t.chars[k ? q.a.from : 0], b = t.chars[q.b.to];
      r.setStart(a.n, a.i); r.setEnd(b.n, b.i + 1);
      s.className = q.b.cut ? "line line--cut" : "line";
      s.append(r.cloneContents());
      s.style.letterSpacing = `${(q.letter / t.em).toFixed(4)}em`;
      s.style.wordSpacing = `${(q.word / t.em).toFixed(4)}em`;
      if (q.end) all.append(t.stop = document.createElement("br"));    // while measuring there is room for a short last line beside the one before
      all.append(s);
      if (!q.end) all.append(q.b.gap ? " " : document.createElement("wbr"));
    });
    t.copy.replaceChildren(all);
    t.copy.classList.remove("is-flat");
    t.copy.classList.add("is-set");
    t.copy.style.width = `${t.width * 1.2}px`;                         // room to see how far each line really reaches
  }

  function set(paragraphs, width) {
    try { arrange(paragraphs, width); } catch (e) { paragraphs.forEach(p => { own.get(p).width = width; }); console.warn(e); }
    bench.replaceChildren();
  }
  function arrange(paragraphs, width) {
    const jobs = paragraphs.map(p => ({ p, t: read(lay(p, width)) }));
    jobs.forEach(j => { j.long = longWords(j.t); });
    pointsOf(jobs.flatMap(j => j.long.map(x => x.w)));
    jobs.forEach(j => { j.lines = choose(j.t, j.long) || choose(j.t, j.long, TIGHT * 2, SHRINK * 1.6); });       // tighter still, rather than a line more
    const done = jobs.filter(j => j.lines);
    done.forEach(j => write(j.t, j.lines));
    done.forEach(j => {
      const edge = j.t.copy.getBoundingClientRect().left + j.t.width - .2;
      j.lines.forEach(q => { const boxes = q.span.getClientRects(); q.off = edge - boxes[boxes.length - 1].right; });
    });
    done.forEach(j => [...j.lines].forEach(q => {
      const n = q.b.before - q.a.before;
      if (!n || (q.end && !q.word && q.off >= 0)) return;
      q.word += q.off / n;
      if (q.word < -j.t.space / 2) j.lines = null;                    // it came out too tight: leave this one to the browser
      q.span.style.wordSpacing = `${(q.word / j.t.em).toFixed(4)}em`;
    }));
    jobs.forEach(({ p, t, lines }) => {
      own.get(p).width = width;
      t.stop?.remove();
      if (lines) p.replaceChildren(...t.copy.childNodes); else p.innerHTML = own.get(p).html;
      p.classList.toggle("is-set", !!lines);
    });
  }
  const due = (page, width) => [...page.querySelectorAll(PARTS)].filter(p => own.has(p) && Math.abs(own.get(p).width - width) > .5);

  // A page that comes into view, or changes size, is set before it is painted.
  let size = 0;
  const seen = new ResizeObserver(entries => {
    const showing = entries.filter(e => e.contentRect.width);
    if (!ready || !showing.length) return;
    const width = showing[0].contentRect.width;
    if (Math.abs(width - size) > .5) { size = width; rest(); }
    const now = showing.flatMap(e => due(e.target, width));
    if (now.length) set(now, width);
  });

  // The rest are set a few at a time, while no page is turning.
  const soon = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 500 }) : f => setTimeout(f, 60);
  const cancel = window.cancelIdleCallback || clearTimeout;
  function rest() {
    cancel(next);
    next = soon(function some() {
      if (isStill()) {
        const now = queue.filter(p => p.isConnected && Math.abs(own.get(p).width - size) > .5).slice(0, 3);
        if (!now.length) return;
        set(now, size);
      }
      next = soon(some);
    });
  }

  let pages = [];
  function watch(list) {
    seen.disconnect();
    pages = list;
    queue = pages.flatMap(page => [...page.querySelectorAll(PARTS)]);
    queue.forEach(p => { if (!own.has(p)) own.set(p, { html: p.innerHTML, width: 0 }); });
    pages.forEach(page => { if (page.querySelector(PARTS)) seen.observe(page); });
  }
  // Letters are measured in the book's own typeface, once it has arrived.
  function start() {
    ready = true;
    queue.forEach(p => { own.get(p).width = 0; });
    size = 0;
    watch(pages);                                      // observing anew reports every page that is showing
  }
  const faces = ["400 12px Newsreader", '400 12px "Instrument Serif"'].map(f => document.fonts.load(f));
  Promise.all(faces).then(start, start);

  return { watch };
};
