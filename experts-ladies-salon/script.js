(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var menu = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".site-nav");
  var mobile = window.matchMedia("(max-width: 900px)");

  document.documentElement.classList.add("js");

  function setMenu(open, restoreFocus) {
    if (!menu || !nav) { return; }
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    if (restoreFocus) { menu.focus(); }
  }

  if (menu && nav) {
    menu.addEventListener("click", function () {
      setMenu(menu.getAttribute("aria-expanded") !== "true", false);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) { setMenu(false, mobile.matches); }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
      }
    });
    document.addEventListener("click", function (event) {
      if (!header.contains(event.target)) { setMenu(false, false); }
    });
    mobile.addEventListener("change", function () { setMenu(false, false); });
  }

  function onScroll() {
    if (header) { header.classList.toggle("is-scrolled", window.scrollY > 24); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}());
