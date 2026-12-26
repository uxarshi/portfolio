/* The thread round the closed book, tied and untied as it would be by hand (close.js says when).
   It is a chain of small links that only gravity, its own length and a hand move, and the hand
   is never quite the same twice.
   Tying: the star is brought round from behind the book on the right and carried to the middle;
   the loop comes from the left to meet it and hooks on; the slack is drawn in.
   Untying: the tassel is tugged and the thread goes slack; the loop slips off the star; the star
   swings down by its weight and draws the rest round the back, until it all drops away.
   Lengths are hundredths of the cover's width (1cqw), as in the drawing; times are seconds. */
window.createRibbon = (tie, hear = () => {}) => {      // hear: plays the clasp (sound.js)
  const star = tie.querySelector(".tie__star"), tassel = tie.querySelector(".tie__tassel");
  const LINKS = 14, STEP = 1 / 240, GRAVITY = 430;
  const HANG = 14;                                    // from the star's middle to the weight of the tassel
  const MID = { x: 50, y: 56.7 };

  // Each side is two strands that meet at the star. The right side is drawn mirrored, so both
  // are worked out alike: from the edge of the book (first link) to the middle (last link).
  const sides = ["left", "right"].map(name => ({
    strands: [...tie.querySelectorAll(`.tie__cord--${name} .strand`)].map(g => {
      const paths = [...g.children], d = paths[0].getAttribute("d"), length = paths[0].getTotalLength();
      const drawn = Array.from({ length: LINKS + 1 }, (_, i) => { const { x, y } = paths[0].getPointAtLength(length * i / LINKS); return { x, y }; });
      return { paths, d, length, drawn, taut: Math.hypot(MID.x - drawn[0].x, MID.y - drawn[0].y) };
    })
  }));
  const [left, right] = sides;

  let run = 0;                                        // the movement now playing; a new one ends the last
  let turn = 0, turning = 0, sway = 0, swaying = 0;   // how the star is turned, and the tassel beneath it
  let was, felt;                                      // the star's last speed, and the pull the tassel feels

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const some = (lo, hi) => lo + Math.random() * (hi - lo);
  const push = (p, vx, vy) => { p.px = p.x - vx * STEP; p.py = p.y - vy * STEP; };
  const curve = (p, t) => {                           // a point on the way a hand takes
    const u = 1 - t, k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return { x: k.reduce((s, w, i) => s + w * p[i][0], 0), y: k.reduce((s, w, i) => s + w * p[i][1], 0) };
  };
  const place = (p, { x, y }) => { p.px = p.x; p.py = p.y; p.x = x; p.y = y; };

  /* ---------- the thread ---------- */
  // give: how easily a link is moved; 0 is held fast. at(strand, i): where each link starts.
  function lay(at) {
    sides.forEach(side => {
      const end = at(side.strands[0], LINKS, side);
      side.tip = { ...end, px: end.x, py: end.y, give: 0 };
      side.strands.forEach(s => {
        s.links = Array.from({ length: LINKS }, (_, i) => {
          const { x, y } = at(s, i, side);
          return { x, y, px: x, py: y, give: i ? 1 : 0 };
        });
        s.links.push(side.tip);
      });
    });
    was = { x: 0, y: 0 }; felt = { x: 0, y: 0 };
  }

  // One moment of the thread, with long(strand) as the length that is out on that side.
  function move(side, long) {
    const drag = Math.exp(-1.1 * STEP), fall = GRAVITY * STEP * STEP;
    new Set(side.strands.flatMap(s => s.links)).forEach(p => {
      if (!p.give) return;
      const x = p.x, y = p.y;
      p.x += (x - p.px) * drag; p.y += (y - p.py) * drag + fall;
      p.px = x; p.py = y;
    });
    side.strands.forEach(s => { s.out = long(s); s.rest = Math.max(.02, s.out / LINKS); });
    const pull = (a, b, length, share) => {
      const give = a.give + b.give, dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-6;
      if (!give) return;
      const k = (d - length) / d / give * share;
      a.x += dx * k * a.give; a.y += dy * k * a.give;
      b.x -= dx * k * b.give; b.y -= dy * k * b.give;
    };
    for (let n = 0; n < 18; n++) side.strands.forEach(({ links: p, rest }) => {
      for (let i = 0; i < LINKS; i++) pull(p[i], p[i + 1], rest, 1);
      if (n % 6) return;                              // thread does not fold sharply
      for (let i = 0; i < LINKS - 1; i++) {
        if (Math.hypot(p[i + 2].x - p[i].x, p[i + 2].y - p[i].y) < rest * 1.75) pull(p[i], p[i + 2], rest * 1.75, .12);
      }
    });
  }

  // The star turns towards the angle given; the tassel swings from it (the right side is mirrored).
  const along = () => {
    const q = right.strands.map(s => s.links[LINKS - 2]), bob = right.tip;
    return Math.atan2((q[0].y + q[1].y) / 2 - bob.y, bob.x - (q[0].x + q[1].x) / 2);
  };
  function swing(towards, calming = 2.2, most = 2.5) {
    const bob = right.tip, vx = -(bob.x - bob.px) / STEP, vy = (bob.y - bob.py) / STEP;
    const cap = v => clamp(v, -most * GRAVITY, most * GRAVITY);
    felt.x += (cap((vx - was.x) / STEP) - felt.x) * .12; felt.y += (cap((vy - was.y) / STEP) - felt.y) * .12;
    was = { x: vx, y: vy };
    turning += ((towards - turn) * 150 - turning * 13) * STEP; turn += turning * STEP;
    swaying += ((felt.x * Math.cos(sway) - (GRAVITY - felt.y) * Math.sin(sway)) / HANG - swaying * calming) * STEP;
    sway += swaying * STEP;
  }

  const smooth = p => {
    const n = v => v.toFixed(2);
    let d = `M${n(p[0].x)} ${n(p[0].y)}`;
    for (let i = 1; i < p.length - 1; i++) d += `Q${n(p[i].x)} ${n(p[i].y)} ${n((p[i].x + p[i + 1].x) / 2)} ${n((p[i].y + p[i + 1].y) / 2)}`;
    return `${d}L${n(p.at(-1).x)} ${n(p.at(-1).y)}`;
  };
  function draw(stretch = 1) {
    sides.forEach(side => side.strands.forEach(({ paths, links, out, length }) => {
      const d = out > 2.6 ? smooth(links) : "";         // not a stub at the edge
      paths.forEach(p => { p.setAttribute("d", d); p.style.strokeDashoffset = length - out; });   // the twist moves with the thread
    }));
    const at = `translate(${(MID.x - right.tip.x).toFixed(2)}cqw, ${(right.tip.y - MID.y).toFixed(2)}cqw)`;
    star.style.transform = `${at} rotate(${turn.toFixed(3)}rad)`;
    tassel.style.transformOrigin = "50% -4.7cqw";                  // it hangs from the middle of the star
    tassel.style.transform = `${at} rotate(${sway.toFixed(3)}rad) scaleY(${stretch.toFixed(3)})`;
  }
  // Exactly as drawn in the page: tied, and still.
  function rest() {
    sides.forEach(({ strands }) => strands.forEach(s => s.paths.forEach(p => { p.setAttribute("d", s.d); p.style.strokeDashoffset = ""; })));
    star.style.transform = tassel.style.transform = tassel.style.transformOrigin = "";
    tie.classList.remove("is-behind");
    turn = turning = sway = swaying = 0;
  }

  // Plays step() until it returns true or another movement begins, drawing once a frame.
  function play(step, show, done) {
    const mine = ++run;
    let last, spare = 0;
    requestAnimationFrame(function frame(now) {
      if (mine !== run) return done();
      spare += Math.min(.05, (now - (last ?? now)) / 1000); last = now;
      let over = false;
      for (; spare >= STEP && !over; spare -= STEP) over = step();
      show();
      if (over) done(mine); else requestAnimationFrame(frame);
    });
    return mine;
  }

  /* ---------- tying ---------- */
  /* Resolves once it is fastened. The tassel goes on swinging until it hangs still. */
  function knot() {
    const ROUND = .3, CARRIED = 1.02, REACH = .5, HOOKED = 1.12, FAST = 1.6;
    const behind = [[14, 60], [8, 60], [-7, some(58, 62)], [-10, some(64, 68)]];      // out from behind the book
    const across = [behind[3], [some(-6, 0), some(76, 82)], [some(28, 34), some(60, 68)], [MID.x, MID.y]];
    const reach = [[-.5, 57], [some(6, 12), some(68, 76)], [some(28, 36), some(44, 50)], [MID.x + 3, MID.y - .6]];
    const hand = t => .75 * ease(t) + .25 * clamp(t, 0, 1);                           // it arrives still moving a little
    const settle = p => {                                                            // held by the thread, not the hand
      const vx = (p.x - p.px) / STEP, vy = (p.y - p.py) / STEP;
      place(p, { x: p.x + (vx + ((MID.x - p.x) * 420 - vx * 15) * STEP) * STEP, y: p.y + (vy + ((MID.y - p.y) * 420 - vy * 15) * STEP) * STEP });
    };
    turn = turning = sway = swaying = 0;
    lay((s, i, side) => {
      const from = s.drawn[0], to = side === right ? { x: behind[0][0], y: behind[0][1] } : from, k = i / LINKS;
      return { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k };
    });
    tie.classList.add("is-behind");

    let t = 0, hooked = false, fasten;
    const fast = new Promise(ok => { fasten = ok; });
    play(() => {
      t += STEP;
      const bob = right.tip, loop = left.tip;
      if (t < ROUND) place(bob, curve(behind, ease(t / ROUND)));
      else if (t < CARRIED) place(bob, curve(across, hand((t - ROUND) / (CARRIED - ROUND))));
      else settle(bob);
      if (t > ROUND) tie.classList.remove("is-behind");                               // it is clear of the edge: now in front

      if (t < HOOKED) {
        place(loop, curve(reach, hand((t - REACH) / (HOOKED - REACH))));
        const paid = Math.hypot(loop.x - left.strands[0].drawn[0].x, loop.y - left.strands[0].drawn[0].y);
        if (paid < 18) left.strands.forEach(s => s.links.forEach((p, i) => {          // paid out evenly at first, so it can't bunch up
          if (!i || i === LINKS) return;
          const k = i / LINKS, a = s.links[0];
          place(p, { x: a.x + (loop.x - a.x) * k, y: a.y + (loop.y - a.y) * k + paid * .8 * k * (1 - k) });
        }));
        else left.strands.forEach((s, k) => s.links.slice(8, LINKS).forEach(p => { p.y += (k ? 1 : -1) * 60 * STEP * STEP; }));      // held open
      } else {
        if (!hooked) { hooked = true; hear("clasp"); push(bob, (bob.x - bob.px) / STEP + some(10, 16), (bob.y - bob.py) / STEP - 5); }     // it catches
        settle(loop);
      }

      const drawnIn = 1 - ease((t - CARRIED - .04) / .34), home = ease((t - 1.24) / (FAST - 1.24));
      sides.forEach(side => {
        const since = side === right ? t / CARRIED : (t - REACH) / (HOOKED - REACH);
        const slack = 9 * ease(since * 1.6) * drawnIn, slip = ease(since * 3);
        move(side, s => {
          const far = Math.hypot(side.tip.x - s.links[0].x, side.tip.y - s.links[0].y);
          return far + (side === left ? Math.min(slack, far * .13) : slack) + (s.length - s.taut) * slip;     // the loop is fed out as it goes
        });
        if (home) side.strands.forEach(s => s.links.forEach((p, i) => {               // and lies as it is drawn
          if (!i || i === LINKS) return;
          const k = home === 1 ? 1 : home * .12, dx = (s.drawn[i].x - p.x) * k, dy = (s.drawn[i].y - p.y) * k;
          p.x += dx; p.y += dy; p.px += dx; p.py += dy;
        }));
      });
      swing(clamp(along(), -1.2, 1.2) * ease((bob.x - 2) / 14) * (1 - home), 4, .6);      // carried with care: a gentle swing
      if (t > FAST) fasten();
      return t > 4.5 || (t > FAST + .2 && Math.abs(sway) + Math.abs(turn) < .004 && Math.abs(swaying) + Math.abs(turning) < .02);
    }, draw, mine => { fasten(); if (mine) rest(); });
    return fast;
  }

  /* ---------- untying ---------- */
  /* Returns two promises. clear: nothing lies on the cover any more, so it can open.
     gone: the thread has dropped out of sight. */
  function untie() {
    const TUG = .3, CLEAR = .92, LONGEST = 2, PULL = 250 * some(.9, 1.1);             // PULL: how quickly the star draws it round
    lay((s, i) => s.drawn[i]);
    tie.classList.remove("is-behind");
    const bob = right.tip, loop = left.tip;
    const rect = tie.getBoundingClientRect(), floor = (innerHeight - rect.top) / rect.width * 100 + 8;
    const tug = some(3.2, 4.2), lean = some(-1.2, 1.2), slack = some(1.6, 2.4);
    let t = 0, loose = false, free = false, drawn = 0, clear, gone;
    const promises = { clear: new Promise(ok => { clear = ok; }), gone: new Promise(ok => { gone = ok; }) };

    play(() => {
      t += STEP;
      const e = ease(t / TUG);
      if (t < TUG) {                                  // a hand on the tassel: down, a little to one side
        place(loop, { x: MID.x + lean * e, y: MID.y + tug * e });
        place(bob, { x: MID.x - lean * e, y: MID.y + tug * e });
      } else if (!loose) {                            // the loop slips off, springing back a little
        loose = true;
        hear("unclasp");
        loop.give = 1; bob.give = .08;
        push(loop, -some(40, 60), -some(18, 34));
        push(bob, some(-4, 4), some(16, 26));
        left.strands.forEach((s, k) => s.links.slice(8, LINKS).forEach(p => { p.py += (k ? -1 : 1) * 14 * STEP; }));        // it opens
      }
      const since = Math.max(0, t - TUG - .05);
      drawn = .5 * PULL * since * since;
      if (!free && drawn > 58) {                      // the end has come round: nothing holds it now
        free = true;
        right.strands.forEach(s => { s.links[0].give = 1; push(s.links[0], some(-10, 0), PULL * since * .8); });
      }
      const ease2 = slack * ease((t - .08) / TUG);
      move(left, s => Math.max(0, s.length + ease2 - drawn));
      move(right, s => s.length + ease2 + Math.min(drawn, 62));
      swing(loose ? along() : lean * .09 * e);
      if (t > CLEAR) clear();
      return t > LONGEST || (free && right.strands.every(s => s.links.every(p => p.y > floor)));
    }, () => draw(loose ? 1 : 1 + .07 * ease(t / TUG)), mine => {
      clear(); gone();
      if (mine) setTimeout(() => { if (mine === run) rest(); }, 300);                 // once it has faded
    });
    return promises;
  }

  // The book was opened some other way: leave off, and be ready for the next time.
  const stop = () => { const mine = ++run; setTimeout(() => { if (mine === run) rest(); }, 300); };
  return { tie: knot, untie, stop };
};
