/* VM PASS Documentation — Entry Module */
document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js-ready");
  const motionBtn = document.querySelector("[data-motion-toggle]");
  if (motionBtn) {
    const reduced = document.documentElement.classList.contains("reduced-motion");
    motionBtn.setAttribute("aria-pressed", reduced ? "true" : "false");
    motionBtn.textContent = reduced ? "Motion Off" : "Motion On";
  }
});
