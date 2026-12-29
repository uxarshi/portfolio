/* "Pick for me!": the page turns to night and 99 stars fly out of the button with a sparkle, one for each Name. A light goes
   from star to star, slower and slower. Where it rests we fly in: the other stars rush past,
   and the light of that star opens like a ripple until it is the paper of its page.
   A tap or a key hurries it along. With reduced motion there is only the night, the words and one still star. */
window.createPick = ({ button, note, hear }) => {
  const WORDS = "Choosing a Name for you to reflect", COUNT = 99, FAR = 130;      // more stars wait further off, for the flight
  const SPREAD = 520, CHOSEN = 1300, LIGHT = 1700, FULL = 2200, END = 3300;        // ms: out in the sky; one is chosen; its light opens; all is light; all gone
  const HOPS = [430, 495, 570, 660, 765, 895, 1065, CHOSEN];                      // when the light moves on
  const CLEAR = 550;                                 // ms: the light thins away over the page
  const GOLD = "#ecd9ae", DEEP = "#bd9448", PAPER = "247, 242, 232", TAU = Math.PI * 2;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const sky = document.createElement("div");
  sky.className = "sky";
  sky.setAttribute("aria-hidden", "true");           // the note is read out instead
  sky.innerHTML = "<canvas></canvas><p>Choosing a <em>Name</em> for you to reflect</p>";
  document.body.append(sky);
  const canvas = sky.firstChild, ctx = canvas.getContext("2d");
  let hurry = null, next = 0;                        // hurry: set while the stars are out
  const busy = () => !!hurry && !sky.classList.contains("is-day");       // once the page shows, all is free again

  const clamp = x => Math.min(1, Math.max(0, x));
  const span = (t, from, to) => clamp((t - from) / (to - from));
  const out = x => 1 - (1 - clamp(x)) ** 3;
  const both = x => { x = clamp(x); return x * x * (3 - 2 * x); };

  // The star of the button's icon and a soft glow, drawn once and stamped from then on.
  const stamp = (size, draw) => { const c = document.createElement("canvas"); c.width = c.height = size; draw(c.getContext("2d"), size / 2); return c; };
  const pointed = colour => stamp(128, (g, m) => {
    const k = m * .145;
    g.translate(m, m); g.beginPath(); g.moveTo(0, -m);
    [[k, -k, m, 0], [k, k, 0, m], [-k, k, -m, 0], [-k, -k, 0, -m]].forEach(q => g.quadraticCurveTo(...q));
    g.fillStyle = colour; g.fill();
  });
  const star = pointed(GOLD), spark = pointed(DEEP);              // the sparks are seen on the paper too
  const glow = stamp(128, (g, m) => {
    const r = g.createRadialGradient(m, m, 0, m, m, m);
    r.addColorStop(0, "rgba(255, 240, 205, .85)"); r.addColorStop(.25, "rgba(236, 217, 174, .32)"); r.addColorStop(1, "rgba(236, 217, 174, 0)");
    g.fillStyle = r; g.fillRect(0, 0, 2 * m, 2 * m);
  });
  function put(what, x, y, r, alpha, turn = 0) {
    if (alpha <= .01 || r <= 0) return;
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.save(); ctx.translate(x, y); if (turn) ctx.rotate(turn);
    ctx.drawImage(what, -r, -r, 2 * r, 2 * r);
    ctx.restore();
  }

  // number: the star of the Name chosen, 1 to 99. open: puts its page in place, unseen, and says when it is there.
  function run(number, open) {
    if (busy()) return;
    cancelAnimationFrame(next);                      // the last sparks of the pick before
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    const R = Math.min(w * .42, h * .3, 250), cx = w / 2, cy = Math.min(h * .43, h - R - 130);
    const reach = Math.hypot(w / 2, Math.max(cy, h - cy));       // from the middle of the sky to its furthest corner
    const b = button.getBoundingClientRect(), icon = button.querySelector("svg").getBoundingClientRect();
    const from = { x: icon.width ? icon.left + icon.width / 2 : b.left + b.width / 2, y: b.top + b.height / 2 };
    canvas.width = w * dpr; canvas.height = h * dpr;
    sky.style.setProperty("--y", `${cy + R + 26}px`);
    sky.style.setProperty("--middle", `${cx}px ${cy}px`);

    // Set out like the seeds of a sunflower, with room in the middle for the one chosen.
    const chosen = Math.min(COUNT, Math.max(1, number || 1)) - 1;
    const stars = Array.from({ length: COUNT }, (_, i) => ({
      far: R * Math.sqrt(.09 + .91 * (i + .5) / COUNT), at: i * 2.39996, size: 4 + Math.random() * 4.5,
      wait: Math.random() * 180, beat: Math.random() * TAU, lit: 0
    }));
    const beyond = Array.from({ length: FAR }, (_, i) => ({ at: i * 2.39996 + 1, far: R * (.12 + Math.random() * .9), deep: .06 + Math.random() * .32, size: 2 + Math.random() * 4 }));
    const sparks = Array.from({ length: 34 }, (_, i) => ({ at: (i + Math.random()) / 34 * TAU, far: 50 + Math.random() * R * 1.05, size: 3.5 + Math.random() * 6 }));
    const lights = HOPS.map((t, i) => ({ t, star: i === HOPS.length - 1 ? chosen : (chosen + 1 + Math.floor(Math.random() * (COUNT - 1))) % COUNT }));

    let start, ahead = 0, opened = false, asked = false, there = false, late = 0;
    note.textContent = WORDS;
    hear("sparkle");
    sky.classList.remove("is-choosing", "is-day");
    sky.classList.add("is-on", "is-choosing");
    hurry = t => { if (t < CHOSEN) ahead += CHOSEN - t; };

    function frame(now) {
      start ??= now;
      let t = now - start + ahead - late;
      if (t > FULL && !there && late < 1500) { late += t - FULL; t = FULL; }     // the light waits for the page, though never for good
      hurry.at = t;
      if (t >= LIGHT && !opened) { opened = true; sky.classList.remove("is-choosing"); }
      if (t >= FULL && !asked) { asked = true; const go = () => { there = true; }; open().then(go, go); }
      if (t > FULL) sky.classList.add("is-day");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);
      if (calm.matches) still(t); else draw(t);
      if (t < END) { next = requestAnimationFrame(frame); return; }
      sky.classList.remove("is-on", "is-day");
      ctx.clearRect(0, 0, w, h);
      hurry = null;
    }

    // Reduced motion: a star that only comes and goes, and the same soft light.
    function still(t) {
      const seen = both(t / 300);
      if (t <= FULL) { put(glow, cx, cy, 70, .8 * seen); put(star, cx, cy, 30, seen); }
      paper(both(span(t, LIGHT, FULL)) * (1 - both(span(t, FULL, FULL + CLEAR))));
    }
    function paper(alpha) {
      if (alpha <= 0) return;
      ctx.globalAlpha = 1; ctx.fillStyle = `rgba(${PAPER}, ${alpha})`; ctx.fillRect(0, 0, w, h);
    }

    function draw(t) {
      if (t <= FULL) {
        const turned = both(span(t, CHOSEN, LIGHT));                // the chosen star comes to the middle
        const flight = span(t, CHOSEN + 60, FULL) ** 2;
        const zoom = Math.exp(2.9 * flight), grown = zoom ** .62;
        const light = lights.filter(l => t >= l.t).pop();
        if (light) stars[light.star].lit = t;
        const place = s => {
          const p = out((t - s.wait) / SPREAD), way = s.at + t * .00022 - (1 - p) * 1.5;
          return { p, x: from.x + (cx + Math.cos(way) * s.far - from.x) * p - cx, y: from.y + (cy + Math.sin(way) * s.far - from.y) * p - cy };
        };
        const goal = place(stars[chosen]), pan = { x: goal.x * turned, y: goal.y * turned };
        ctx.globalCompositeOperation = "lighter";
        if (flight > 0) beyond.forEach(s => {                      // from far off, right past us
          const z = s.deep * Math.exp(4.6 * flight), x = (Math.cos(s.at) * s.far - pan.x * .3) * z, y = (Math.sin(s.at) * s.far - pan.y * .3) * z;
          put(star, cx + x, cy + y, s.size * Math.min(4, .5 + z * .75), clamp(flight * 5) * .85);
        });
        stars.forEach((s, i) => {
          if (i === chosen && t >= CHOSEN) return;
          const { p, x, y } = place(s); if (p <= 0) return;
          const lit = s.lit ? Math.exp(-(t - s.lit) / 130) : 0, twinkle = .58 + .3 * Math.sin(t * .007 + s.beat);
          const px = cx + (x - pan.x) * zoom, py = cy + (y - pan.y) * zoom;
          if (lit > .03) put(glow, px, py, 34, lit);
          put(star, px, py, (s.size + lit * 11) * grown, twinkle * Math.min(1, p * 2) + lit + flight * .3);
        });
        if (t >= CHOSEN) {
          const x = cx + (goal.x - pan.x) * zoom, y = cy + (goal.y - pan.y) * zoom, swell = 1 + 1.6 * span(t, LIGHT, FULL);
          put(glow, x, y, (46 + 74 * turned) * swell, 1);
          put(star, x, y, (18 + 26 * turned) * swell, 1, turned * Math.PI / 2);
        }
        ctx.globalCompositeOperation = "source-over";
        ripple(t);
        if (t === FULL) paper(1);
        return;
      }
      const thin = both(span(t, FULL, FULL + CLEAR));
      paper(1 - thin);
      const f = span(t, FULL, END), fly = .35 + .65 * out(f);      // a few sparks settle over the page
      sparks.forEach((s, i) => put(spark, cx + Math.cos(s.at) * s.far * fly, cy + Math.sin(s.at) * s.far * fly + 60 * f * f, s.size * (1 - f * .5), Math.min(1, f * 9) * (1 - f) ** 1.3, f * (i % 2 ? 2 : -2)));
    }

    // The light opens from the star in a widening round, with rings running ahead of it as on still water.
    function ripple(t) {
      const u = span(t, LIGHT, FULL);
      if (u <= 0) return;
      const r = 12 + reach * 1.8 * u ** 1.8, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, `rgba(${PAPER}, 1)`); g.addColorStop(.56, `rgba(${PAPER}, 1)`); g.addColorStop(.7, "rgba(250, 236, 204, .8)"); g.addColorStop(.84, "rgba(238, 213, 160, .32)"); g.addColorStop(1, "rgba(226, 194, 132, 0)");
      [.0, .13, .27].forEach((after, i) => {
        const v = clamp((u - after * .6) / .75); if (v <= 0 || v >= 1) return;
        ctx.beginPath(); ctx.arc(cx, cy, 30 + reach * (1.05 - i * .16) * out(v) ** 1.1, 0, TAU);
        ctx.globalAlpha = (1 - v) ** 1.2 * (.6 - i * .14); ctx.lineWidth = 2.2 - i * .5; ctx.strokeStyle = "#f3e5c4"; ctx.stroke();
      });
      ctx.globalAlpha = Math.min(1, u * 5); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
    next = requestAnimationFrame(frame);
  }

  sky.addEventListener("pointerdown", () => hurry?.(hurry.at || 0));
  addEventListener("keydown", e => {                 // no key turns a page or closes the book meanwhile
    if (!busy() || e.metaKey || e.ctrlKey || e.altKey || e.key === "Tab" || e.key === "Shift") return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (!e.repeat) hurry(hurry.at || 0);
  }, true);
  return { run, busy };
};
