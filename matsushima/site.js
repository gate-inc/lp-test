(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");
  var sticky = document.getElementById("stickyCta");
  var footer = document.getElementById("siteFooter");
  var start = document.getElementById("ctaStart");

  function closeNav() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "メニューを開く");
  }

  navToggle.addEventListener("click", function () {
    var open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeNav();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeNav();
      navToggle.focus();
    }
  });

  var desktop = window.matchMedia("(min-width: 1100px)");
  function onBreakpoint() {
    if (desktop.matches) closeNav();
  }
  if (desktop.addEventListener) desktop.addEventListener("change", onBreakpoint);
  else desktop.addListener(onBreakpoint);

  var ticking = false;
  function onScroll() {
    header.classList.toggle("is-scrolled", (window.pageYOffset || 0) > 8);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  if (!("IntersectionObserver" in window) || !sticky || !start || !footer) return;

  var pastStart = false;
  var atFooter = false;
  function syncCta() {
    sticky.classList.toggle("is-visible", pastStart && !atFooter);
  }

  new IntersectionObserver(function (entries) {
    pastStart = !entries[0].isIntersecting;
    syncCta();
  }, { threshold: 0 }).observe(start);

  new IntersectionObserver(function (entries) {
    atFooter = entries[0].isIntersecting;
    syncCta();
  }, { threshold: 0 }).observe(footer);
})();
