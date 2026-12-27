/* Navigation: Active route highlight, mobile drawer, smooth transitions */
(function () {
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-panel a").forEach((a) => {
    const href = (a.getAttribute("href") || "").split("/").pop();
    if (href === current) a.classList.add("is-active");
  });

  const drawer = document.getElementById("mobile-drawer");
  const openBtn = document.querySelector("[data-menu-open]");
  const closeBtns = document.querySelectorAll("[data-menu-close]");

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
  closeBtns.forEach((b) => b.addEventListener("click", () => setDrawer(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawer(false);
  });
})();
