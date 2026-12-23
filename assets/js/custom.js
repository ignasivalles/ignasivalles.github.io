// Mark the navbar link of the current page (underlined like on surfclim).
// Links to "#" (the Resources dropdown, the search button) are not pages.
(function () {
  var clean = function (p) { return p.replace(/\/(index\.html)?$/, '') || '/'; };
  var here = clean(location.pathname);
  document.querySelectorAll('.navbar-custom .nav-link[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || a.classList.contains('dropdown-toggle')) return;
    var url = new URL(href, location.href);
    if (url.origin !== location.origin) return;
    var path = clean(url.pathname);
    if (path !== '/' && path === here) a.classList.add('active');
  });
})();
