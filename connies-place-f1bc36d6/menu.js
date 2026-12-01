(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  if (!header || !toggle || !menu) return;

  var desktop = window.matchMedia("(min-width: 960px)");

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  function setOpen(open) {
    if (desktop.matches) open = false;
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      menu.removeAttribute("hidden");
    } else {
      menu.setAttribute("hidden", "");
    }
  }

  function close() {
    if (isOpen()) setOpen(false);
  }

  toggle.addEventListener("click", function () {
    setOpen(!isOpen());
  });

  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) close();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (!isOpen()) return;
    if (toggle.contains(event.target) || menu.contains(event.target)) return;
    close();
  });

  function onBreakpointChange(event) {
    if (event.matches) close();
  }

  if (desktop.addEventListener) desktop.addEventListener("change", onBreakpointChange);
  else desktop.addListener(onBreakpointChange);
})();

(function () {
  var btn = document.querySelector(".back-to-top");
  if (!btn) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function update() {
    btn.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.9);
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  btn.addEventListener("click", function (event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" });
  });
})();
