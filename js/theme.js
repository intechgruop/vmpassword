/* Theme Manager: Dark / Light with localStorage persistence */
(function () {
  const STORAGE_KEY = "vmpass-theme";
  const html = document.documentElement;

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      btn.textContent = theme === "dark" ? "☀" : "☾";
    });
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  const initial = saved || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  applyTheme(initial);

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-theme-toggle]");
    if (!btn) return;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  });

  // Reduced motion toggle persistence
  const MOTION_KEY = "vmpass-reduced-motion";
  if (localStorage.getItem(MOTION_KEY) === "1") html.classList.add("reduced-motion");
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-motion-toggle]");
    if (!btn) return;
    const isReduced = html.classList.toggle("reduced-motion");
    localStorage.setItem(MOTION_KEY, isReduced ? "1" : "0");
    btn.setAttribute("aria-pressed", isReduced ? "true" : "false");
    btn.textContent = isReduced ? "Motion Off" : "Motion On";
  });
})();
