/* All movement on the page. Without it the page still reads top to bottom, and it stays still for people who ask for less motion. */
(() => {
  let toss = () => {};
  const el = document.querySelector('.pf');
  const all = (s) => Array.from(el.querySelectorAll(s)), one = (s) => el.querySelector(s), cl = (v) => Math.max(0, Math.min(1, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); };
  const mq = matchMedia('(prefers-reduced-motion: reduce)'), on = (t, e, f, o) => t.addEventListener(e, f, o);
  const story = one('.story'), f0 = one('.f0'), steps = all('.step'), rails = all('.rail a'), projs = all('.proj'), pins = all('.pin'), ps = all('[data-p]');
  let live = false, target = 0, cur = 0, t0 = 0, raf = 0, vh = 760; const m = [9, 9, 0, 0], mt = [9, 9, 0, 0];
  const small = innerWidth < 900;
  /* The opening: a wall of phones, then one phone that plays ad, tap, store, order. s runs 0 to 4. */
  const tilt = one('.tilt'), wall = one('.wall'), shade = one('.shade'), cols = all('.wcol'), hero = one('.hero'), ad = one('.ad'), cta = one('.cta'), shop = one('.shop'), toast = one('.toast'), tap = one('.tap'), desk = one('.desk'), view = one('.view img'), chart = one('.chart');
  let SW = 1, SH = 1, CH = 1, slim = small; const ramp = (s, a, b) => sm((s - a) / (b - a));
  const pose = (e, k, s, T, m) => { const i = Math.max(0, Math.min(3, Math.floor(s))), t = s - i, a = k[i], b = k[i + 1], v = a.map((x, j) => x + (b[j] - x) * t); e.style.transform = 'perspective(1400px) translate3d(' + (v[0] * SW).toFixed(1) + 'px,' + (v[1] * SH + Math.sin(T * 1.1) * 7).toFixed(1) + 'px,0) rotateX(' + (v[2] - m[3] * 4).toFixed(2) + 'deg) rotateY(' + (v[3] + m[2] * 7).toFixed(2) + 'deg) rotateZ(' + v[4].toFixed(2) + 'deg) scale(' + v[5].toFixed(3) + ')'; };
  /* x, y, rotateX, rotateY, rotateZ, scale at each step */
  const wideK = { hero: [[.76, 1.75, 30, -30, 16, .9], [.73, .5, 4, -16, 2, 1], [.73, .5, 0, -3, 0, 1.06], [.565, .57, 3, 14, -1, .72], [.585, .5, 3, 14, -2, .92]], desk: [[1.5, .5, 0, -40, 0, .8], [1.5, .5, 0, -40, 0, .8], [1.4, .5, 0, -40, 0, .8], [.735, .47, 3, -9, 0, 1], [1.45, .4, 0, -30, 6, .9]], chart: [[.84, 1.6, 0, -20, 0, .9], [.84, 1.6, 0, -20, 0, .9], [.84, 1.6, 0, -20, 0, .9], [.84, 1.5, 0, -20, 6, .9], [.815, .5, 2, -10, 1, 1]] };
  let CY = .38, HH = 1, PH = 1, RW = 1; const row = one('.row');
  const slimK = () => ({ hero: [[.5, 1.45, 24, -24, 12, .92], [.5, CY, 3, -10, 1, 1], [.5, CY, 0, 0, 0, 1.03], [.5, CY, 2, 8, 0, 1], [.42, CY, 2, 12, -2, .96]], chart: [[.72, 1.4, 0, -20, 0, .9], [.72, 1.4, 0, -20, 0, .9], [.72, 1.4, 0, -20, 0, .9], [1.4, CY + .1, 0, -30, 8, .9], [.7, CY + (SH < 720 ? .05 : .13), 0, -8, 3, 1]] });
  const vis = (e, on) => { e.style.visibility = on ? 'visible' : 'hidden'; };
  let KS = slimK(); const film = (s, T, intro, m) => {
    const K = slim ? KS : wideK, o = 1 - ramp(s, .1, .85); vis(wall, o > .01); vis(shade, o > .01); wall.style.opacity = o.toFixed(3);
    if (o > .01 && slim) row.style.transform = 'translate3d(' + (-((T * 26 + s * SW * 1.6) % RW)).toFixed(1) + 'px,' + ((1 - intro) * SH * .45 - s * SH * .22).toFixed(1) + 'px,0) rotate(-5deg)';
    if (o > .01 && !slim) { tilt.style.transform = 'rotateX(' + (24 - m[3] * 3).toFixed(2) + 'deg) rotateY(' + (-20 + m[2] * 5).toFixed(2) + 'deg) rotateZ(9deg) translateZ(' + (s * SH * .55).toFixed(1) + 'px)';
      cols.forEach((c, i) => { const d = T * SH * (.026 + i * .007) + s * SH * .75 + CH * i * .31, y = ((d % CH) + CH) % CH; c.style.transform = 'translate3d(0,' + ((i % 2 ? y - CH : -y) + (1 - intro) * SH * (i % 2 ? -.8 : .9)).toFixed(1) + 'px,0)'; }); }
    const h = s > .08; vis(hero, h); vis(desk, !slim && s > 2.05 && s < 3.95); vis(chart, s > 3.05); if (!h) return;
    pose(hero, K.hero, s < 1 ? ramp(s, .1, .72) : s, T, m); if (s > 2) { if (!slim) pose(desk, K.desk, s, T + 1, m); pose(chart, K.chart, s, T + 2, m); }
    const hit = ramp(s, 1.86, 2) * (1 - ramp(s, 2.06, 2.2)); tap.style.opacity = (ramp(s, 1.4, 1.75) * (1 - ramp(s, 2.12, 2.3))).toFixed(3); tap.style.transform = 'translate(' + ((1 - ramp(s, 1.4, 1.95)) * 160).toFixed(0) + '%,' + ((1 - ramp(s, 1.4, 1.95)) * 220).toFixed(0) + '%) scale(' + (1 - hit * .25).toFixed(3) + ')';
    cta.style.transform = 'scale(' + (1 - hit * .06).toFixed(3) + ')'; const open = ramp(s, 2.15, 2.65); shop.style.transform = 'translateY(' + ((1 - open) * HH * 1.01 - ramp(s, 2.75, 3.5) * PH * .5).toFixed(1) + 'px)'; ad.style.transform = 'scale(' + (1 - open * .12).toFixed(3) + ')';
    view.style.transform = 'translateY(' + (-ramp(s, 2.7, 3.5) * 42).toFixed(2) + '%)'; toast.style.transform = 'translateY(' + (-190 + ramp(s, 3.45, 3.85) * 190).toFixed(1) + '%)'; chart.style.setProperty('--g', ramp(s, 3.4, 4).toFixed(3)); };
  const fit = () => { slim = innerWidth <= 900; SW = wall.clientWidth; SH = vh; CH = cols[0].offsetHeight / 2 || 1; hero.style.removeProperty('--w');
    if (slim) { RW = row.scrollWidth / 2 + SW * .02; const b = f0.lastElementChild; el.style.setProperty('--rt', b.offsetTop + b.offsetHeight + (SH < 720 ? 18 : 34) + 'px');
      if (live) { const th = Math.max(...steps.map((x) => Array.from(x.children).reduce((a, k) => a + k.offsetHeight, 10))) + 88, top = 88, w = Math.max(168, Math.min(SW * .64, (SH - th - top - 18) / 2.05)); el.style.setProperty('--th', th + 'px'); hero.style.setProperty('--w', w + 'px'); CY = (top + w * 1.025) / SH; KS = slimK(); } }
    HH = hero.clientHeight; PH = shop.offsetHeight; };
  const belts = one('.belts'), tracks = all('.track'), printer = one('.printer');
  const roll = (T) => tracks.forEach((x, i) => { const h = x.scrollWidth / 2 || 1, d = (((T * 70 - belts.getBoundingClientRect().top * .7) % h) + h) % h; x.style.transform = 'translate3d(' + (i ? d - h : -d).toFixed(1) + 'px,0,0)'; });
  const spin = (time) => { let busy = false; const r = story.getBoundingClientRect(), e = belts.getBoundingClientRect(), T = time / 1000;
    if (r.bottom > 0 && r.top < innerHeight) { cur += (target - cur) * .14; for (let i = 0; i < 4; i++) m[i] += (mt[i] - m[i]) * .12; film(cur, T, 1 - Math.pow(1 - cl((T - t0) / 1.9), 3), m); frames(cur); busy = true; }
    if (e.top < innerHeight && e.bottom > 0) { roll(T); busy = true; } return busy; };
  const loop = (time) => { if (!live) { raf = 0; return; } spin(time); raf = requestAnimationFrame(loop); };
  const frames = (s) => { const v = 1 - cl(s * 2.8); f0.style.opacity = v; f0.style.visibility = v > .02 ? 'visible' : 'hidden'; f0.style.transform = 'translateY(' + (-s * 160).toFixed(1) + 'px)';
    steps.forEach((x, i) => { const d = s - i - 1, o = 1 - cl(Math.abs(d) * 2.6 - .1); x.style.opacity = o.toFixed(3); x.style.visibility = o > .02 ? 'visible' : 'hidden'; x.style.transform = 'translateY(' + (-d * (slim ? 46 : 170)).toFixed(1) + 'px)'; }); rails[0].parentElement.style.setProperty('--on', cl(s * 4 - .6)); rails.forEach((x, i) => x.style.setProperty('--f', cl(s - i).toFixed(3))); };
  const still = () => { fit(); film(0, .8, 1, [0, 0, 0, 0]); roll(0);  };
  const paint = () => { if (!live) { still(); return; }
    const r = story.getBoundingClientRect(), raw = cl(-r.top / (r.height - vh)) * 4.5, i = Math.min(3, Math.floor(raw)); target = raw >= 4 ? 4 : i + sm((raw - i - .22) / .78);
    ps.forEach((e) => { const b = e.getBoundingClientRect(); e.style.setProperty('--p', cl((vh * .98 - b.top) / (vh * (e.dataset.p === 'w' ? .75 : .6) + (e.dataset.p === 'w' ? b.height * .5 : 0))).toFixed(3)); });
    const wide = innerWidth > 900; projs.forEach((e, k) => { const t = e.getBoundingClientRect().top, x = pins[k], n = projs[k + 1]; x.style.setProperty('--p', sm((vh - t) / (vh * (wide ? .95 : .7))).toFixed(3)); x.style.setProperty('--q', cl(wide ? -t / (vh * (n ? 1.3 : .5)) : (vh * .5 - t) / (vh * .9)).toFixed(3)); x.style.setProperty('--b', wide && n ? cl((vh - n.getBoundingClientRect().top) / vh).toFixed(3) : 0); }); };
  let q = 0; const ask = () => { if (!q) q = requestAnimationFrame(() => { q = 0; paint(); }); };
  const setup = () => { const was = live; live = !mq.matches; vh = live ? innerHeight : 760; el.style.setProperty('--vh', vh + 'px'); el.classList.toggle('live', live);
    if (!live) { [f0, ...steps].forEach((x) => x.removeAttribute('style')); ps.forEach((x) => x.style.removeProperty('--p')); pins.forEach((x) => x.removeAttribute('data-on')); pins.forEach((x) => ['--p', '--q', '--b'].forEach((k) => x.style.removeProperty(k))); }
    fit(); if (live && !was) t0 = performance.now() / 1000; if (live && !raf) raf = requestAnimationFrame(loop); paint(); };
  on(window, 'scroll', ask, { capture: true, passive: true }); let lw = innerWidth; on(window, 'resize', () => { if (small && innerWidth === lw && live) return; lw = innerWidth; setup(); }); on(mq, 'change', setup);
  const track = (o, box) => (e) => { const b = box.getBoundingClientRect(); o[0] = (e.clientX - b.left) / b.width * 2 - 1; o[1] = 1 - (e.clientY - b.top) / b.height * 2; o[2] = o[0]; o[3] = o[1]; };
  on(one('.stage'), 'pointermove', track(mt, one('.deck'))); on(one('.stage'), 'pointerleave', () => { mt[0] = mt[1] = 9; mt[2] = mt[3] = 0; });
  pins.forEach((x) => on(x, 'pointermove', (e) => { if (!live || e.pointerType === 'touch') return; const b = x.getBoundingClientRect(); x.style.setProperty('--mx', ((e.clientX - b.left) / b.width * 2 - 1).toFixed(3)); x.style.setProperty('--my', ((e.clientY - b.top) / b.height * 2 - 1).toFixed(3)); }));
  /* toolbox */
  const box = one('.box'), pills = all('.pill'); let eng = null, frame = 0;
  const physics = () => { const M = window.Matter; if (!M || !live || eng) return; const W = box.clientWidth, H = innerWidth < 900 ? 520 : 500, sz = pills.map((p) => [p.offsetWidth, p.offsetHeight]); box.style.height = H + 'px'; box.classList.add('phys'); eng = M.Engine.create({ gravity: { y: 1.1 } });
    const wall = (x, y, w, h) => M.Bodies.rectangle(x, y, w, h, { isStatic: true }); M.Composite.add(eng.world, [wall(W / 2, H + 40, W * 3, 80), wall(-40, 0, 80, H * 6), wall(W + 40, 0, 80, H * 6)]);
    const bs = pills.map((p, i) => M.Bodies.rectangle(W * (.12 + .76 * ((i * .37) % 1)), -60 - i * 75, sz[i][0], sz[i][1], { chamfer: { radius: sz[i][1] / 2 - 1 }, restitution: .35, friction: .3, angle: (i % 5 - 2) * .18 })); M.Composite.add(eng.world, bs);
    let grab = null; const at = (e) => { const b = box.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    pills.forEach((p, i) => { on(p, 'pointerdown', (e) => { const a = at(e); grab = M.Constraint.create({ pointA: a, bodyB: bs[i], pointB: { x: a.x - bs[i].position.x, y: a.y - bs[i].position.y }, stiffness: .12, damping: .1, length: 0 }); M.Composite.add(eng.world, grab); try { p.setPointerCapture(e.pointerId); } catch (x) { } }); on(p, 'pointermove', (e) => { if (grab) grab.pointA = at(e); }); ['pointerup', 'pointercancel'].forEach((k) => on(p, k, () => { if (grab) M.Composite.remove(eng.world, grab); grab = null; })); });
    toss = () => bs.forEach((b) => M.Body.setVelocity(b, { x: (Math.random() - .5) * 26, y: -14 - Math.random() * 14 }));
    let last = 0; const tick = (t) => { frame = requestAnimationFrame(tick); const r = box.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) { last = 0; return; } M.Engine.update(eng, last ? Math.min(16.7, t - last) : 16.7); last = t; bs.forEach((b, i) => { if (b.position.y > H + 200 || Math.abs(b.position.x - W / 2) > W) M.Body.setPosition(b, { x: W / 2, y: -80 }); pills[i].style.transform = 'translate(' + (b.position.x - sz[i][0] / 2).toFixed(1) + 'px,' + (b.position.y - sz[i][1] / 2).toFixed(1) + 'px) rotate(' + b.angle.toFixed(3) + 'rad)'; }); }; frame = requestAnimationFrame(tick); };
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) physics(); }, { threshold: .15 }); io.observe(box);
  on(one('[data-shake]'), 'click', () => toss());
  setup(); const po = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { printer.classList.add('on'); po.disconnect(); } }, { threshold: .3 }); po.observe(printer);
  /* proof screenshots open on top of the page; without this script they open as a normal link */
  all('[data-proof]').forEach((a) => on(a, 'click', (e) => { if (!window.HTMLDialogElement || e.ctrlKey || e.metaKey) return; e.preventDefault();
    const d = document.createElement('dialog'), h = document.createElement('div'), t = document.createElement('p'), b = document.createElement('button'), w = document.createElement('div'), i = new Image(1156, +a.dataset.h);
    h.className = 'ph'; w.className = 'pi'; b.className = 'btn'; b.type = 'button'; b.textContent = 'Close'; t.textContent = i.alt = a.dataset.proof; d.setAttribute('aria-label', a.dataset.proof); i.src = a.href;
    h.append(t, b); w.append(i); d.append(h, w); el.append(d); on(b, 'click', () => d.close()); on(d, 'click', (x) => { if (x.target === d) d.close(); }); on(d, 'close', () => { d.remove(); a.focus({ preventScroll: true }); }); d.showModal(); const end = () => { w.scrollLeft = w.scrollWidth; }; end(); on(i, 'load', end); }));
  /* copy the email address */
  const copy = one('[data-copy]');
  if (copy) { const label = copy.textContent; let wait;
    const say = (t) => { copy.textContent = t; clearTimeout(wait); wait = setTimeout(() => { copy.textContent = label; }, 2200); };
    on(copy, 'click', () => { try { navigator.clipboard.writeText(copy.dataset.copy).then(() => say('Copied'), () => say(copy.dataset.copy)); } catch (e) { say(copy.dataset.copy); } }); }
})();
