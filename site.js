(function () {
  /* Nav scrim once the page moves */
  var header = document.querySelector(".site-head");

  if (header) {
    var updateHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }
})();
