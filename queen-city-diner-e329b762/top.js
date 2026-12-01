(function () {
  var btn = document.getElementById("back-to-top");
  if (!btn) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function toggle() {
    btn.hidden = window.scrollY < window.innerHeight * 0.9;
  }

  window.addEventListener("scroll", toggle, { passive: true });
  window.addEventListener("resize", toggle);
  toggle();

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    if (reduce.matches) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
})();
