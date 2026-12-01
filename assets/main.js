(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function resolved() {
    if (root.dataset.theme === "light" || root.dataset.theme === "dark") {
      return root.dataset.theme;
    }
    return media.matches ? "dark" : "light";
  }

  function sync() {
    if (!toggle) return;
    var other = resolved() === "dark" ? "浅色" : "深色";
    toggle.setAttribute("aria-label", "切换到" + other + "模式");
    toggle.setAttribute("title", "切换到" + other + "模式");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = resolved() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      sync();
    });
  }

  media.addEventListener("change", function () {
    if (!root.dataset.theme) sync();
  });

  sync();
})();
