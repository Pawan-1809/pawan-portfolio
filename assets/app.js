/* Pawan Kumar — portfolio interactions */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- clock ---------------- */
  var clockEl = document.querySelector('.bar__clock-time');
  var clockDate = document.querySelector('.bar__clock-date');
  var footTime = document.querySelector('[data-foot-time]');
  var yearNow = document.querySelector('[data-now-year]');

  function tick() {
    var d = new Date();
    var t = d.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true });
    var day = d.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' });
    if (clockEl) clockEl.textContent = t.toLowerCase().replace(/\s/g, ' ');
    if (clockDate) clockDate.textContent = day;
    if (footTime) footTime.textContent = t.toLowerCase();
    if (yearNow) yearNow.textContent = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', year: 'numeric' });
  }
  tick();
  setInterval(tick, 20000);

  /* ---------------- header + mobile sheet ---------------- */
  var bar = document.querySelector('.bar');
  var menuBtn = document.querySelector('.bar__menu');
  var sheet = document.querySelector('.sheet');

  function onScrollBar() {
    if (bar) bar.classList.toggle('is-stuck', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScrollBar, { passive: true });
  onScrollBar();

  if (menuBtn && sheet) {
    menuBtn.addEventListener('click', function () {
      var open = sheet.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    sheet.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        sheet.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------------- reveal ---------------- */
  var reveals = [].slice.call(document.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window && !reduce) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var i = reveals.indexOf(e.target);
          e.target.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
          e.target.classList.add('is-in');
          ro.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------- notepad role rotator ---------------- */
  var words = [].slice.call(document.querySelectorAll('.pad__word'));
  var countEl = document.querySelector('.pad__count');
  var wi = 0;
  if (words.length > 1) {
    setInterval(function () {
      var cur = words[wi];
      wi = (wi + 1) % words.length;
      var next = words[wi];
      cur.classList.remove('is-on');
      cur.classList.add('is-out');
      next.classList.remove('is-out');
      next.classList.add('is-on');
      window.setTimeout(function () { cur.classList.remove('is-out'); }, 720);
      if (countEl) {
        var n = String(wi + 1).padStart(2, '0');
        countEl.innerHTML = '<b>' + n + '</b> / ' + String(words.length).padStart(2, '0');
      }
    }, 2800);
  }

  /* ---------------- doors: cinematic entry + skill cards ---------------- */
  var SKILLS = {
    web: { num: '01', title: 'Web Development', items: [
      ['React.js', 'Framework'], ['TypeScript', 'Language'], ['HTML5 & CSS3', 'Markup & styling'], ['Next.js', 'Framework'],
      ['Responsive interfaces', 'Practice'], ['REST API design', 'Concept'], ['Accessibility basics', 'Practice'], ['Figma to code', 'Workflow']] },
    backend: { num: '02', title: 'Backend & APIs', items: [
      ['Node.js & Express', 'Framework'], ['Django & DRF', 'Framework'], ['FastAPI & Flask', 'Framework'], ['PostgreSQL', 'Database'],
      ['MongoDB & Mongoose', 'Database'], ['Redis', 'Cache'], ['JWT auth & roles', 'Security'], ['Socket.IO', 'Realtime']] },
    ai: { num: '03', title: 'AI & Machine Learning', items: [
      ['Python', 'Language'], ['TensorFlow', 'Library'], ['scikit-learn', 'Library'], ['MobileNetV2', 'Model'],
      ['3D CNNs', 'Model'], ['FastAPI serving', 'Deployment'], ['Data cleaning', 'Practice'], ['PWA delivery', 'Practice']] },
    cloud: { num: '04', title: 'Cloud & DevOps', items: [
      ['Docker', 'Tooling'], ['AWS basics', 'Cloud'], ['Vercel & Render deploys', 'Deployment'], ['CI/CD pipelines', 'Workflow'],
      ['Postman collections', 'Testing'], ['Unit testing', 'Practice'], ['Environment handling', 'Practice'], ['Git workflows', 'Workflow']] },
    dsa: { num: '05', title: 'Problem Solving', items: [
      ['C++', 'Language'], ['471 problems solved', 'Record'], ['Arrays, graphs, DP', 'Topics'], ['Time & space analysis', 'Concept'],
      ['Operating systems', 'Coursework'], ['DBMS', 'Coursework'], ['Computer networks', 'Coursework'], ['OOP & design patterns', 'Concept']] }
  };

  var portalEl = document.querySelector('[data-portal]');
  var scrimEl = document.querySelector('[data-portal-scrim]');
  var apertureEl = document.querySelector('[data-portal-aperture]');
  var jambEl = document.querySelector('[data-portal-jamb]');
  var innerEl = document.querySelector('[data-portal-inner]');
  var cardsEl = document.querySelector('[data-portal-cards]');
  var pNumEl = document.querySelector('[data-portal-num]');
  var pCapEl = document.querySelector('[data-portal-cap]');
  var pTitleEl = document.querySelector('[data-portal-title]');
  var pSubEl = document.querySelector('[data-portal-sub]');
  var pBackEl = document.querySelector('[data-portal-back]');
  var pGoEl = document.querySelector('[data-portal-go]');
  var doorsEl = document.querySelector('.doors');
  var railEl = document.querySelector('.doors__rail');
  var doorEls = [].slice.call(document.querySelectorAll('.door'));
  var cursorEl = document.querySelector('.cursor');
  var cursorLabel = document.querySelector('.cursor__label');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var geo = { w: 200, h: 420, dx: 0, dy: 0, k: 6 };
  var pNow = 0, rafId = null, isOpen = false, lastDoor = null, suppressHot = false;

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function seg(p, a, b) { return clamp01((p - a) / (b - a)); }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function buildCards(key) {
    var s = SKILLS[key];
    if (!s || !cardsEl) return;
    if (pNumEl) pNumEl.textContent = s.num;
    if (pCapEl) pCapEl.textContent = s.title;
    if (pTitleEl) pTitleEl.textContent = s.title;
    if (pSubEl) pSubEl.textContent = s.items.length + ' skills in this room';
    cardsEl.innerHTML = '';
    s.items.forEach(function (it, i) {
      var card = document.createElement('article');
      card.className = 'pcard';
      card.style.setProperty('--i', i);
      var n = document.createElement('span');
      n.className = 'pcard__n';
      n.textContent = ('0' + (i + 1)).slice(-2);
      var name = document.createElement('h4');
      name.className = 'pcard__name';
      name.textContent = it[0];
      var cat = document.createElement('span');
      cat.className = 'pcard__cat';
      cat.textContent = it[1];
      var rule = document.createElement('span');
      rule.className = 'pcard__rule';
      card.appendChild(n); card.appendChild(name); card.appendChild(cat); card.appendChild(rule);
      cardsEl.appendChild(card);
    });
  }

  function measure(door) {
    var room = door.querySelector('.door__room') || door.querySelector('.door__arch');
    var r = room.getBoundingClientRect();
    var vw = window.innerWidth, vh = window.innerHeight;
    geo.w = r.width; geo.h = r.height;
    geo.dx = (vw / 2) - (r.left + r.width / 2);
    geo.dy = (vh / 2) - (r.top + r.height / 2);
    geo.k = Math.max(vw / r.width, vh / r.height) * 1.06;
    geo.top = r.top; geo.left = r.left; geo.right = r.right; geo.bottom = r.bottom;
    geo.vw = vw; geo.vh = vh; geo.radius = 126;
    /* the point the camera pushes toward: the middle of the door we are entering */
    geo.cx = r.left + r.width / 2;
    geo.cy = r.top + r.height / 2;
    if (railEl) {
      var rr = railEl.getBoundingClientRect();
      geo.rox = geo.cx - rr.left;
      geo.roy = geo.cy - rr.top;
    } else { geo.rox = 0; geo.roy = 0; }
  }

  function render(p) {
    pNow = p;
    var leaf = easeOut(seg(p, 0, .26));
    /* the room accelerates toward the camera, like walking through the frame */
    var ap = Math.pow(seg(p, .12, .72), 1.2);
    /* the camera itself moves toward the door, so the frame grows past the lens */
    var cam = 1 + .26 * seg(p, .02, .60);
    var camStr = cam > 1.002 ? 'scale(' + cam.toFixed(4) + ')' : '';
    var content = easeOut(seg(p, .52, .96));
    var s = 1 + (geo.k - 1) * ap;
    if (doorsEl) {
      doorsEl.style.setProperty('--p', p.toFixed(4));
      doorsEl.style.setProperty('--leaf', leaf.toFixed(4));
    }
    /* one opening, described by its four edges: the room's mask and the door frame
       both follow it, so the frame always sits exactly on the edge of the light */
    var inv = 1 - ap;
    var oT = geo.top * inv;
    /* the opening also drifts to the middle of the screen, so a door near the edge
       on a phone still grows into a centred doorway */
    var w0 = geo.right - geo.left;
    var wNow = w0 + (geo.vw - w0) * ap;
    var c0 = (geo.left + geo.right) / 2;
    var cNow = c0 * (1 - Math.pow(ap, .6)) + (geo.vw / 2) * Math.pow(ap, .6);
    var oL = Math.max(0, cNow - wNow / 2);
    var oR = Math.min(geo.vw, cNow + wNow / 2);
    /* the sill reaches the floor early, the way a real doorway meets the ground */
    var apB = Math.pow(ap, .5);
    var oB = geo.bottom + (geo.vh - geo.bottom) * apB;
    var oRad = geo.radius * inv;
    var oRadB = 10 * inv;
    if (railEl) {
      railEl.style.transformOrigin = geo.rox.toFixed(1) + 'px ' + geo.roy.toFixed(1) + 'px';
      railEl.style.transform = camStr;
    }
    if (apertureEl) {
      apertureEl.style.transformOrigin = geo.cx.toFixed(1) + 'px ' + geo.cy.toFixed(1) + 'px';
      apertureEl.style.transform = camStr;
      apertureEl.style.opacity = seg(p, .05, .13).toFixed(3);
      apertureEl.style.setProperty('--ct', oT.toFixed(1) + 'px');
      apertureEl.style.setProperty('--cr', (geo.vw - oR).toFixed(1) + 'px');
      apertureEl.style.setProperty('--cb', (geo.vh - oB).toFixed(1) + 'px');
      apertureEl.style.setProperty('--cl', oL.toFixed(1) + 'px');
      apertureEl.style.setProperty('--crad', oRad.toFixed(1) + 'px');
      apertureEl.style.setProperty('--cradb', oRadB.toFixed(1) + 'px');
      apertureEl.style.setProperty('--zoom', (1 + ap * .14).toFixed(4));
      apertureEl.style.setProperty('--ap2', ap.toFixed(4));
    }
    if (jambEl) {
      jambEl.style.left = oL.toFixed(1) + 'px';
      jambEl.style.top = oT.toFixed(1) + 'px';
      jambEl.style.width = (oR - oL).toFixed(1) + 'px';
      jambEl.style.height = (oB - oT).toFixed(1) + 'px';
      jambEl.style.borderRadius = oRad.toFixed(1) + 'px ' + oRad.toFixed(1) + 'px ' + oRadB.toFixed(1) + 'px ' + oRadB.toFixed(1) + 'px';
      jambEl.style.transformOrigin = (geo.cx - oL).toFixed(1) + 'px ' + (geo.cy - oT).toFixed(1) + 'px';
      jambEl.style.transform = camStr;
      jambEl.style.opacity = (seg(p, .04, .14) * (1 - seg(p, .72, .92))).toFixed(3);
    }
    if (innerEl) {
      innerEl.style.left = oL.toFixed(1) + 'px';
      innerEl.style.top = oT.toFixed(1) + 'px';
      innerEl.style.width = (oR - oL).toFixed(1) + 'px';
      innerEl.style.height = (oB - oT).toFixed(1) + 'px';
      innerEl.style.borderRadius = oRad.toFixed(1) + 'px ' + oRad.toFixed(1) + 'px ' + oRadB.toFixed(1) + 'px ' + oRadB.toFixed(1) + 'px';
    }
    if (portalEl) {
      portalEl.style.setProperty('--content', content.toFixed(4));
      portalEl.style.setProperty('--vig', seg(p, .34, .9).toFixed(4));
      portalEl.style.setProperty('--motes', seg(p, .5, .95).toFixed(4));
      portalEl.style.setProperty('--glow', easeOut(seg(p, .34, .92)).toFixed(4));
      if (p > .55 && !portalEl.classList.contains('is-live')) portalEl.classList.add('is-live');
      if (p < .45 && portalEl.classList.contains('is-live')) portalEl.classList.remove('is-live');
    }
    if (scrimEl) scrimEl.style.opacity = (0.62 * easeOut(seg(p, .04, .6))).toFixed(3);
  }

  function animateTo(target, ms, done) {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (reduceMotion) { render(target); if (done) done(); return; }
    var from = pNow, t0 = performance.now();
    function step(now) {
      var t = clamp01((now - t0) / ms);
      var e = target > from ? easeOut(t) : easeInOut(t);
      render(from + (target - from) * e);
      if (t < 1) { rafId = requestAnimationFrame(step); }
      else { rafId = null; if (done) done(); }
    }
    rafId = requestAnimationFrame(step);
  }

  function openDoor(door, key) {
    if (isOpen || !portalEl || !door) return;
    isOpen = true;
    lastDoor = door;
    measure(door);
    buildCards(key);
    portalEl.setAttribute('data-room', door.getAttribute('data-color') || 'amber');
    [apertureEl, jambEl].forEach(function (el) { if (el) el.style.willChange = el === apertureEl ? 'clip-path, opacity' : 'transform, opacity'; });
    render(0);
    doorEls.forEach(function (d) { d.classList.remove('is-open'); });
    door.classList.add('is-open');
    if (doorsEl) doorsEl.classList.add('is-entering');
    document.documentElement.classList.add('portal-lock');
    portalEl.classList.add('is-open');
    portalEl.setAttribute('aria-hidden', 'false');
    animateTo(1, 1900, function () {
      [apertureEl, jambEl].forEach(function (el) { if (el) el.style.willChange = 'auto'; });
      if (pBackEl) { try { pBackEl.focus({ preventScroll: true }); } catch (err) { pBackEl.focus(); } }
    });
  }

  function closeDoor() {
    if (!isOpen) return;
    isOpen = false;
    if (portalEl) portalEl.classList.remove('is-live');
    if (document.activeElement && portalEl && portalEl.contains(document.activeElement)) {
      try { document.activeElement.blur(); } catch (err) {}
    }
    var closed = false;
    function finishClose() {
      if (closed) return;
      closed = true;
      /* land on the resting state even if the frames never ran */
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      render(0);
      if (portalEl) {
        portalEl.classList.remove('is-open');
        portalEl.setAttribute('aria-hidden', 'true');
        portalEl.removeAttribute('data-room');
      }
      if (apertureEl) apertureEl.style.willChange = 'auto';
      if (doorsEl) doorsEl.classList.remove('is-entering');
      document.documentElement.classList.remove('portal-lock');
      doorEls.forEach(function (d) {
        d.classList.remove('is-open');
        d.classList.remove('is-hot');
      });
      if (lastDoor) {
        /* the door has tabindex, so focus() fires the focus handler and would swing
           the leaf open again. Restore focus without the hover/focus highlight. */
        suppressHot = true;
        try { lastDoor.focus({ preventScroll: true }); } catch (err) {}
        setTimeout(function () { suppressHot = false; }, 60);
      }
    }
    animateTo(0, 1300, finishClose);
    /* safety net: if the tab is backgrounded mid-close the frames stop, so make sure
       the corridor still ends up shut. */
    setTimeout(finishClose, 1500);
  }

  doorEls.forEach(function (door) {
    var key = door.getAttribute('data-panel');
    function hot() {
      if (suppressHot) return;
      doorEls.forEach(function (d) { if (d !== door) d.classList.remove('is-hot'); });
      door.classList.add('is-hot');
      if (cursorEl) {
        cursorEl.classList.add('is-door');
        if (cursorLabel) cursorLabel.textContent = 'Step through';
      }
    }
    function cool() { if (cursorEl) cursorEl.classList.remove('is-door'); }
    door.addEventListener('mouseenter', hot);
    door.addEventListener('mouseleave', cool);
    door.addEventListener('blur', cool);
    door.addEventListener('click', function () { openDoor(door, key); });
    door.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDoor(door, key); }
    });
  });

  if (pBackEl) pBackEl.addEventListener('click', closeDoor);
  if (pGoEl) pGoEl.addEventListener('click', function () { closeDoor(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDoor(); });
  if (portalEl) portalEl.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest || !t.closest('.portal__content')) closeDoor();
  });
  window.addEventListener('resize', function () { if (isOpen && lastDoor) measure(lastDoor); });

  window.__portal = {
    open: function (key) {
      var d = doorEls.filter(function (x) { return x.getAttribute('data-panel') === key; })[0];
      openDoor(d, key);
    },
    render: render,
    close: closeDoor,
    p: function () { return pNow; }
  };

  /* ---------------- custom cursor ---------------- */
  if (cursorEl && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.body.classList.add('has-cursor');
    var cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
    }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursorEl.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- timeline ---------------- */
  var items = [].slice.call(document.querySelectorAll('.tl__item'));
  var yearEl = document.querySelector('[data-year]');
  var rangeEl = document.querySelector('[data-range]');
  var progEl = document.querySelector('[data-prog]');
  var progLine = document.querySelector('[data-prog-line]');
  var tlFill = document.querySelector('[data-tl-fill]');
  var tl = document.querySelector('.tl');

  var digitSpans = [];
  if (yearEl) {
    for (var d = 0; d < 4; d++) {
      var col = document.createElement('div');
      col.className = 'd';
      var stack = document.createElement('span');
      for (var n = 0; n < 10; n++) {
        var b = document.createElement('b');
        b.textContent = String(n);
        stack.appendChild(b);
      }
      col.appendChild(stack);
      yearEl.appendChild(col);
      digitSpans.push(stack);
    }
  }
  var currentYear = null;
  function setYear(y) {
    var s = String(y);
    digitSpans.forEach(function (stack, i) {
      var v = parseInt(s.charAt(i), 10);
      if (isNaN(v)) v = 0;
      stack.style.transform = 'translateY(-' + v + 'em)';
    });
  }

  function setActive(idx) {
    items.forEach(function (it, i) { it.classList.toggle('is-active', i === idx); });
    var it = items[idx];
    if (!it) return;
    var y = parseInt(it.getAttribute('data-year'), 10);
    if (y && y !== currentYear) { currentYear = y; setYear(y); }
    if (rangeEl) rangeEl.textContent = it.getAttribute('data-range') || '';
    if (progEl) progEl.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
    if (progLine) progLine.style.width = ((idx + 1) / items.length * 100) + '%';
  }

  function onStoryScroll() {
    if (!items.length) return;
    var mid = window.innerHeight * 0.46;
    var best = 0, bestDist = Infinity;
    items.forEach(function (it, i) {
      var r = it.getBoundingClientRect();
      var dist = Math.abs(r.top + Math.min(r.height, 240) / 2 - mid);
      if (r.top < mid + 120 && dist < bestDist) { bestDist = dist; best = i; }
    });
    setActive(best);

    if (tl && tlFill) {
      var tr = tl.getBoundingClientRect();
      var p = (mid - tr.top) / tr.height;
      tlFill.style.height = Math.max(0, Math.min(1, p)) * 100 + '%';
    }
  }
  var storyTick = false;
  window.addEventListener('scroll', function () {
    if (storyTick) return;
    storyTick = true;
    requestAnimationFrame(function () { onStoryScroll(); storyTick = false; });
  }, { passive: true });
  setActive(0);
  onStoryScroll();

  /* ---------------- contact form ---------------- */
  var form = document.querySelector('[data-say]');
  var msg = document.querySelector('[data-say-msg]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('.say__input');
      var v = (input && input.value || '').trim();
      if (!v) return;
      var body = 'Hi Pawan,%0D%0A%0D%0A' + encodeURIComponent('I saw your portfolio and would like to talk.') + '%0D%0A%0D%0AReply to: ' + encodeURIComponent(v);
      window.location.href = 'mailto:pawankr16123114@gmail.com?subject=' + encodeURIComponent('Portfolio — let’s build something') + '&body=' + body;
      if (msg) msg.textContent = 'Opening your mail app. If nothing opens, write to pawankr16123114@gmail.com.';
    });
  }

  /* ---------------- theme + cord ---------------- */
  var cord = document.querySelector('.cord');
  var cv = document.querySelector('.cord__cv');
  var ctx = cv ? cv.getContext('2d') : null;
  var pulling = 0, pullTarget = 0;

  function themeColors() {
    var dark = root.getAttribute('data-theme') === 'dark';
    return {
      rope: dark ? '#4A4441' : '#D9D0C6',
      ropeHi: dark ? '#615A56' : '#EDE6DE',
      wood1: dark ? '#7A5A3A' : '#B98A5C',
      wood2: dark ? '#4A3524' : '#7B5432',
      glow: dark ? 'rgba(255,205,140,.5)' : 'rgba(255,196,128,0)'
    };
  }

  function drawCord() {
    if (!ctx || !cv) return;
    var w = cv.width, h = cv.height;
    ctx.clearRect(0, 0, w, h);
    var c = themeColors();
    var topX = w * 0.5;
    var pullY = h * 0.62 + pulling * 34;
    var sag = 6 + pulling * 10;

    // soft glow at the top (the fitting)
    ctx.beginPath();
    ctx.ellipse(topX, 2, 16, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = root.getAttribute('data-theme') === 'dark' ? 'rgba(255,220,170,.18)' : 'rgba(26,24,24,.10)';
    ctx.fill();

    // rope
    ctx.beginPath();
    ctx.moveTo(topX, 0);
    ctx.quadraticCurveTo(topX + sag, pullY * 0.55, topX + 2, pullY - 16);
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = c.rope;
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = c.ropeHi;
    ctx.stroke();

    // wooden pull
    var px = topX + 2, py = pullY - 8;
    var g = ctx.createLinearGradient(px - 8, py, px + 8, py + 22);
    g.addColorStop(0, c.wood1);
    g.addColorStop(0.55, c.wood2);
    g.addColorStop(1, c.wood1);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.bezierCurveTo(px - 11, py + 8, px - 9, py + 26, px, py + 30);
    ctx.bezierCurveTo(px + 9, py + 26, px + 11, py + 8, px, py);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.25)';
    ctx.lineWidth = 1;
    ctx.stroke();
    // highlight
    ctx.beginPath();
    ctx.ellipse(px - 3, py + 9, 2.2, 5, -0.25, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.fill();
  }

  function animatePull() {
    if (Math.abs(pulling - pullTarget) > 0.002) {
      pulling += (pullTarget - pulling) * 0.2;
      drawCord();
      requestAnimationFrame(animatePull);
    } else {
      pulling = pullTarget;
      drawCord();
    }
  }

  function setTheme(mode) {
    root.setAttribute('data-theme', mode);
    try { localStorage.setItem('pk-theme', mode); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#100F0E' : '#E8E4E0');
    if (cord) cord.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
    drawCord();
    if (window.__sceneTheme) window.__sceneTheme(mode);
  }

  var saved = null;
  try { saved = localStorage.getItem('pk-theme'); } catch (e) {}
  if (saved) root.setAttribute('data-theme', saved);
  else if (window.matchMedia('(prefers-color-scheme: dark)').matches) root.setAttribute('data-theme', 'dark');

  if (cord) {
    cord.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      pullTarget = 1;
      animatePull();
      window.setTimeout(function () { setTheme(next); }, 130);
      window.setTimeout(function () { pullTarget = 0; animatePull(); }, 420);
    });
  }
  drawCord();

  /* ---------------- three.js hero ---------------- */
  var canvas = document.getElementById('scene');
  if (canvas && !reduce) {
    var stage = document.getElementById('stage');
    var sceneStarted = false;
    var startScene = function () {
      if (sceneStarted) return;
      sceneStarted = true;
      import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js').then(function (THREE) {
      var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0.4, 9.2);

      var dark = root.getAttribute('data-theme') === 'dark';
      var hemi = new THREE.HemisphereLight(0xfff4e6, dark ? 0x201d1b : 0x8d8378, dark ? 0.55 : 1.0);
      scene.add(hemi);

      var key = new THREE.DirectionalLight(0xfff6ea, dark ? 1.7 : 2.2);
      key.position.set(4.5, 6.5, 5);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -5; key.shadow.camera.right = 5;
      key.shadow.camera.top = 5; key.shadow.camera.bottom = -5;
      key.shadow.radius = 6;
      scene.add(key);

      var rim = new THREE.DirectionalLight(0xffd9a8, 0.9);
      rim.position.set(-5, 1.5, -3);
      scene.add(rim);

      var group = new THREE.Group();
      scene.add(group);

      var core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.45, 1),
        new THREE.MeshStandardMaterial({
          color: dark ? 0x38332f : 0xf3efe8,
          roughness: 0.62,
          metalness: 0.06,
          flatShading: true
        })
      );
      core.castShadow = true;
      core.receiveShadow = true;
      group.add(core);

      var brassMat = new THREE.MeshStandardMaterial({ color: 0xc9a66b, roughness: 0.28, metalness: 0.92 });
      var ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.024, 12, 180), brassMat);
      ring1.rotation.set(Math.PI / 2.5, 0.2, 0);
      ring1.castShadow = true;
      group.add(ring1);

      var ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.014, 10, 180), brassMat);
      ring2.rotation.set(Math.PI / 1.7, -0.5, 0.6);
      group.add(ring2);

      var small = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 0), brassMat);
      small.position.set(1.85, 1.0, 0.5);
      small.castShadow = true;
      group.add(small);

      var px = 0, py = 0, mx = 0, my = 0, dragging = false, lastX = 0, lastY = 0, spin = 0, spinV = 0;

      if (stage) {
        stage.addEventListener('pointermove', function (e) {
          var r = stage.getBoundingClientRect();
          mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          my = ((e.clientY - r.top) / r.height - 0.5) * 2;
          if (dragging) {
            spinV += (e.clientX - lastX) * 0.004;
            lastX = e.clientX;
            lastY = e.clientY;
          }
        }, { passive: true });
        stage.addEventListener('pointerleave', function () { mx = 0; my = 0; });
        stage.addEventListener('pointerdown', function (e) {
          dragging = true; lastX = e.clientX; lastY = e.clientY;
          stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
        });
        window.addEventListener('pointerup', function () { dragging = false; });
      }

      function resize() {
        var r = stage ? stage.getBoundingClientRect() : { width: 400, height: 400 };
        var w = Math.max(1, r.width), h = Math.max(1, r.height);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w < 560 ? 12.4 : 9.2;
        camera.updateProjectionMatrix();
        group.scale.setScalar(w < 560 ? 1.05 : 1);
      }
      resize();
      window.addEventListener('resize', resize);

      var visible = true;
      if ('IntersectionObserver' in window && stage) {
        new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(stage);
      }

      var clock = new THREE.Clock();
      function frame() {
        requestAnimationFrame(frame);
        if (!visible) return;
        var t = clock.getElapsedTime();
        spinV *= 0.94;
        spin += spinV;
        px += (mx * 0.28 - px) * 0.06;
        py += (-my * 0.22 - py) * 0.06;

        group.rotation.y = t * 0.16 + spin + px;
        group.rotation.x = Math.sin(t * 0.28) * 0.09 + py;
        core.rotation.y = t * 0.1;
        small.position.y = 1.0 + Math.sin(t * 0.9) * 0.2;
        small.position.x = 1.85 + Math.cos(t * 0.6) * 0.1;
        ring1.rotation.z = t * 0.12;
        ring2.rotation.z = -t * 0.08;

        renderer.render(scene, camera);
      }
      frame();

      window.__sceneTheme = function (mode) {
        var isDark = mode === 'dark';
        hemi.intensity = isDark ? 0.55 : 1.0;
        key.intensity = isDark ? 1.7 : 2.2;
        core.material.color.setHex(isDark ? 0x38332f : 0xE7DFD2);
        core.material.roughness = isDark ? 0.55 : 0.72;
        core.material.metalness = isDark ? 0.35 : 0.18;
      };
      window.__sceneTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
      }).catch(function () {
        root.classList.add('no-webgl');
      });
    };

    /* lazy: three.js only downloads once the hero is near the viewport, so a phone
       opening the page on a deep anchor never pays for it. */
    if ('IntersectionObserver' in window && stage) {
      var sceneObs = new IntersectionObserver(function (es) {
        if (es[0] && es[0].isIntersecting) { sceneObs.disconnect(); startScene(); }
      }, { rootMargin: '300px 0px' });
      sceneObs.observe(stage);
    } else {
      startScene();
    }
  } else {
    root.classList.add('no-webgl');
  }

  /* ---------------- DSA section ---------------- */
  (function () {
    var section = document.querySelector('#code');
    if (!section) return;

    var streaks = [].slice.call(section.querySelectorAll('[data-streak]'));
    streaks.forEach(function (streak) {
      var n = parseInt(streak.getAttribute('data-streak'), 10) || 44;
      for (var i = 0; i < n; i++) {
        var d = document.createElement('i');
        d.style.transitionDelay = (i * 18) + 'ms';
        streak.appendChild(d);
      }
    });

    var bars = [].slice.call(section.querySelectorAll('.dsa__p-bar i, .dsa__t-bar i, .dsa__stack i, .dev__langbar i'));
    var counters = [].slice.call(section.querySelectorAll('[data-count]'));
    var started = false;

    function fillBars() {
      bars.forEach(function (b, i) {
        var w = b.style.getPropertyValue('--w') || '0%';
        setTimeout(function () { b.style.width = w; }, reduce ? 0 : 90 * i);
      });
    }

    function countUp() {
      counters.forEach(function (counter) {
        var target = parseInt(counter.getAttribute('data-count'), 10) || 0;
        if (reduce) { counter.textContent = target; return; }
        var t0 = performance.now();
        var dur = 1500;
        function step(now) {
          var k = Math.min(1, (now - t0) / dur);
          var e = 1 - Math.pow(1 - k, 3);
          counter.textContent = Math.round(target * e);
          if (k < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }

    function start() {
      if (started) return;
      started = true;
      fillBars();
      countUp();
      streaks.forEach(function (s) { s.classList.add('is-in'); });
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { start(); io.disconnect(); }
        });
      }, { threshold: 0.18 });
      io.observe(section);
    } else {
      start();
    }
  })();
})();
