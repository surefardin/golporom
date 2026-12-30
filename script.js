(function () {
  'use strict';

  // 1. Generate a light set of twinkling stars
  var starsBox = document.getElementById('stars');
  if (starsBox) {
    var fragment = document.createDocumentFragment();
    var count = window.innerWidth < 640 ? 40 : 80;
    for (var i = 0; i < count; i++) {
      var s = document.createElement('span');
      s.className = 'star';
      s.style.left = Math.random() * 100 + '%';
      s.style.top = Math.random() * 100 + '%';
      s.style.setProperty('--d', (3 + Math.random() * 4).toFixed(2) + 's');
      s.style.setProperty('--delay', (Math.random() * 4).toFixed(2) + 's');
      s.style.transform = 'scale(' + (0.5 + Math.random()).toFixed(2) + ')';
      fragment.appendChild(s);
    }
    starsBox.appendChild(fragment);
  }

  // 2. Reveal elements as they enter the viewport
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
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

  // 3. Navbar background after scrolling (throttled with requestAnimationFrame)
  var nav = document.getElementById('nav');
  var ticking = false;

  function updateNav() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateNav);
      ticking = true;
    }
  }, { passive: true });

  updateNav();
})();
