(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var sticky = document.querySelector(".sticky-wa");

  function onScroll() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }
  }

  function onLoad() {
    if (!sticky) { return; }
    window.setTimeout(function () {
      sticky.classList.add("is-ready");
    }, 900);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", onLoad);
  onScroll();
}());
