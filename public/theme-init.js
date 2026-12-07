// Runs before the app and styles to avoid flashing the wrong theme.
// External script keeps Apache's script-src 'self' policy intact.
(function () {
  var theme;
  try {
    theme = localStorage.getItem("florial-theme");
  } catch (_) {
    // Storage can be blocked; use the system preference instead.
  }
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#211e1c" : "#f6f1ed");
})();
