(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && menu.classList.contains('open')) btn.click();
    });
  }

  // Print recipe
  document.querySelectorAll('[data-print]').forEach(function (b) {
    b.addEventListener('click', function () { window.print(); });
  });

  // Share recipe: the phone's share sheet where available, otherwise copy the link
  document.querySelectorAll('[data-share]').forEach(function (b) {
    var label = b.querySelector('span');
    b.addEventListener('click', function () {
      var url = (document.querySelector('link[rel="canonical"]') || {}).href || location.href;
      var title = document.title;
      if (navigator.share) {
        navigator.share({ title: title, url: url }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () {
          if (!label) return;
          var old = label.textContent; label.textContent = 'Link copied';
          setTimeout(function () { label.textContent = old; }, 2000);
        });
      }
    });
  });
})();
