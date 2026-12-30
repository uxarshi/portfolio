/* The bookmark: a ribbon of thread fixed at the top of the spine, with a tassel at the
   other end. The thread is a chain of small links moved by Planck.js (Box2D), so it bends
   anywhere and follows the hand. Its top never moves and its length never changes.
   Wherever it is let go, it stays, and a page turned onto it covers it there. Turn the page
   it lies on, and it slips into the fold: the tassel hangs from the foot of the spine.
   Under other pages it keeps to the half of the book its page is in, and the middle stops it.
   book.js starts it and tells it when the pages change. The page it marks is remembered in
   this browser only. */
window.createBookmark = ({ flip, names, getKeys, getPages, isWide, wrapEl, button, hear }) => {      // hear: one small chime (sound.js)
  const $ = id => document.getElementById(id);
  const home = $("tassel"), free = $("tasselFree"), layer = $("cordLayer"), note = $("bookmarkNote"), shift = $("bookShift");
  const cords = [...layer.querySelectorAll("path")], grab = $("cordGrab"), body = $("cordTassel");
  const STORE = "beautiful-names-bookmark";
  let saved = false;                    // the reader has kept a place, now or on an earlier visit
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const LINKS = 48, BODY = 60;

  // { at: page key }: in the fold there ("start" is the first page).
  // loose: true while it lies where the reader left it, with its shape kept in page units.
  // kept: { left } while other pages lie on top of it, just where it was; left: it is on the left page.
  let place = { at: "start" };
  let rope = [];                        // from the tassel (0) to the top of the spine (LINKS)
  let tail = { x: 0, y: 0 };            // a point down the tassel; with rope[0] it gives the way it lies
  let long = 0;                         // the length of the thread
  let drag = null;

  /* ---------- geometry ---------- */
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const angle = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
  const ahead = (p, a, d) => ({ x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d });
  const turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  const towards = (a, b, d) => {                              // b, moved to exactly d from a
    const l = dist(a, b);
    return l < .01 ? { x: a.x, y: a.y + d } : mix(a, b, d / l);
  };
  const scale = () => home.offsetHeight / 110;
  const isBack = () => isWide() && flip.getCurrentPageIndex() === getKeys().length - 1;
  const isClosed = () => { const i = flip.getCurrentPageIndex(); return i === 0 || i === getKeys().length - 1; };
  // The page the thread lies on. (On the back cover everything is mirrored.)
  function sheet() {
    const r = shift.getBoundingClientRect(), w = isWide() ? r.width / 2 : r.width;
    return { x: isWide() ? r.left + w : r.left, y: r.top, w, h: r.height, side: isBack() ? -1 : 1 };
  }
  const onSheet = (s, x, y) => ({ x: s.x + s.side * x * s.w / 100, y: s.y + clamp(y, .3, 138.2) * s.h / 138.2 });
  const top = () => onSheet(sheet(), isWide() ? .5 : 1.2, 0);                   // where it is fixed
  function bookRect() {
    const r = wrapEl.getBoundingClientRect();
    const inset = isWide() && isClosed() ? r.width / 4 : 0;    // a closed book is one page wide
    return { left: r.left + inset, right: r.right - inset, top: r.top, bottom: r.bottom };
  }
  const overBook = p => { const r = bookRect(); return p.x > r.left && p.x < r.right && p.y > r.top && p.y < r.bottom; };
  // Which half of the book the ribbon's page is in, with page i open. -1: the left, as it has been
  // turned; 1: the right, as it is open or still to come. One-page screens show only the right.
  const halfAt = i => (isWide() && pageFor(place.at) < right(i) ? -1 : 1);
  // The same while a page turns: from one to the other, while that page hides the thread lying by the fold.
  function half() {
    const now = halfAt(flip.getCurrentPageIndex()), c = flip.getFlipController(), turning = isWide() && c.getCalculation();
    if (!turning) return now;
    const t = clamp((turning.getFlippingProgress() - 50) / 45, 0, 1), to = getPages().indexOf(c.bottomPage?.getElement());
    return to < 0 ? now : now + (halfAt(to) - now) * t * t * (3 - 2 * t);
  }
  const hang = () => home.style.setProperty("--half", half());      // where the tassel at the foot of the spine goes (styles.css)
  // Where the tassel hangs when it is in the book: at the foot of the spine.
  function homeJoint() {
    const s = sheet();
    return { x: s.x + s.w * (isWide() ? .027 * half() : .055), y: s.y + s.h - 14 + 34 * scale() };
  }
  // The same line as evenly spaced points.
  function even(pts, n = LINKS) {
    const at = [0];
    for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + dist(pts[i - 1], pts[i]));
    const full = at[at.length - 1];
    let i = 1;
    return Array.from({ length: n + 1 }, (_, k) => {
      const want = full * k / n;
      while (i < pts.length - 1 && at[i] < want) i++;
      return mix(pts[i - 1], pts[i], clamp((want - at[i - 1]) / (at[i] - at[i - 1] || 1), 0, 1));
    });
  }
  const span = pts => pts.reduce((sum, q, i) => sum + (i ? dist(pts[i - 1], q) : 0), 0);

  /* ---------- places in the book ---------- */
  const base = key => key.replace(/-[ab]$/, "");
  const right = i => (i % 2 ? i + 1 : i);                      // the right-hand page of an opening
  function pageFor(at) {
    const keys = getKeys(), first = isWide() ? 2 : 1;
    if (at === "start") return first;
    let i = keys.findIndex(k => base(k) === at);
    if (i < 0) i = keys.indexOf("endpaper-back");
    return clamp(isWide() ? right(i) : i, first, keys.length - 2);
  }
  function openingHere() {
    const keys = getKeys(), i = flip.getCurrentPageIndex();
    if (i === 0) return "start";
    if (i === keys.length - 1) return base(keys[i - 1]);
    return base(keys[isWide() ? right(i) : i]);
  }
  const isHere = () => {
    const i = flip.getCurrentPageIndex();
    return !place.loose && !isClosed() && pageFor(place.at) === (isWide() ? right(i) : i);
  };
  function nameOf(at) {
    const n = at.match(/^name-(\d+)$/);
    if (n) return names[+n[1]].heading;
    if (at.startsWith("index")) return "the index";
    return {
      start: "the first page", "endpaper-front": "the first page", title: "the title page",
      epigraph: "the opening verse", note: "the preface",
      "dedication-parents": "“For My Parents”", "dedication-child": "“For My Child”"
    }[at] || "the last page";
  }

  /* ---------- the thread lying in its page ---------- */
  const paths = {
    // one soft curl near the top, then straight down beside the fold
    wide: "M0.4 -1C1.97 2.37 3.29 5.86 5.1 9.1C6.90 12.31 9.19 15.22 11.2 18.3C12.86 20.85 14.99 23.17 16.1 26C16.71 27.55 16.71 29.41 16.2 31C15.69 32.59 14.41 33.86 13.2 35C11.42 36.68 9.01 37.64 7.3 39.4C5.79 40.95 4.54 42.81 3.7 44.8C2.88 46.75 2.53 48.89 2.4 51C2.06 56.32 2.29 61.67 2.3 67C2.32 78.00 2.44 89.00 2.5 100C2.57 113.17 2.63 126.33 2.7 139.5",
    narrow: "M1.2 -1C1.5 24 6.4 40 6 70S5.5 112 5.5 139.5"
  };
  const rule = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const measure = d => { rule.setAttribute("d", d); return rule.getTotalLength(); };
  const pathFor = () => (isWide() ? paths.wide : paths.narrow);
  const clearThread = () => getPages().forEach(p => p.querySelectorAll(".thread").forEach(t => t.remove()));
  function layThread(at) {
    clearThread();
    const d = pathFor();
    getPages()[pageFor(at)].querySelector(".page__inner").insertAdjacentHTML("beforeend", `
      <svg class="thread${isHere() ? " is-here" : ""}" viewBox="0 0 100 138.2" aria-hidden="true">
        <path d="${d}" stroke="#a8884c"/><path d="${d}" stroke="#efdcb3" stroke-dasharray=".3 .48"/>
        <path class="thread__grab" d="${d}"/>
      </svg>`);
  }
  // On one-page screens the turning page is a copy. A page turning back into view brings its thread
  // with it; one turning away leaves the thread behind, as there is only ever one.
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
    if (n.classList?.contains("page") && !getPages().includes(n)) n.querySelectorAll(".thread").forEach(t => {
      if (t.classList.contains("is-here")) t.remove(); else t.classList.add("is-here");
    });
  }))).observe(wrapEl, { childList: true, subtree: true });
  const threads = () => getPages().map(p => p.querySelector(".thread")).filter(Boolean);
  const lifted = on => threads().forEach(t => t.classList.toggle("is-lifted", on));
  // The same resting line, on the page now open, measured on the screen: top of the spine first.
  // In the left half it is mirrored, from the same fixed top.
  function restingLine() {
    const s = sheet(), full = measure(pathFor()), h = half();
    return Array.from({ length: 121 }, (_, k) => {
      const q = rule.getPointAtLength(full * k / 120);
      return onSheet({ ...s, side: 1 }, h * q.x + (s.side - h) * .5 * (1 - k / 120), q.y);
    });
  }
  function atRest() {
    const joint = homeJoint();
    return { rope: even([joint, ...restingLine().reverse()]), tail: { x: joint.x, y: joint.y + BODY * scale() } };
  }
  // A shape kept in page units, so it stays where it was on the page when the page changes size.
  function toPage(q) { const s = sheet(); return { x: (q.x - s.x) * 100 / s.w, y: (q.y - s.y) * 100 / s.w }; }
  function fromPage(q) { const s = sheet(); return { x: s.x + q.x * s.w / 100, y: s.y + q.y * s.w / 100 }; }
  const keep = () => ({ rope: rope.map(toPage), tail: toPage(tail) });
  // Lay the links out again from the fixed top, each one exactly as long as it should be.
  function laid(pts, end) {
    const link = long / LINKS, out = [top()];
    for (let i = LINKS; i > 0; i--) out.push(ahead(out[out.length - 1], angle(pts[i], pts[i - 1]), link));
    out.reverse();
    return { rope: out, tail: ahead(out[0], angle(pts[0], end), BODY * scale()) };
  }

  // A cord has no corners: ease each link's direction towards its neighbours', then bend the
  // whole line very slightly so its end is where it was. The links never change length.
  function smooth(pts) {
    const link = long / LINKS, a = top(), end = pts[0];
    for (let n = 0; n < 6; n++) pts = pts.map((p, i) => (i && i < LINKS ? mix(p, mix(pts[i - 1], pts[i + 1], .5), .6) : p));
    let h = [];                                                // directions, from the spine down
    for (let i = LINKS; i > 0; i--) {
      const t = angle(pts[i], pts[i - 1]);
      h.push(h.length ? h[h.length - 1] + turn(h[h.length - 1], t) : t);
    }
    for (let n = 0; n < 8; n++) h = h.map((t, i) => ((h[i - 1] ?? t) + 2 * t + (h[i + 1] ?? t)) / 4);
    for (let n = 0; n < 8; n++) {
      let x = a.x, y = a.y;
      h.forEach(t => { x += Math.cos(t) * link; y += Math.sin(t) * link; });
      const ex = end.x - x, ey = end.y - y;
      if (Math.hypot(ex, ey) < .02) break;
      let xx = link * link * .05, xy = 0, yy = xx;
      h.forEach(t => { const u = -Math.sin(t) * link, v = Math.cos(t) * link; xx += u * u; xy += u * v; yy += v * v; });
      const det = xx * yy - xy * xy, p = (yy * ex - xy * ey) / det, q = (xx * ey - xy * ex) / det;
      h = h.map(t => t + clamp(-Math.sin(t) * link * p + Math.cos(t) * link * q, -.2, .2));
    }
    const out = [a];
    h.forEach(t => out.push(ahead(out[out.length - 1], t, link)));
    return out.reverse();
  }

  /* ---------- drawing it off the page ---------- */
  function line(pts) {                                         // from the spine down, like the one in the page
    let d = `M${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const m = mix(pts[i], pts[i + 1], .5);
      d += `Q${pts[i].x} ${pts[i].y} ${m.x} ${m.y}`;
    }
    const end = pts[pts.length - 1], unit = sheet().w / 100;
    d += `L${end.x} ${end.y}`;
    cords.forEach(c => { c.setAttribute("d", d); if (c !== grab) c.style.strokeWidth = .55 * unit; });
    cords[1].style.strokeDasharray = `${.3 * unit} ${.48 * unit}`;
  }
  function draw() {
    const s = scale(), j = rope[0], tilt = angle(j, tail) * 180 / Math.PI - 90;
    line([...rope.slice(1).reverse(), j, towards(j, tail, 4 * s)]);      // it ends inside the bead
    body.setAttribute("transform", `translate(${j.x} ${j.y}) rotate(${tilt}) scale(${s}) translate(-15 0)`);
    // the button is only the place to take hold; the tassel you see is drawn with its thread
    free.style.width = `${30 * s}px`;
    free.style.height = `${76 * s}px`;
    free.style.transform = `translate(${j.x - 15 * s}px, ${j.y}px) rotate(${tilt}deg)`;
  }
  // "book": lying in its page. "loose": out, and can be picked up. "moving": on its way.
  function show(how) {
    hang();
    free.hidden = how !== "loose";
    layer.style.clipPath = "";
    layer.classList.toggle("is-on", how !== "book");
    layer.classList.toggle("is-loose", how === "loose");
    layer.classList.toggle("is-whole", how !== "book");
    home.classList.toggle("is-away", how !== "book");
  }

  /* ---------- how it moves ---------- */
  // Planck.js works in metres: one link is half a metre. The hand is a body of its own that
  // goes exactly where the finger goes; the link or tassel it took hold of hangs from it.
  const GRAVITY = 2100;                                        // px/s2 while held; none once laid down
  let sim = null, frame = 0;
  const stopMoving = () => { cancelAnimationFrame(frame); frame = 0; sim = null; };
  function build(d) {
    const { World, Vec2, RevoluteJoint, WeldJoint, RopeJoint } = window.planck;
    const link = long / LINKS, m = link * 2, s = scale(), b = BODY * s, V = q => new Vec2(q.x / m, q.y / m);
    const world = new World({ gravity: new Vec2(0, GRAVITY / m), allowSleep: false });
    const put = (type, p, a = 0) => world.createBody({ type, position: V(p), angle: a, linearDamping: 3.5, angularDamping: 5 });
    const spine = put("static", rope[LINKS]), links = [];
    for (let i = LINKS; i > 0; i--) {                          // from the spine down
      const p = rope[i], q = rope[i - 1], el = put("dynamic", p, angle(p, q));
      el.setMassData({ mass: .14, center: new Vec2(.25, 0), I: .14 * .3 });
      const prev = links[links.length - 1];
      world.createJoint(prev ? new WeldJoint({ frequencyHz: 7, dampingRatio: 1, referenceAngle: turn(prev.getAngle(), el.getAngle()) * .35 }, prev, el, V(p))
        : new RevoluteJoint({}, spine, el, V(p)));
      links.push(el);
    }
    const tassel = put("dynamic", rope[0], angle(rope[0], tail)), low = b * .95 / m;
    tassel.setMassData({ mass: 8, center: new Vec2(low, 0), I: 8 * low * low * 1.2 });
    tassel.setAngularDamping(18);
    tassel.setGravityScale(3);                                 // quick to hang straight
    world.createJoint(new RevoluteJoint({}, links[LINKS - 1], tassel, V(rope[0])));
    world.createJoint(new RopeJoint({ maxLength: long * .998 / m, localAnchorA: new Vec2(0, 0), localAnchorB: new Vec2(0, 0) }, spine, tassel));
    const hand = put("kinematic", d.spot);
    const held = d.by === "cord" ? links[LINKS - d.k] ?? tassel : tassel;
    world.createJoint(new RevoluteJoint({}, hand, held, V(d.spot)));
    const reach = d.by === "cord" ? long * (1 - d.k / LINKS) * .985 : long * .985 + d.grip;
    sim = { world, m, links, tassel, hand, reach, edge: d.under, to: { ...d.spot }, clock: performance.now(), still: 0, rest: 0 };
    if (d.under === "b" && isWide()) wallOff(d.by === "cord" ? 0 : d.grip);
  }
  // Hanging out of the foot of the book, it keeps to its half: a wall stands along the middle.
  function wallOff(grip) {
    const { Vec2, Box, Polygon, RevoluteJoint } = window.planck, { world, m, links, tassel } = sim;
    const h = half(), x = sheet().x, foot = covered().b, s = scale(), u = s / m, LINK = 2, TASSEL = 4;
    const solid = (body, shape, is, meets) => body.createFixture({ shape, density: 0, friction: 0, restitution: 0, filterCategoryBits: is, filterMaskBits: meets });
    // Below the book it stops the thread too, which may cross under the pages.
    [[foot, LINK], [foot - 500, TASSEL]].forEach(([y, stops]) =>
      solid(world.createBody({ type: "static", position: new Vec2((x - h * 300) / m, (y + 500) / m) }), new Box(300 / m, 500 / m), 1, stops));
    links.forEach(q => solid(q, new Box(.25, u, new Vec2(.25, 0)), LINK, 1));
    solid(tassel, new Polygon([[0, -7.5], [74, -11], [74, 11], [0, 7.5]].map(([x, y]) => new Vec2(x * u, y * u))), TASSEL, 1);
    // The tassel swings up to level and no further, or it could come to rest leaning on the wall, end up.
    // This goes where its top goes, and never turns.
    const level = world.createBody({ type: "dynamic", position: tassel.getPosition(), fixedRotation: true, linearDamping: 3.5 });
    level.setMassData({ mass: .14, center: new Vec2(0, 0), I: 0 });
    const tilt = turn(Math.PI / 2, tassel.getAngle());
    world.createJoint(new RevoluteJoint({ enableLimit: true, lowerAngle: Math.min(-1.6 - tilt, 0), upperAngle: Math.max(1.6 - tilt, 0) }, level, tassel, tassel.getPosition()));
    sim.middle = { h, x: x + h * (Math.hypot(grip, 8 * s) + 4 * s) };      // how near the hand can come: what it holds has room to turn
  }
  // As far as the thread lets it go, and never off the screen.
  function reachable(p) {
    if (sim.edge) return alongside(p);
    const a = top(), pad = sim.pad ?? 12, q = { x: clamp(p.x, pad, innerWidth - pad), y: clamp(p.y, 8, innerHeight - 12) };
    return dist(a, q) > sim.reach ? towards(a, q, sim.reach) : q;
  }
  // While its own pages are covered, only the end outside the book can be moved about: it stays
  // on the side where it hangs out, and the thread stays under the pages.
  function alongside(p) {
    const a = top(), c = covered(), far = sim.reach * .995, side = sim.edge !== "b";
    let x = clamp(p.x, 12, innerWidth - 12), y = clamp(p.y, 8, innerHeight - 12);
    if (side) {
      x = sim.edge === "l" ? Math.max(Math.min(x, c.l - 10), a.x - far) : Math.min(Math.max(x, c.r + 10), a.x + far);
      const most = Math.sqrt(Math.max(0, far ** 2 - (x - a.x) ** 2));
      y = clamp(y, a.y - most, a.y + most);
    } else {
      y = Math.min(Math.max(y, c.b + 22 * scale()), a.y + far);
      const most = Math.sqrt(Math.max(0, far ** 2 - (y - a.y) ** 2));
      x = clamp(x, a.x - most, a.x + most);
      if (sim.middle) x = sim.middle.h < 0 ? Math.min(x, sim.middle.x) : Math.max(x, sim.middle.x);
    }
    return { x, y };
  }
  function wake() {
    if (!sim) return;
    sim.still = 0;
    if (frame) return;
    sim.clock = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (!sim) return;
    const { world, m, hand, links, tassel } = sim, dt = clamp((now - sim.clock) / 1000, .004, .034), h = hand.getPosition();
    sim.clock = now;
    const goal = reachable(sim.to), dx = goal.x / m - h.x, dy = goal.y / m - h.y;
    const steps = clamp(Math.ceil(Math.hypot(dx, dy) / .35), Math.ceil(dt / .0045), 16);
    hand.setLinearVelocity({ x: dx / dt, y: dy / dt });
    // Once the hand is still, or has let go, the cord settles and then lies quite still.
    sim.rest += dt;
    const f = clamp((sim.rest - .4) / .4, 0, 1);
    world.setGravity({ x: 0, y: GRAVITY / m * (1 - f) });
    [...links, tassel].forEach(q => { q.setLinearDamping(3.5 + 30 * f + 9 * (sim.calm ?? 0)); q.setAngularDamping((q === tassel ? 18 : 5) + 30 * f); });
    for (let i = 0; i < steps; i++) world.step(dt / steps, 14, 8);
    const was = [rope[0], rope[LINKS >> 2], rope[LINKS >> 1], rope[LINKS * 3 >> 2], tail];
    const at = q => ({ x: q.x * m, y: q.y * m });
    const pts = [at(tassel.getPosition()), ...links.map(q => at(q.getPosition())).reverse()];
    rope = smooth(pts);
    tail = ahead(rope[0], tassel.getAngle(), BODY * scale());
    draw();
    if (sim.edge) clipToOutside();
    const moved = Math.max(...[rope[0], rope[LINKS >> 2], rope[LINKS >> 1], rope[LINKS * 3 >> 2], tail].map((q, i) => dist(q, was[i])));
    sim.still = moved < .06 ? sim.still + 1 : 0;
    if (sim.laid) place.shape = keep();
    if (sim.rest > 1 || sim.still > 12) {
      if (!sim.laid) return;
      stopMoving();
      if (place.kept) { drawInto(openPages(pageFor(place.at))); follow(); }
      return;
    }
    frame = requestAnimationFrame(tick);
  }
  // Part of the way from one shape to another: each link turns from its old direction to its
  // new one, starting from the fixed top, so the length and the curve both hold.
  function between(from, to, e) {
    const pts = [{ ...to.rope[LINKS] }];
    let by = 0;
    for (let i = LINKS; i >= 0; i--) {
      const p = from.rope[i], q = i ? from.rope[i - 1] : from.tail, u = to.rope[i], v = i ? to.rope[i - 1] : to.tail;
      const h = angle(p, q), d = dist(p, q);
      by += turn(by, angle(u, v) - h);
      pts.push(ahead(pts[pts.length - 1], h + by * e, d + (dist(u, v) - d) * e));
    }
    const tail = pts.pop();
    return { rope: pts.reverse(), tail };
  }

  /* ---------- gliding back into the page ---------- */
  let glide = null;
  function endGlide() {
    if (!glide) return;
    const { to, done, id } = glide;
    cancelAnimationFrame(id);
    stopMoving();
    glide = null;
    ({ rope, tail } = to);
    draw(); done();
  }
  function glideTo(to, done) {
    stopMoving();
    glide = { to, done };
    if (calm.matches) return endGlide();
    const from = { rope, tail };
    const time = clamp(300 + dist(from.rope[0], to.rope[0]) * .6, 320, 680), t0 = performance.now();
    const next = now => {
      if (!glide) return;
      const t = clamp((now - t0) / time, 0, 1), e = t * t * (3 - 2 * t);
      if (t === 1 || flip.getState() !== "read") return endGlide();
      ({ rope, tail } = between(from, to, e));
      draw();
      glide.id = requestAnimationFrame(next);
    };
    glide.id = requestAnimationFrame(next);
  }

  /* ---------- a page turned over it ---------- */
  // As the page comes over, the ribbon slips into the fold. What lies on the pages is drawn in
  // the pages, so the turning page covers it; only what is outside the book is drawn over it.
  let tucking = null, undo = null;
  // The pages of an opening, each with how far its left edge is from the spine.
  function openPages(i = flip.getCurrentPageIndex()) {
    const p = getPages();
    if (!isWide()) return [[p[i], 0]];
    if (i === 0) return [[p[0], 0]];
    if (i === p.length - 1) return [[p[i], 100]];
    return [[p[right(i)], 0], [p[right(i) - 1], 100]];
  }
  // Draws the ribbon as it now lies into those pages; returns a way to draw it there again.
  function drawInto(sheets) {
    clearThread();
    sheets.forEach(([page]) => page.querySelector(".page__inner").insertAdjacentHTML("beforeend",
      `<svg class="thread is-here" viewBox="0 0 100 138.2" aria-hidden="true"><path stroke="#a8884c"/><path stroke="#efdcb3" stroke-dasharray=".3 .48"/><g><use href="#tasselBody" width="30" height="76"/></g></svg>`));
    const drawn = sheets.map(([page, off]) => [page.querySelector(".thread"), off]);
    const again = () => {
      const s = sheet(), u = s.w / 100, tilt = angle(rope[0], tail) * 180 / Math.PI - 90;
      drawn.forEach(([svg, off]) => {
        const on = q => `${((q.x - s.x) / u + off).toFixed(2)} ${((q.y - s.y) / u).toFixed(2)}`;
        const d = "M" + [...rope].reverse().map(on).join("L");
        svg.querySelectorAll(":scope > path").forEach(q => q.setAttribute("d", d));
        svg.querySelector("g").setAttribute("transform", `translate(${on(rope[0])}) rotate(${tilt}) scale(${scale() / u}) translate(-15 0)`);
      });
    };
    again();
    return again;
  }
  // What the book covers: both pages, or the one half of a closed book.
  function covered() {
    const s = sheet(), i = flip.getCurrentPageIndex(), shut = isWide() && isClosed() && flip.getState() === "read";
    return { l: isWide() && !(shut && i === 0) ? s.x - s.w : s.x, r: shut && i ? s.x : s.x + s.w, t: s.y, b: s.y + s.h };
  }
  const inside = (q, c = covered()) => q.x > c.l && q.x < c.r && q.y > c.t && q.y < c.b;
  // Over the book, show only what is outside it.
  function clipToOutside({ l, r, t, b } = covered()) {
    layer.style.clipPath = `path(evenodd, "M0 0H${innerWidth}V${innerHeight}H0ZM${l} ${t}H${r}V${b}H${l}Z")`;
  }
  function endTuck() {
    if (!tucking) return;
    cancelAnimationFrame(tucking.id);
    tucking = null;
    layThread(place.at);
    show("book");
  }
  function tuck(seen = true) {                                 // seen: it starts from the pages now open
    endGlide(); endStir(); stopMoving(); cancelAnimationFrame(keeping);
    undo = seen ? { place, page: flip.getCurrentPageIndex(), shape: keep() } : null;
    const from = { rope, tail }, t0 = performance.now();
    place = { at: place.at };
    const again = seen ? drawInto(openPages()) : clearThread;
    show("moving");
    tucking = {};
    const next = now => {
      if (!tucking) return;
      const t = clamp((now - t0) / 480, 0, 1), e = t * t * (3 - 2 * t);
      if (t === 1) return endTuck();
      ({ rope, tail } = between(from, atRest(), e));
      draw(); again(); clipToOutside();
      tucking.id = requestAnimationFrame(next);
    };
    if (calm.matches) endTuck(); else next(t0);
  }

  /* ---------- a page turned onto it ---------- */
  // It stays exactly where it lies: drawn in its own pages, for the others to cover, and over
  // the book only where it hangs outside.
  let keeping = 0;
  const opening = () => { const i = flip.getCurrentPageIndex(); return isWide() ? right(i) : i; };
  function keepIn() {
    endGlide(); endStir(); stopMoving();
    if (!place.kept) place = { ...place, shape: keep(), kept: { left: isWide() && mix(rope[0], tail, .5).x < sheet().x } };
    drawInto(openPages(pageFor(place.at)));
    show("loose");
    follow();
  }
  function follow() {                                          // the book slides sideways as it opens and closes
    cancelAnimationFrame(keeping);
    if (!place.kept || drag?.moved || glide) return;
    rope = place.shape.rope.map(fromPage); tail = fromPage(place.shape.tail);
    draw(); clipToOutside();
    // any part of the tassel that shows can be taken hold of
    const c = covered();
    free.hidden = [rope[0], tail, mix(rope[0], tail, 76 / BODY)].every(q => inside(q, c));
    if (flip.getState() !== "read" || shift.getAnimations().length) keeping = requestAnimationFrame(follow);
  }
  // Its own pages are open again, or the page it lay on has been turned after all.
  function arrive() {
    if (!place.kept || drag) return;
    const now = opening(), its = pageFor(place.at);
    if (now === its) {
      cancelAnimationFrame(keeping);
      place = { at: place.at, loose: true, shape: place.shape };
      clearThread(); show("loose");
    } else if (place.kept.left ? now < its : now > its) tuck(false);
  }
  function turnOver() {
    if (!place.loose || drag || tucking || flip.getState() === "read") return;
    if (place.kept) {
      if (sim) { stopMoving(); drawInto(openPages(pageFor(place.at))); }
      return follow();
    }
    const way = flip.getFlipController().getCalculation()?.getDirection(), left = isWide() && mix(rope[0], tail, .5).x < sheet().x;
    if (!isClosed() && way === (left ? 0 : 1)) keepIn(); else tuck();      // 0: a page from the right; 1: one from the left
  }
  // Back to how it lies in its place, whichever way that is.
  function lay() {
    if (place.kept) keepIn();
    else if (place.loose) show("loose");
    else { layThread(place.at); show("book"); }
    label();
  }
  // A page lifted and let fall back again: the ribbon goes back to where it was.
  function untuck() {
    const { place: was, page, shape } = undo;
    undo = null;
    if (page !== flip.getCurrentPageIndex() || drag) return;
    ({ rope, tail } = atRest());
    draw(); clearThread(); show("moving");
    place = was;
    glideTo(laid(shape.rope.map(fromPage), fromPage(shape.tail)), lay);
  }

  /* ---------- while pages turn ---------- */
  // The thread is simply there, on the page being uncovered or on the one coming down. It lies
  // by the fold, so on a page turning back it comes into view last, as the page lands.
  let watching = 0;
  function watch() {
    cancelAnimationFrame(watching);
    hang();
    if (flip.getState() === "read") { endTuck(); if (undo) untuck(); arrive(); nudge(); return label(); }
    const c = flip.getFlipController();
    threads().forEach(t => {
      const page = t.closest(".page");
      if (!drag && !glide && [c.bottomPage, c.flippingPage].some(p => p?.getElement() === page)) t.classList.add("is-here");
    });
    watching = requestAnimationFrame(watch);
  }
  flip.on("changeState", e => { if (e.data === "flipping" || e.data === "user_fold") queueMicrotask(turnOver); });
  flip.on("changeState", () => queueMicrotask(watch));         // it announces a state just before entering it

  /* ---------- words ---------- */
  const say = text => { note.textContent = text; };           // read out by screen readers; nothing is shown
  // The bookmark belongs to the open page, whether it lies in the fold or loose upon it.
  // Only from the first Name on: not the covers, the pages before the index, or the index itself.
  const canMark = () => !isClosed() && opening() > getKeys().findLastIndex(k => k.startsWith("index"));
  const isMarked = () => !isClosed() && pageFor(place.at) === opening();
  const hasPlace = () => saved && place.at !== "start";
  // Before the first Name there is nothing to mark. The button in the dock leads to the bookmark
  // kept, or else only says there is none: a small note above it, until the next press or page
  // turn, or for five seconds.
  const tip = $("markTip");
  let fading, saidOn;
  function quiet() { clearTimeout(fading); tip.classList.remove("is-on"); }
  function sayNone() {
    quiet(); say(""); saidOn = opening();
    tip.classList.add("is-on");
    requestAnimationFrame(() => say(tip.textContent));
    fading = setTimeout(quiet, 5000);
  }
  addEventListener("pointerdown", e => { if (!button.contains(e.target)) quiet(); }, true);
  function label() {
    const before = !canMark() && !isClosed(), none = before && !hasPlace(), away = before && !none && !isMarked();
    const on = away || (isMarked() && !none), go = `Go to your bookmark, at ${nameOf(place.at)}`;
    if (!none || opening() !== saidOn) quiet();
    button.classList.toggle("is-here", on);
    button.disabled = isClosed();
    button.setAttribute("aria-disabled", none);                // it still looks out of use, but says why
    const its = pageFor(place.at);
    getPages().forEach((p, i) => {                             // the tassel drawn at the foot of each page
      const b = p.querySelector(".keep");
      if (!b || b.classList.contains("is-here") === (i === its)) return;
      b.classList.toggle("is-here", i === its);
      b.setAttribute("aria-label", i === its ? "Bookmark: on this page" : "Bookmark this page");
    });
    button.setAttribute("aria-label", away ? go : on ? "Bookmark: on this page" : "Bookmark this page");
    button.title = none ? "" : away ? go : on ? "Your bookmark is here" : "Bookmark this page (B)";
    if (flip.getState() === "read" && !place.loose) { threads().forEach(t => t.classList.toggle("is-here", isHere())); }
    home.setAttribute("aria-label", isHere()
      ? "Bookmark, on this page. Drag it to move it."
      : `Bookmark, at ${nameOf(place.at)}. Press to go there. Press B to bring it to this page.`);
    free.setAttribute("aria-label", place.kept
      ? `Bookmark, at ${nameOf(place.at)}. Press to go there. Press B to bring it to this page.`
      : "Bookmark, on this page. Press to lay it in the fold, or drag it.");
  }

  /* ---------- putting it in, taking it out ---------- */
  function save() {
    saved = true; swaying?.cancel();
    try { localStorage.setItem(STORE, JSON.stringify({ at: place.at })); } catch {}
  }
  function putIn(at, message = true) {
    place = { at };
    layThread(at);
    lifted(true);
    show("moving");
    label(); save();
    glideTo(atRest(), () => { lifted(false); show("book"); });
    if (message) say(`Your place is kept at ${nameOf(at)}.`);
  }
  // Brought from between other pages as a hand would do it. The thread is held part of the way
  // down and drawn out past the side of the book, then up over the top corner, so that all of it
  // is clear of the pages, with the tassel hanging outside. Then it is swept back and laid down.
  function carryTo(at) {
    const s = scale(), c = covered(), a = top(), fold = !place.loose;
    if (fold) lift();
    // Which side it comes out of: where it already hangs, or else the side its page is on now.
    // An earlier page lies on the left, a later one on the right. One page at a time: the open side.
    const x = rope[0].x, left = isWide() && (x < c.l || (x <= c.r && pageFor(place.at) < opening()));
    place = { at };
    layThread(at); lifted(true);
    show("moving"); clipToOutside();
    label(); save();
    const to = atRest();
    const done = () => {
      lifted(false); show("book");
      say(`Your place is kept at ${nameOf(at)}.`);
      stir(mix(homeJoint(), top(), .3), 5);
    };
    glide = { to, done };
    if (calm.matches || !window.planck) return endGlide();
    // The highest point: outside the corner, and above it. The thread is held where it just reaches that far.
    const peak = { x: left ? Math.max(c.l - 40 * s, 8) : Math.min(c.r + 40 * s, innerWidth - 8), y: Math.max(12, Math.min(c.t, a.y) - 48 * s) };
    const k = clamp(Math.floor(LINKS * (1 - dist(a, peak) / (long * .998))), 4, LINKS - 8);
    build({ by: "cord", k, spot: rope[k], grip: 0 });
    sim.pad = 5;
    sim.reach = long * (1 - k / LINKS) * .999;
    const polar = p => { const t = angle(a, p); return { t: left && t < 0 ? t + 2 * Math.PI : t, d: dist(a, p) }; };
    const start = polar(rope[k]), out = polar(peak), end = polar(to.rope[k]);
    const pull = 1700, rest = 150, sweep = 2000, t0 = performance.now();
    const eased = t => t * t * t * (t * (6 * t - 15) + 10);    // gently up to speed, gently down
    const next = now => {
      if (!glide) return;
      if (flip.getState() !== "read") return endGlide();
      const e = eased(clamp((now - t0) / pull, 0, 1)), b = eased(clamp((now - t0 - pull - rest) / sweep, 0, 1));
      const t = b ? out.t + (end.t - out.t) * b : start.t + (out.t - start.t) * e;
      const d = b ? out.d + (end.d - out.d) * b : start.d + (sim.reach - start.d) * clamp(e * 4, 0, 1);
      const light = b ? .2 + .8 * b : 1 - .8 * clamp(e * 2, 0, 1);                  // drawn tight, it hardly sags; the rest hangs freely
      sim.links.forEach((q, i) => q.setGravityScale(i < LINKS - k ? light : 1));
      sim.to = { x: a.x + Math.cos(t) * d, y: a.y + Math.sin(t) * d };
      sim.rest = 0;
      sim.calm = clamp((b - .55) / .35, 0, 1);                 // laid down, not let swing past
      wake();
      if (b) layer.style.clipPath = ""; else clipToOutside();  // under the pages until it is clear of them; over them after
      if (now - t0 >= pull + rest + sweep) { glide = null; return glideTo(to, done); }
      glide.id = requestAnimationFrame(next);
    };
    glide.id = requestAnimationFrame(next);
  }
  // From lying in the book to being held: the same line in the same place.
  function lift() {
    ({ rope, tail } = atRest());
    long = span(rope);
    ({ rope, tail } = laid(rope, tail));
  }
  // A tap or a key press: go to the marked page, or lay the bookmark in the fold.
  function press(viaKeys) {
    if (flip.getState() !== "read") return;
    endGlide();
    if (place.loose && !place.kept) { if (viaKeys) { putIn(openingHere()); endGlide(); home.focus(); } }
    else if (isHere()) stir(homeJoint(), 9);                   // a click only stirs it: moving it needs a drag
    else flip.flip(pageFor(place.at), "top");
  }

  // Between other pages, the thread is held where it leaves the fold at the foot of the book.
  // Only the end below that point swings, following the hand, as far as the middle of the book.
  function swing(from) {
    const was = { rope: [...rope], tail }, foot = covered().b, k = Math.max(1, was.rope.findIndex(q => q.y <= foot));
    const a = was.rope[k - 1], b = was.rope[k], pin = mix(a, b, clamp((a.y - foot) / (a.y - b.y || 1), 0, 1));
    const arm = dist(pin, was.rope[0]) + drag.grip, mine = drag;
    const about = (q, c, t) => {
      const x = q.x - c.x, y = q.y - c.y;
      return { x: c.x + x * Math.cos(t) + y * Math.sin(t), y: c.y - x * Math.sin(t) + y * Math.cos(t) };
    };
    const s = scale(), h = isWide() ? half() : 0;
    const inward = Math.asin(clamp((Math.abs(pin.x - sheet().x) - 11 * s) / (dist(pin, was.rope[0]) + 76 * s), 0, .8));
    let now = 0, goal = 0, id = 0;
    const next = () => {
      id = 0;
      if (drag !== mine) return;
      now += (goal - now) * .3;
      if (Math.abs(goal - now) < .002) now = goal;
      rope = was.rope.map((q, i) => (i < k ? about(q, pin, now) : q));
      const hang = about(was.tail, was.rope[0], now * .7);     // the tassel itself hangs a little straighter
      tail = { x: rope[0].x + hang.x - was.rope[0].x, y: rope[0].y + hang.y - was.rope[0].y };
      draw(); clipToOutside();
      if (now !== goal) id = requestAnimationFrame(next);
    };
    return x => {
      goal = Math.asin(clamp((x - from) / arm, -.8, .8));
      if (h) goal = h < 0 ? Math.min(goal, inward) : Math.max(goal, -inward);
      id ||= requestAnimationFrame(next);
    };
  }

  /* ---------- taking hold of it ---------- */
  function start(e, by) {
    if (e.button || drag || glide || tucking || flip.getState() !== "read") return;
    e.preventDefault();                                        // keeps the page corners from reacting
    endStir();
    const p = { x: e.clientX, y: e.clientY }, s = scale();
    if (!window.planck) return;
    stopMoving();
    if (!place.loose) lift();
    drag = { id: e.pointerId, from: p, by, moved: false, was: { place, shape: keep() } };
    if (!place.loose && !isHere()) drag.under = "fold";        // between other pages
    if (place.kept) {                                          // its pages are covered: which side does it hang out of?
      const c = covered(), q = mix(rope[0], tail, .5);
      drag.under = [["l", c.l - q.x], ["r", q.x - c.r], ["b", q.y - c.b]].sort((m, n) => n[1] - m[1])[0][0];
    }
    home.classList.add("is-held");                            // no idle swaying in the hand
    // keep hold of the very spot that was touched, so nothing jumps
    let spot;
    if (by === "cord") {
      let k = 0;
      rope.forEach((q, i) => { if (dist(q, p) < dist(rope[k], p)) k = i; });
      drag.k = clamp(k, 1, LINKS - 3);
      spot = rope[drag.k];
    } else {
      const down = angle(rope[0], tail), along = (p.x - rope[0].x) * Math.cos(down) + (p.y - rope[0].y) * Math.sin(down);
      drag.grip = clamp(along, 6 * s, 20 * s);
      spot = ahead(rope[0], down, drag.grip);
    }
    drag.spot = { ...spot };
    drag.off = { x: p.x - spot.x, y: p.y - spot.y };
    try { document.documentElement.setPointerCapture(e.pointerId); } catch {}
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const p = { x: e.clientX, y: e.clientY };
    if (!drag.moved) {
      if (dist(p, drag.from) < 6) return;
      drag.moved = true;
      document.documentElement.classList.add("is-marking");
      if (drag.under === "fold") drag.swing = swing(drag.from.x); else build(drag);
      draw();
      if (!drag.under) clearThread();
      show("loose");
      if (drag.under) clipToOutside();
    }
    if (drag.swing) return drag.swing(p.x);
    sim.rest = 0;
    sim.to = { x: p.x - drag.off.x, y: p.y - drag.off.y };
    wake();
  }
  function end(e) {
    if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.id)) return;
    const d = drag, dropped = e.type === "pointerup";
    drag = null;
    home.classList.remove("is-held");
    document.documentElement.classList.remove("is-marking");
    if (!d.moved) {
      if (!dropped) return;
      if (d.by === "cord" && !place.loose) return stir(d.from, 9);
      return press(false);
    }
    if (!dropped || d.under === "fold" || flip.getState() !== "read") {     // given up, or in the fold: back to where it was
      place = d.was.place;
      if (!d.under) show("moving");                            // under the pages, the thread stays unseen
      return glideTo(laid(d.was.shape.rope.map(fromPage), fromPage(d.was.shape.tail)), lay);
    }
    if (d.under) {                                             // still in its own page; only the end outside has moved
      place = { at: place.at, loose: true, shape: keep(), kept: place.kept };
      drawInto(openPages(pageFor(place.at)));
      sim.laid = true; wake();
      return label();
    }
    const at = openingHere(), marked = d.was.place.at;
    place = { at, loose: true, shape: keep() };                // it stays where it was let go
    sim.laid = true; wake();
    label(); save();
    if (at !== marked) say(`Your place is kept at ${nameOf(at)}.`);
  }
  home.addEventListener("pointerdown", e => start(e, "tassel"));
  free.addEventListener("pointerdown", e => start(e, "tassel"));
  grab.addEventListener("pointerdown", e => start(e, "cord"));
  [home, free].forEach(el => el.addEventListener("click", e => { if (e.detail === 0) press(true); }));     // Enter or Space
  addEventListener("pointermove", move);
  addEventListener("pointerup", end);
  addEventListener("pointercancel", end);
  addEventListener("keydown", e => {
    if (e.key === "Escape" && drag) end({ type: "cancel" });
    if (e.key.toLowerCase() !== "b" || e.metaKey || e.ctrlKey || e.altKey || isMarked()) return;
    bring();
  });
  // Brings it to the open page: the tassel at the page's top corner, the button in the dock, or B.
  function bring() {
    if (drag || tucking || !canMark() || flip.getState() !== "read") return;
    endGlide(); endStir(); hear();
    if (isMarked()) { say("Your bookmark is already here."); if (isHere()) stir(homeJoint(), 9); }
    else carryTo(openingHere());
    swayPressed(getPages()[opening()]?.querySelector(".keep svg"));
  }
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-disabled") === "true") sayNone();
    else if (canMark()) bring();
    else if (!drag && !tucking) press(false);                  // to the page it marks
  });
  wrapEl.addEventListener("click", e => { if (e.target.closest(".keep")) bring(); });
  // The little tassel at the page's top corner, when the page is bookmarked: to the left, to the right, and still.
  let pressed;
  function swayPressed(icon) {
    if (!icon || calm.matches) return;
    const from = getComputedStyle(icon).transform, at = (offset, transform) => ({ offset, transform, easing: "ease-in-out" });
    pressed?.cancel();
    pressed = icon.animate([at(0, from), at(.22, "rotate(16deg)"), at(.58, "rotate(-16deg)"), at(.82, "rotate(6deg)"), at(1, "none")], 1400);
  }
  // The thread in the page: caught here first, so the page beneath doesn't turn.
  const onThread = e => e.target.closest?.(".thread__grab");
  wrapEl.addEventListener("pointerdown", e => { if (onThread(e)) start(e, "cord"); }, true);
  wrapEl.addEventListener("mousedown", e => { if (onThread(e)) e.stopPropagation(); }, true);
  // On touch screens, also keep the browser from taking the pull for a scroll.
  wrapEl.addEventListener("touchstart", e => { if (onThread(e)) { e.stopPropagation(); e.preventDefault(); } }, { capture: true, passive: false });
  grab.addEventListener("touchstart", e => e.preventDefault(), { passive: false });

  /* ---------- it stirs a little when brushed or tapped ---------- */
  let stirring = 0;
  function endStir() {
    if (!stirring) return;
    cancelAnimationFrame(stirring); stirring = 0;
    lifted(false);
    if (!place.loose) layer.classList.remove("is-on");
  }
  function stir(p, by) {
    const t = threads()[0];
    if (calm.matches || stirring || drag || glide || !t || !isHere() || flip.getState() !== "read") return;
    const pts = restingLine(), t0 = performance.now(), n = pts.length - 1;
    let k = 0;
    pts.forEach((q, i) => { if (dist(q, p) < dist(pts[k], p)) k = i; });
    k = clamp(k, 12, n - 12);
    const next = now => {
      const s = Math.max(0, now - t0) / 1000;
      if (s > .9 || flip.getState() !== "read" || !t.isConnected) return endStir();
      const w = by * Math.exp(-5 * s) * Math.sin(20 * s);
      line(pts.map((q, i) => ({ x: q.x + w * Math.sin(Math.PI / 2 * (i <= k ? i / k : (n - i) / (n - k))) ** 1.6, y: q.y })));
      lifted(true); layer.classList.add("is-on");
      stirring = requestAnimationFrame(next);
    };
    stirring = requestAnimationFrame(next);
  }
  wrapEl.addEventListener("pointerover", e => {
    if (onThread(e) && e.pointerType === "mouse" && !e.buttons) stir({ x: e.clientX, y: e.clientY }, e.movementX < 0 ? -7 : 7);
  });

  /* ---------- the first Name a reader lands on ---------- */
  // The little tassel at the page's top corner sways left and right twice, to show that it can be pressed.
  // It turns to gold meanwhile, and a glint runs across it each time. It waits until the page has been still for a
  // moment. Only ever once, and not for a reader who has kept a bookmark.
  const NUDGED = "beautiful-names-nudged";
  let nudged = false, settling, swaying;
  try { nudged = !!localStorage.getItem(NUDGED); } catch {}
  function nudge() {
    clearTimeout(settling);
    if (nudged || saved || calm.matches) return;
    const here = opening();
    settling = setTimeout(() => {
      const icon = getPages()[opening()]?.querySelector(".keep svg");
      if (nudged || saved || !icon || opening() !== here || flip.getState() !== "read" || document.hidden) return;
      if (isClosed() || !openingHere().startsWith("name-")) return;
      nudged = true;
      try { localStorage.setItem(NUDGED, "1"); } catch {}
      const all = 3080, at = (ms, turn, gold) => ({
        offset: ms / all, transform: `rotate(${turn}deg)`, fillOpacity: gold, easing: "ease-in-out",
        filter: `drop-shadow(0 0 ${3 * gold}px rgba(214, 170, 80, ${.9 * gold}))`
      });
      // to the left, to the right, the same again, and still
      swaying = icon.animate([at(0, 0, 0), at(420, 16, 1), at(1085, -16, 1), at(1750, 16, 1), at(2415, -16, 1), at(2835, 0, 1), at(all, 0, 0)], all);
      const glint = () => {                                    // the gold's bright band, from one side to the other
        if (swaying.playState !== "running") return;
        const t = swaying.currentTime - 280;
        $("tasselShine").setAttribute("gradientTransform", `translate(${20 * clamp((t < 1330 ? t : t - 1330) / 1050, 0, 1) - 10})`);
        requestAnimationFrame(glint);
      };
      glint();
    }, 700);
  }

  /* ---------- start, and keep up with the book ---------- */
  function refresh() {
    endStir(); endGlide(); endTuck(); stopMoving();
    // The page size may just have changed: let the book land before measuring the thread.
    shift.getAnimations().forEach(m => m.finish());
    undo = null;
    if (place.loose) {
      long = span(atRest().rope);
      ({ rope, tail } = laid(place.shape.rope.map(fromPage), fromPage(place.shape.tail)));
      const { x, y } = rope[0];
      if (x < 8 || x > innerWidth - 8 || y < 0 || y > innerHeight - 8) place = { at: place.at };   // no room for it there now
      else if (place.kept?.left && !isWide()) place = { at: place.at };
      else if (place.kept) { keepIn(); arrive(); }
      else { draw(); clearThread(); show("loose"); }
    }
    if (!place.loose) { layThread(place.at); show("book"); }
    label();
  }
  try {
    const s = JSON.parse(localStorage.getItem(STORE));
    if (typeof s?.at === "string") { place = { at: s.at }; saved = true; }
  } catch {}
  refresh(); nudge();
  let resizeTimer;
  addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (drag) return;
      refresh();
    }, 120);
  });
  return {
    refresh, label, nameOf: key => nameOf(base(key)),
    savedAt: () => (hasPlace() ? place.at : null)      // the reader's kept place, if any
  };
};
