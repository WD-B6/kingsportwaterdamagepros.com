(function () {
  "use strict";
  var btn = document.getElementById("menubtn");
  var nav = document.getElementById("mnav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.documentElement.style.overflow = open ? "hidden" : "";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        document.documentElement.style.overflow = "";
        btn.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        document.documentElement.style.overflow = "";
      }
    });
  }
  var fc = document.getElementById("floatcall");
  var ft = document.querySelector("footer");
  if (fc && ft && "IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      fc.classList.toggle("hide", en[0].isIntersecting);
    }).observe(ft);
  }
})();
