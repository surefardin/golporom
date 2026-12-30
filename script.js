(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Stars ---------- */
  var starsBox = document.getElementById('stars');
  if (starsBox) {
    var frag = document.createDocumentFragment();
    var count = window.innerWidth < 640 ? 45 : 90;
    for (var i = 0; i < count; i++) {
      var s = document.createElement('span');
      s.className = 'star';
      s.style.left = (Math.random() * 100) + '%';
      s.style.top = (Math.random() * 70) + '%';
      s.style.setProperty('--d', (3 + Math.random() * 4).toFixed(2) + 's');
      s.style.setProperty('--delay', (-Math.random() * 4).toFixed(2) + 's');
      s.style.transform = 'scale(' + (0.5 + Math.random()).toFixed(2) + ')';
      frag.appendChild(s);
    }
    starsBox.appendChild(frag);
  }

  /* ---------- 2. Village passers-by (all different, varied activity) ---------- */
  var road = document.getElementById('road');
  var SHIRTS = ['#e76f51', '#2a9d8f', '#e9c46a', '#8ecae6', '#f4a261', '#b5838d', '#90be6d', '#f28482', '#9d8189', '#ffafcc'];
  var PANTS = ['#264653', '#3d405b', '#5c4033', '#2b2d42', '#4a4e69'];
  var SKINS = ['#e8b98a', '#c68642', '#8d5524', '#f1c27d'];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function rnd(min, max) { return min + Math.random() * (max - min); }

  function walkerSVG(shirt, pants, skin) {
    return '<svg width="40" height="70" viewBox="0 0 40 70">' +
      '<circle cx="20" cy="11" r="8" fill="' + skin + '"/>' +
      '<path d="M12 9 Q20 -1 28 9 Q20 5 12 9Z" fill="#2a1b10"/>' +
      '<rect x="11" y="21" width="18" height="26" rx="5" fill="' + shirt + '"/>' +
      '<rect x="7" y="24" width="5" height="20" rx="2.5" fill="' + shirt + '"/>' +
      '<rect x="28" y="24" width="5" height="20" rx="2.5" fill="' + shirt + '"/>' +
      '<rect x="13" y="44" width="6" height="24" rx="2" fill="' + pants + '"/>' +
      '<rect x="21" y="44" width="6" height="24" rx="2" fill="' + pants + '"/>' +
      '</svg>';
  }

  function cyclistSVG(shirt, pants, skin) {
    return '<svg width="80" height="70" viewBox="0 0 80 70">' +
      '<circle cx="18" cy="52" r="15" stroke="#111" stroke-width="4" fill="none"/>' +
      '<circle cx="62" cy="52" r="15" stroke="#111" stroke-width="4" fill="none"/>' +
      '<path d="M18 52 L34 30 L56 30 L62 52 M34 30 L42 52 L18 52 M52 30 L48 20" stroke="#c0392b" stroke-width="4" fill="none"/>' +
      '<circle cx="38" cy="12" r="7" fill="' + skin + '"/>' +
      '<path d="M31 9 Q38 2 45 9 Q38 6 31 9Z" fill="#2a1b10"/>' +
      '<line x1="36" y1="22" x2="42" y2="38" stroke="' + shirt + '" stroke-width="9" stroke-linecap="round"/>' +
      '<line x1="40" y1="26" x2="52" y2="24" stroke="' + shirt + '" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="42" y1="38" x2="40" y2="52" stroke="' + pants + '" stroke-width="5" stroke-linecap="round"/>' +
      '</svg>';
  }

  function cartSVG(shirt, skin) {
    return '<svg width="140" height="80" viewBox="0 0 140 80">' +
      '<ellipse cx="120" cy="44" rx="16" ry="11" fill="#a5673a"/>' +
      '<ellipse cx="134" cy="38" rx="7" ry="6" fill="#8c5430"/>' +
      '<rect x="112" y="52" width="4" height="18" fill="#7a4a2a"/>' +
      '<rect x="120" y="52" width="4" height="18" fill="#7a4a2a"/>' +
      '<rect x="102" y="40" width="12" height="4" fill="#5a3a1f"/>' +
      '<rect x="10" y="30" width="86" height="20" rx="2" fill="#8a5a2b"/>' +
      '<rect x="10" y="24" width="86" height="6" fill="#6b4520"/>' +
      '<ellipse cx="50" cy="26" rx="38" ry="6" fill="#d8b860"/>' +
      '<circle cx="58" cy="16" r="7" fill="' + skin + '"/>' +
      '<rect x="52" y="22" width="12" height="10" rx="3" fill="' + shirt + '"/>' +
      '<circle cx="30" cy="60" r="16" stroke="#3a2615" stroke-width="4" fill="none"/>' +
      '<circle cx="82" cy="60" r="16" stroke="#3a2615" stroke-width="4" fill="none"/>' +
      '</svg>';
  }

  function buildPasser(type, dir, delay, dur) {
    var el = document.createElement('div');
    el.className = 'passer ' + (dir === 'R' ? 'walk-r' : 'walk-l');
    el.style.setProperty('--dur', dur.toFixed(1) + 's');
    el.style.setProperty('--delay', delay.toFixed(1) + 's');

    var shirt = pick(SHIRTS), pants = pick(PANTS), skin = pick(SKINS);

    if (type === 'walker') {
      el.innerHTML = walkerSVG(shirt, pants, skin) + '<span class="lamp"></span>';
      el.style.bottom = '16px';
    } else if (type === 'bike') {
      el.innerHTML = cyclistSVG(shirt, pants, skin);
      el.style.bottom = '12px';
    } else {
      el.innerHTML = cartSVG(shirt, skin);
      el.style.bottom = '10px';
    }
    return el;
  }

  if (road) {
    var frag2 = document.createDocumentFragment();
    var total = window.innerWidth < 640 ? 9 : 14;
    var types = ['walker', 'walker', 'walker', 'walker', 'bike', 'bike', 'cart'];
    for (var k = 0; k < total; k++) {
      var type = pick(types);
      var dir = Math.random() < 0.5 ? 'R' : 'L';
      var dur = type === 'cart' ? rnd(28, 36) : type === 'bike' ? rnd(14, 20) : rnd(20, 30);
      // Negative delays start each passer at a random point so the road looks busy from the first frame
      var delay = -rnd(0, dur);
      frag2.appendChild(buildPasser(type, dir, delay, dur));
    }
    road.appendChild(frag2);
  }

  /* ---------- 3. Scroll-driven day/night ---------- */
  var nav = document.getElementById('nav');

  var NIGHT_TOP = [11, 29, 51], NIGHT_BOT = [21, 48, 77];
  var DAY_TOP = [108, 195, 232], DAY_BOT = [191, 233, 247];

  function mix(a, b, t) {
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' +
      Math.round(a[1] + (b[1] - a[1]) * t) + ',' +
      Math.round(a[2] + (b[2] - a[2]) * t) + ')';
  }

  var lastP = -1;

  function update() {
    var range = window.innerHeight * 2;
    var p = Math.min(1, Math.max(0, window.scrollY / range));
    p = Math.round(p * 1000) / 1000;

    if (p !== lastP) {
      lastP = p;
      root.style.setProperty('--p', p);
      document.body.style.background =
        'linear-gradient(180deg, ' + mix(NIGHT_TOP, DAY_TOP, p) + ' 0%, ' + mix(NIGHT_BOT, DAY_BOT, p) + ' 100%)';
    }

    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        update();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', update);
  update();

  /* ---------- 4. Scroll reveal ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('visible'); });
  }
})();
