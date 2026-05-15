(function () {
  var nav = document.getElementById("site-nav");
  var toggle = document.getElementById("navToggle");
  var year = document.getElementById("year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 860px)").matches) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  var tabRoot = document.querySelector("[data-tabs]");
  if (!tabRoot) return;

  var tabs = tabRoot.querySelectorAll(".tab");
  var panels = tabRoot.querySelectorAll(".tab-panel");

  function activate(id) {
    tabs.forEach(function (t) {
      var selected = t.id === id;
      t.classList.toggle("active", selected);
      t.setAttribute("aria-selected", selected ? "true" : "false");
    });
    panels.forEach(function (p) {
      var show = p.getAttribute("aria-labelledby") === id;
      p.classList.toggle("active", show);
      if (show) {
        p.removeAttribute("hidden");
      } else {
        p.setAttribute("hidden", "");
      }
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activate(tab.id);
    });

    tab.addEventListener("keydown", function (e) {
      var keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
      if (keys.indexOf(e.key) === -1) return;
      e.preventDefault();
      var list = Array.prototype.slice.call(tabs);
      var i = list.indexOf(tab);
      var next = i;
      if (e.key === "ArrowRight") next = (i + 1) % list.length;
      if (e.key === "ArrowLeft") next = (i - 1 + list.length) % list.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = list.length - 1;
      list[next].focus();
      activate(list[next].id);
    });
  });
})();
