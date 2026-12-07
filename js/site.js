// Projects dropdown (tap/click support for touch screens) + image lightbox
(function () {
  document.querySelectorAll('.dropdown').forEach(function (dd) {
    var btn = dd.querySelector('.dd-toggle');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = dd.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.dropdown.open').forEach(function (dd) {
      dd.classList.remove('open');
      dd.querySelector('.dd-toggle').setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.dropdown.open').forEach(function (dd) { dd.classList.remove('open'); });
      var lb = document.querySelector('.lightbox.open');
      if (lb) lb.classList.remove('open');
    }
  });

  // Lightbox: any <a class="zoomable" href="full.jpg"> opens full size
  var links = document.querySelectorAll('a.zoomable');
  if (!links.length) return;
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<img alt="">';
  document.body.appendChild(lb);
  var img = lb.querySelector('img');
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      img.src = a.getAttribute('href');
      img.alt = (a.querySelector('img') || {}).alt || '';
      lb.classList.add('open');
    });
  });
  lb.addEventListener('click', function () { lb.classList.remove('open'); });
})();
