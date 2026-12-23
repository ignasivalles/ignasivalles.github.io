// Mark the navbar link of the current page (underlined like on surfclim).
(function () {
  var here = location.pathname.replace(/\/(index\.html)?$/, '') || '/';
  document.querySelectorAll('.navbar-custom .nav-link[href]').forEach(function (a) {
    var path = new URL(a.href, location.href).pathname.replace(/\/(index\.html)?$/, '') || '/';
    if (path !== '/' && path === here) a.classList.add('active');
  });
})();
