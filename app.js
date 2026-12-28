(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  var items = document.querySelectorAll('[data-reveal]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!items.length) return;

  if (reduce || !('IntersectionObserver' in window)) {
    for (var i = 0; i < items.length; i++) items[i].classList.add('is-visible');
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

  for (var j = 0; j < items.length; j++) io.observe(items[j]);
  // click-to-play YouTube: swap the poster for an embed only when asked
  var yt = document.querySelectorAll('.reel[data-yt]');
  for (var k = 0; k < yt.length; k++) {
    yt[k].addEventListener('click', function () {
      var id = this.getAttribute('data-yt');
      if (!id) return;
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      frame.title = this.getAttribute('aria-label') || 'فيديو';
      frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      frame.setAttribute('allowfullscreen', '');
      frame.setAttribute('frameborder', '0');
      this.innerHTML = '';
      this.appendChild(frame);
      this.classList.add('is-playing');
      this.removeAttribute('data-yt');
    });
  }

  // only one local video plays at a time
  var vids = document.querySelectorAll('video');
  for (var v = 0; v < vids.length; v++) {
    vids[v].addEventListener('play', function () {
      for (var w = 0; w < vids.length; w++) {
        if (vids[w] !== this && !vids[w].paused) vids[w].pause();
      }
    });
  }
})();
